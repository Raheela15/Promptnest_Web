import { UploadedImageState } from '../types/promptStudio';

const SUPPORTED_TYPES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
]);

const MAX_FILE_BYTES = 10 * 1024 * 1024; // 10 MB

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function formatTimestamp(iso: string): string {
  try {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function readAndValidateImage(file: File): Promise<UploadedImageState> {
  return new Promise((resolve, reject) => {
    const mime = file.type.toLowerCase();
    const ext = file.name.split('.').pop()?.toLowerCase() || '';
    const isExtValid = ['jpg', 'jpeg', 'png', 'webp'].includes(ext);

    if (!SUPPORTED_TYPES.has(mime) && !isExtValid) {
      reject(new Error('Unsupported format. Please upload JPG, JPEG, PNG, or WEBP.'));
      return;
    }

    if (file.size > MAX_FILE_BYTES) {
      reject(new Error('Image exceeds 10 MB limit. Please choose a smaller screenshot.'));
      return;
    }

    const resolvedMime =
      mime && SUPPORTED_TYPES.has(mime)
        ? mime === 'image/jpg'
          ? 'image/jpeg'
          : mime
        : ext === 'png'
        ? 'image/png'
        : ext === 'webp'
        ? 'image/webp'
        : 'image/jpeg';

    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read the selected image file.'));
    reader.onload = () => {
      const dataUrl = typeof reader.result === 'string' ? reader.result : '';
      if (!dataUrl) {
        reject(new Error('Empty image data.'));
        return;
      }

      const img = new Image();
      img.onerror = () => reject(new Error('Invalid or corrupted image file.'));
      img.onload = () => {
        // Resize overly huge 4K+ screenshots to max 1800px for crisp fast vision API upload
        const maxDim = 1800;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        if (scale < 1) {
          const canvas = document.createElement('canvas');
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            const resizedUrl = canvas.toDataURL(
              resolvedMime === 'image/png' ? 'image/png' : 'image/jpeg',
              0.9
            );
            resolve({
              fileName: file.name,
              fileSizeBytes: file.size,
              mimeType: resolvedMime === 'image/png' ? 'image/png' : 'image/jpeg',
              width: img.width,
              height: img.height,
              dataUrl: resizedUrl,
            });
            return;
          }
        }

        resolve({
          fileName: file.name,
          fileSizeBytes: file.size,
          mimeType: resolvedMime,
          width: img.width,
          height: img.height,
          dataUrl,
        });
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  });
}

export function createHistoryThumbnail(dataUrl: string, maxDim = 320): Promise<string> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onerror = () => resolve('');
    img.onload = () => {
      const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(img.width * scale));
      canvas.height = Math.max(1, Math.round(img.height * scale));
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve('');
        return;
      }
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL('image/jpeg', 0.72));
    };
    img.src = dataUrl;
  });
}

export function downloadPromptAsTxt(content: string, baseFileName: string, stack: string) {
  const safeBase = baseFileName
    .replace(/\.[^.]+$/, '')
    .replace(/[^a-z0-9-_]+/gi, '-')
    .toLowerCase();
  const safeStack = stack.replace(/[^a-z0-9]+/gi, '-').toLowerCase();
  const filename = `${safeBase || 'reference'}-${safeStack}-prompt.txt`;

  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
