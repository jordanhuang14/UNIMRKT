const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const EDU_EMAIL_REGEX = /\.edu$/i;

export function validateEmail(email: string): boolean {
  return EMAIL_REGEX.test(email.trim());
}

export function validateEduEmail(email: string): boolean {
  return validateEmail(email) && EDU_EMAIL_REGEX.test(email.trim());
}

export function validatePrice(price: number): boolean {
  return typeof price === "number" && !Number.isNaN(price) && price >= 0;
}

const MAX_IMAGES = 10;
const MAX_FILE_SIZE_MB = 5;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

export function validateImages(files: File[]): { valid: boolean; error?: string } {
  if (files.length > MAX_IMAGES) {
    return { valid: false, error: `Maximum ${MAX_IMAGES} images allowed.` };
  }
  const maxBytes = MAX_FILE_SIZE_MB * 1024 * 1024;
  for (const file of files) {
    if (!ALLOWED_TYPES.includes(file.type)) {
      return { valid: false, error: "Only JPEG, PNG, and WebP images are allowed." };
    }
    if (file.size > maxBytes) {
      return { valid: false, error: `Each image must be under ${MAX_FILE_SIZE_MB}MB.` };
    }
  }
  return { valid: true };
}
