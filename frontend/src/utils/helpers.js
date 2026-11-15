// The app name appears in the navbar, footer and About page.
// Change it here and it updates everywhere.
export const APP_NAME = 'PixShift'

// Maximum upload size in megabytes (keep in sync with the backend limit).
export const MAX_SIZE_MB = 10

// Output formats the user can choose.
export const FORMATS = [
  {
    id: 'JPG',
    extension: 'jpg',
    mime: 'image/jpeg',
    supportsQuality: true,
    description: 'Best for photos. Small file sizes.',
  },
  {
    id: 'PNG',
    extension: 'png',
    mime: 'image/png',
    supportsQuality: false,
    description: 'Lossless quality with transparency.',
  },
  {
    id: 'WebP',
    extension: 'webp',
    mime: 'image/webp',
    supportsQuality: true,
    description: 'Modern format with great compression.',
  },
]

// Image types the user is allowed to upload.
export const ACCEPTED_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/bmp',
]

const TYPE_LABELS = {
  'image/jpeg': 'JPG',
  'image/png': 'PNG',
  'image/webp': 'WebP',
  'image/gif': 'GIF',
  'image/bmp': 'BMP',
}

export function getTypeLabel(mimeType) {
  return TYPE_LABELS[mimeType] || 'Image'
}

export function formatFileSize(bytes) {
  if (bytes < 1024) return bytes + ' B'
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
  return (bytes / (1024 * 1024)).toFixed(2) + ' MB'
}

export function getBaseName(fileName) {
  const dotIndex = fileName.lastIndexOf('.')
  return dotIndex > 0 ? fileName.slice(0, dotIndex) : fileName
}

// Returns an error message if the file is not valid, or '' if it is fine.
export function validateImage(file) {
  if (file.size === 0) {
    return 'This file is empty. Please choose a different image.'
  }
  if (!ACCEPTED_TYPES.includes(file.type)) {
    return 'Unsupported file type. Please upload a JPG, PNG, WebP, GIF or BMP image.'
  }
  if (file.size > MAX_SIZE_MB * 1024 * 1024) {
    return `This file is ${formatFileSize(file.size)}. The maximum allowed size is ${MAX_SIZE_MB} MB.`
  }
  return ''
}