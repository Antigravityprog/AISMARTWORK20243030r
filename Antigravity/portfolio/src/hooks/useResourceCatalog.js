import { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { initialResources } from '../data/resourcesData';
import { extractExtension } from '../utils/fileTypes';

const CATALOG_STORAGE_KEY = 'portfolio_resource_catalog_v1';

function normalizeStoredCatalog(rawList) {
  if (!Array.isArray(rawList) || rawList.length === 0) return initialResources;
  return rawList.map((item) => {
    // Session-uploaded object URLs do not survive browser reloads; mark honestly unavailable if reloaded.
    if (item.sourceType === 'session') {
      return {
        ...item,
        url: null,
        available: false
      };
    }
    return item;
  });
}

function loadInitialCatalog() {
  try {
    const saved = localStorage.getItem(CATALOG_STORAGE_KEY);
    if (saved) {
      return normalizeStoredCatalog(JSON.parse(saved));
    }
  } catch {
    // Ignore storage parse/access errors
  }
  return initialResources;
}

export function useResourceCatalog() {
  const [resources, setResources] = useState(loadInitialCatalog);
  const objectUrlsRef = useRef(new Set());

  // Persist metadata safely (excluding ephemeral blob URLs)
  useEffect(() => {
    try {
      const serializable = resources.map((item) =>
        item.sourceType === 'session' ? { ...item, url: null } : item
      );
      localStorage.setItem(CATALOG_STORAGE_KEY, JSON.stringify(serializable));
    } catch {
      // Ignore quota/storage errors
    }
  }, [resources]);

  // Revoke any created blob URLs on unmount
  useEffect(() => {
    const urls = objectUrlsRef.current;
    return () => {
      urls.forEach((u) => {
        try {
          URL.revokeObjectURL(u);
        } catch {
          // Ignore revoke errors
        }
      });
      urls.clear();
    };
  }, []);

  const publicResources = useMemo(
    () => resources.filter((item) => item.visibility === 'public'),
    [resources]
  );

  const addResource = useCallback((payload, file = null) => {
    let sessionUrl = null;
    let filename = payload.filename || 'untitled-resource';
    let extension = payload.extension || extractExtension(filename);
    let sizeBytes = payload.sizeBytes ?? null;
    let mimeType = payload.mimeType || '';

    if (file) {
      sessionUrl = URL.createObjectURL(file);
      objectUrlsRef.current.add(sessionUrl);
      filename = file.name;
      extension = extractExtension(file.name);
      sizeBytes = file.size;
      mimeType = file.type || '';
    }

    const newItem = {
      id: `res-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      title: {
        en: payload.titleEn?.trim() || filename,
        ko: payload.titleKo?.trim() || payload.titleEn?.trim() || filename
      },
      filename,
      extension: extension || 'file',
      mimeType,
      sizeBytes,
      sizeLabel: null,
      description: {
        en: payload.descEn?.trim() || 'Added in local admin session preparation.',
        ko: payload.descKo?.trim() || payload.descEn?.trim() || '로컬 관리자 준비 세션에서 추가된 자료입니다.'
      },
      updatedAt: payload.updatedAt || new Date().toISOString().slice(0, 10),
      folder: (payload.folder || 'general').replace(/^\/+|\/+$/g, ''),
      category: payload.category || 'Documentation',
      milestone: payload.milestone || 'Draft',
      projectIds: Array.isArray(payload.projectIds) ? payload.projectIds : [],
      visibility: payload.visibility === 'private' ? 'private' : 'public',
      available: Boolean(sessionUrl),
      url: sessionUrl,
      sourceType: sessionUrl ? 'session' : 'reserved'
    };

    setResources((prev) => [newItem, ...prev]);
    return newItem;
  }, []);

  const updateResource = useCallback((id, updates) => {
    setResources((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        return {
          ...item,
          ...updates,
          folder:
            typeof updates.folder === 'string'
              ? updates.folder.replace(/^\/+|\/+$/g, '') || 'general'
              : item.folder
        };
      })
    );
  }, []);

  const replaceResourceFile = useCallback((id, file) => {
    if (!file) return;
    const nextUrl = URL.createObjectURL(file);
    objectUrlsRef.current.add(nextUrl);

    setResources((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        if (item.sourceType === 'session' && item.url) {
          try {
            URL.revokeObjectURL(item.url);
            objectUrlsRef.current.delete(item.url);
          } catch {
            // Ignore revoke error
          }
        }
        return {
          ...item,
          filename: file.name,
          extension: extractExtension(file.name),
          mimeType: file.type || '',
          sizeBytes: file.size,
          sizeLabel: null,
          updatedAt: new Date().toISOString().slice(0, 10),
          url: nextUrl,
          available: true,
          sourceType: 'session'
        };
      })
    );
  }, []);

  const deleteResource = useCallback((id) => {
    setResources((prev) => {
      const target = prev.find((item) => item.id === id);
      if (target && target.sourceType === 'session' && target.url) {
        try {
          URL.revokeObjectURL(target.url);
          objectUrlsRef.current.delete(target.url);
        } catch {
          // Ignore revoke error
        }
      }
      return prev.filter((item) => item.id !== id);
    });
  }, []);

  const resetCatalog = useCallback(() => {
    objectUrlsRef.current.forEach((u) => {
      try {
        URL.revokeObjectURL(u);
      } catch {
        // Ignore
      }
    });
    objectUrlsRef.current.clear();
    setResources(initialResources);
  }, []);

  return {
    resources,
    publicResources,
    addResource,
    updateResource,
    replaceResourceFile,
    deleteResource,
    resetCatalog
  };
}
