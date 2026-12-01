import React from 'react';
import { formatFileSize, getFileTypeInfo } from '../utils/fileTypes';
import {
  DownloadIcon,
  EditIcon,
  EyeIcon,
  FileTypeIcon,
  FolderIcon,
  LockIcon,
  TrashIcon
} from './Icons';

export function ResourceCard({
  resource,
  lang,
  t,
  onPreview,
  showVisibility = false,
  adminActions = null,
  compact = false
}) {
  const typeInfo = getFileTypeInfo(resource.filename, resource.extension);
  const formattedSize = formatFileSize(resource.sizeBytes, resource.sizeLabel);
  const hasFile = Boolean(resource.available && resource.url);
  const canPreview = hasFile && typeInfo.previewSupported && typeof onPreview === 'function';

  const titleText =
    typeof resource.title === 'string'
      ? resource.title
      : resource.title?.[lang] || resource.title?.en || resource.filename;

  const descText =
    typeof resource.description === 'string'
      ? resource.description
      : resource.description?.[lang] || resource.description?.en || '';

  return (
    <article className={`resource-card${compact ? ' is-compact' : ''}`}>
      <div className="resource-card-main">
        <div className={`resource-icon-box resource-icon--${typeInfo.group}`} aria-hidden="true">
          <FileTypeIcon kind={typeInfo.icon} size={compact ? 18 : 22} />
        </div>

        <div className="resource-card-body">
          <div className="resource-meta-row">
            <span className="archive-format">{typeInfo.extUpper}</span>
            <span className={`badge ${hasFile ? 'badge--ready' : 'badge--neutral'}`}>
              {hasFile ? t.resources.availableBadge : t.resources.reservedBadge}
            </span>
            {resource.milestone ? (
              <span className="badge badge--neutral">{resource.milestone}</span>
            ) : null}
            {showVisibility ? (
              <span
                className={`badge ${
                  resource.visibility === 'public' ? 'badge--placeholder' : 'badge--private'
                }`}
              >
                {resource.visibility === 'private' ? <LockIcon size={12} /> : null}
                <span>
                  {resource.visibility === 'public'
                    ? t.resources.visibilityPublic
                    : t.resources.visibilityPrivate}
                </span>
              </span>
            ) : null}
          </div>

          <h4 className="resource-title">{titleText}</h4>

          <div className="resource-submeta">
            <code className="resource-filename">{resource.filename}</code>
            {formattedSize ? <span>· {formattedSize}</span> : null}
            {resource.updatedAt ? <span>· {resource.updatedAt}</span> : null}
            {resource.folder ? (
              <span className="resource-folder-tag">
                <FolderIcon size={12} />
                <span>{resource.folder}</span>
              </span>
            ) : null}
          </div>

          {descText ? <p className="resource-desc">{descText}</p> : null}

          {hasFile && !typeInfo.previewSupported ? (
            <p className="resource-capability-note">{t.resources.downloadRequiredNote}</p>
          ) : null}
          {!hasFile ? (
            <p className="resource-capability-note">{t.resources.notAttachedNote}</p>
          ) : null}
        </div>
      </div>

      <div className="resource-actions">
        {canPreview ? (
          <button
            type="button"
            className="btn btn--secondary btn--sm"
            onClick={() => onPreview(resource)}
          >
            <EyeIcon />
            <span>{t.resources.previewBtn}</span>
          </button>
        ) : null}

        {hasFile ? (
          <a
            href={resource.url}
            download={resource.filename}
            className="btn btn--primary btn--sm"
          >
            <DownloadIcon />
            <span>
              {t.resources.downloadBtn}
              {formattedSize ? ` (${formattedSize})` : ''}
            </span>
          </a>
        ) : null}

        {adminActions ? (
          <div className="resource-admin-btns">
            <button
              type="button"
              className="btn btn--ghost btn--sm"
              onClick={() => adminActions.onEdit(resource)}
            >
              <EditIcon />
              <span>{t.admin.editBtn}</span>
            </button>
            <button
              type="button"
              className="btn btn--ghost btn--sm btn--danger-ghost"
              onClick={() => adminActions.onDelete(resource)}
            >
              <TrashIcon />
              <span>{t.admin.deleteBtn}</span>
            </button>
          </div>
        ) : null}
      </div>
    </article>
  );
}
