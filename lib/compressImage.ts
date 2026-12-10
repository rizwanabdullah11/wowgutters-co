/**
 * Shrinks a photo in the browser before upload (review photos, lib/siteReviews.ts).
 * Long side max 1280px, JPEG. Steps down quality and size until it is under MAX_BYTES, so each
 * photo fits comfortably in one Firestore document (1 MiB limit, base64 adds a third).
 */
const MAX_BYTES = 450_000; // length of the data URL string

function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('unreadable'));
    };
    img.src = url;
  });
}

export async function compressImage(file: File): Promise<string> {
  if (!file.type.startsWith('image/')) throw new Error('Please choose a photo (JPG or PNG).');
  let img: HTMLImageElement;
  try {
    img = await loadImage(file);
  } catch {
    throw new Error(`We could not read "${file.name}". Please choose a JPG or PNG photo.`);
  }
  for (const [side, quality] of [
    [1280, 0.78],
    [1280, 0.65],
    [1024, 0.6],
    [800, 0.55],
  ] as const) {
    const scale = Math.min(1, side / Math.max(img.naturalWidth, img.naturalHeight));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
    const ctx = canvas.getContext('2d');
    if (!ctx) break;
    ctx.fillStyle = '#ffffff'; // PNGs with transparency
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    const data = canvas.toDataURL('image/jpeg', quality);
    if (data.length <= MAX_BYTES) return data;
  }
  throw new Error(`"${file.name}" is too large. Please choose a smaller photo.`);
}
