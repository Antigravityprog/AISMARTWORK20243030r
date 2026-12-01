import React, { useState } from 'react';
import { ResourceCard } from './ResourceCard';
import { ResourcePreviewModal } from './ResourcePreviewModal';

/**
 * Reusable list wrapper for project pages, Research, Archive, and Admin.
 */
export function ResourceList({
  resources,
  lang,
  t,
  emptyMessage,
  showVisibility = false,
  adminActions = null,
  compact = false
}) {
  const [previewItem, setPreviewItem] = useState(null);

  if (!resources || resources.length === 0) {
    return emptyMessage ? <p className="resource-empty">{emptyMessage}</p> : null;
  }

  return (
    <>
      <div className={`resource-list${compact ? ' is-compact' : ''}`}>
        {resources.map((resource) => (
          <ResourceCard
            key={resource.id}
            resource={resource}
            lang={lang}
            t={t}
            onPreview={setPreviewItem}
            showVisibility={showVisibility}
            adminActions={adminActions}
            compact={compact}
          />
        ))}
      </div>

      {previewItem ? (
        <ResourcePreviewModal
          resource={previewItem}
          lang={lang}
          t={t}
          onClose={() => setPreviewItem(null)}
        />
      ) : null}
    </>
  );
}
