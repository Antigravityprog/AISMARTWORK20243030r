/**
 * File-type classification, icon mapping, formatting, and preview capability rules.
 * Keeps variant handling uniform in a single lookup table.
 */

const FILE_TYPE_DEFS = {
  // PDF
  pdf: { group: 'document', icon: 'document', previewMode: 'iframe', label: 'PDF' },

  // Office & Text Documents
  doc: { group: 'document', icon: 'document', previewMode: 'download-only', label: 'DOC' },
  docx: { group: 'document', icon: 'document', previewMode: 'download-only', label: 'DOCX' },
  hwp: { group: 'document', icon: 'document', previewMode: 'download-only', label: 'HWP' },
  hwpx: { group: 'document', icon: 'document', previewMode: 'download-only', label: 'HWPX' },
  ppt: { group: 'presentation', icon: 'presentation', previewMode: 'download-only', label: 'PPT' },
  pptx: { group: 'presentation', icon: 'presentation', previewMode: 'download-only', label: 'PPTX' },
  md: { group: 'document', icon: 'document', previewMode: 'text', label: 'Markdown' },
  txt: { group: 'document', icon: 'document', previewMode: 'text', label: 'Text' },

  // Spreadsheets & Datasets
  csv: { group: 'data', icon: 'spreadsheet', previewMode: 'csv', label: 'CSV' },
  tsv: { group: 'data', icon: 'spreadsheet', previewMode: 'csv', label: 'TSV' },
  xls: { group: 'data', icon: 'spreadsheet', previewMode: 'download-only', label: 'XLS' },
  xlsx: { group: 'data', icon: 'spreadsheet', previewMode: 'download-only', label: 'XLSX' },

  // Images
  png: { group: 'image', icon: 'image', previewMode: 'image', label: 'PNG' },
  jpg: { group: 'image', icon: 'image', previewMode: 'image', label: 'JPG' },
  jpeg: { group: 'image', icon: 'image', previewMode: 'image', label: 'JPEG' },
  webp: { group: 'image', icon: 'image', previewMode: 'image', label: 'WebP' },
  gif: { group: 'image', icon: 'image', previewMode: 'image', label: 'GIF' },
  svg: { group: 'image', icon: 'image', previewMode: 'image', label: 'SVG' },
  avif: { group: 'image', icon: 'image', previewMode: 'image', label: 'AVIF' },

  // Video
  mp4: { group: 'video', icon: 'video', previewMode: 'video', label: 'MP4' },
  webm: { group: 'video', icon: 'video', previewMode: 'video', label: 'WebM' },
  mov: { group: 'video', icon: 'video', previewMode: 'video', label: 'MOV' },
  m4v: { group: 'video', icon: 'video', previewMode: 'video', label: 'M4V' },

  // Audio
  mp3: { group: 'audio', icon: 'audio', previewMode: 'audio', label: 'MP3' },
  wav: { group: 'audio', icon: 'audio', previewMode: 'audio', label: 'WAV' },
  ogg: { group: 'audio', icon: 'audio', previewMode: 'audio', label: 'OGG' },
  m4a: { group: 'audio', icon: 'audio', previewMode: 'audio', label: 'M4A' },
  flac: { group: 'audio', icon: 'audio', previewMode: 'audio', label: 'FLAC' },

  // Archives
  zip: { group: 'archive', icon: 'archive', previewMode: 'download-only', label: 'ZIP' },
  tar: { group: 'archive', icon: 'archive', previewMode: 'download-only', label: 'TAR' },
  gz: { group: 'archive', icon: 'archive', previewMode: 'download-only', label: 'GZ' },
  '7z': { group: 'archive', icon: 'archive', previewMode: 'download-only', label: '7Z' },
  rar: { group: 'archive', icon: 'archive', previewMode: 'download-only', label: 'RAR' },

  // Code & Notebooks
  ipynb: { group: 'code', icon: 'code', previewMode: 'notebook', label: 'Notebook' },
  py: { group: 'code', icon: 'code', previewMode: 'text', label: 'Python' },
  r: { group: 'code', icon: 'code', previewMode: 'text', label: 'R Script' },
  js: { group: 'code', icon: 'code', previewMode: 'text', label: 'JavaScript' },
  jsx: { group: 'code', icon: 'code', previewMode: 'text', label: 'JSX' },
  ts: { group: 'code', icon: 'code', previewMode: 'text', label: 'TypeScript' },
  json: { group: 'code', icon: 'code', previewMode: 'text', label: 'JSON' },
  sql: { group: 'code', icon: 'code', previewMode: 'text', label: 'SQL' },
  html: { group: 'code', icon: 'code', previewMode: 'text', label: 'HTML' },
  css: { group: 'code', icon: 'code', previewMode: 'text', label: 'CSS' }
};

const DEFAULT_TYPE_DEF = {
  group: 'other',
  icon: 'generic',
  previewMode: 'download-only',
  label: 'FILE'
};

export function extractExtension(filename = '', fallbackExt = '') {
  if (filename && filename.includes('.')) {
    return filename.split('.').pop().trim().toLowerCase();
  }
  return String(fallbackExt || '').trim().toLowerCase();
}

export function getFileTypeInfo(extensionOrFilename, explicitExtension = '') {
  const ext = explicitExtension
    ? String(explicitExtension).trim().toLowerCase()
    : extractExtension(extensionOrFilename);
  const def = FILE_TYPE_DEFS[ext] || DEFAULT_TYPE_DEF;
  return {
    extension: ext || 'file',
    extUpper: (ext || 'FILE').toUpperCase(),
    ...def,
    previewSupported: def.previewMode !== 'download-only'
  };
}

export function formatFileSize(sizeBytes, sizeLabel = null) {
  if (typeof sizeBytes === 'number' && Number.isFinite(sizeBytes) && sizeBytes >= 0) {
    if (sizeBytes < 1024) return `${sizeBytes} B`;
    if (sizeBytes < 1024 * 1024) return `${Math.max(1, Math.round(sizeBytes / 1024))} KB`;
    return `${(sizeBytes / (1024 * 1024)).toFixed(1)} MB`;
  }
  if (sizeLabel && String(sizeLabel).trim()) {
    return String(sizeLabel).trim();
  }
  return null;
}

/**
 * Minimal RFC-4180-tolerant CSV/TSV parser for client-side preview tables.
 */
export function parseDelimitedText(text, delimiter = ',', maxRows = 60) {
  if (!text || typeof text !== 'string') return { headers: [], rows: [], truncated: false };
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    const next = text[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i += 1;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === delimiter) {
      row.push(field);
      field = '';
    } else if (ch === '\r' && next === '\n') {
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
      i += 1;
    } else if (ch === '\n' || ch === '\r') {
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }

  const nonEmpty = rows.filter((r) => r.some((cell) => cell.trim() !== ''));
  if (nonEmpty.length === 0) return { headers: [], rows: [], truncated: false };

  const headers = nonEmpty[0];
  const body = nonEmpty.slice(1);
  const truncated = body.length > maxRows;
  return {
    headers,
    rows: truncated ? body.slice(0, maxRows) : body,
    totalRows: body.length,
    truncated
  };
}
