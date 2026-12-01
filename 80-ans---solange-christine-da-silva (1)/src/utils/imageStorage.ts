export type PhotoSlotId =
  | 'photo-1'
  | 'photo-2'
  | 'photo-3'
  | 'photo-4'
  | 'dress-code-1'
  | 'dress-code-2';

export type PhotoFitMode = 'portrait' | 'contain';

export interface StoredPhoto {
  src: string;
  fit: PhotoFitMode;
}

const STORAGE_PREFIX = 'solange_80ans_slot_v1_';

export function loadStoredPhoto(slotId: PhotoSlotId): StoredPhoto | null {
  try {
    const raw = window.localStorage.getItem(`${STORAGE_PREFIX}${slotId}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredPhoto>;
    if (typeof parsed.src === 'string' && parsed.src.length > 0) {
      return {
        src: parsed.src,
        fit: parsed.fit === 'contain' ? 'contain' : 'portrait',
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function saveStoredPhoto(slotId: PhotoSlotId, photo: StoredPhoto | null): void {
  try {
    if (!photo) {
      window.localStorage.removeItem(`${STORAGE_PREFIX}${slotId}`);
      return;
    }
    window.localStorage.setItem(`${STORAGE_PREFIX}${slotId}`, JSON.stringify(photo));
  } catch {
    // Storage quota exceeded: keep image active for current session without failing.
  }
}

/**
 * Reads a user-selected image file and produces a high-quality data URL
 * preserving its exact original aspect ratio (never stretches or distorts faces).
 */
export function processImageFile(file: File, maxDimension = 1600): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Impossible de lire le fichier image.'));
    reader.onload = () => {
      const dataUrl = reader.result;
      if (typeof dataUrl !== 'string') {
        reject(new Error('Format image invalide.'));
        return;
      }

      const img = new Image();
      img.onerror = () => resolve(dataUrl);
      img.onload = () => {
        const { naturalWidth, naturalHeight } = img;
        if (!naturalWidth || !naturalHeight) {
          resolve(dataUrl);
          return;
        }

        const largestSide = Math.max(naturalWidth, naturalHeight);
        if (largestSide <= maxDimension) {
          resolve(dataUrl);
          return;
        }

        const scale = maxDimension / largestSide;
        const targetWidth = Math.round(naturalWidth * scale);
        const targetHeight = Math.round(naturalHeight * scale);

        const canvas = document.createElement('canvas');
        canvas.width = targetWidth;
        canvas.height = targetHeight;

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(dataUrl);
          return;
        }

        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

        try {
          resolve(canvas.toDataURL('image/jpeg', 0.88));
        } catch {
          resolve(dataUrl);
        }
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  });
}
