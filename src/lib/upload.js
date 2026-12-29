export const MAX_IMAGE_BYTES = 2 * 1024 * 1024;
export const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

const EXTENSION_BY_TYPE = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

export function validateImageFile(file) {
  if (!file) return "File tidak ditemukan.";
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    return `${file.name}: hanya format JPG, PNG, atau WEBP yang diizinkan.`;
  }
  if (file.size > MAX_IMAGE_BYTES) {
    return `${file.name}: ukuran melebihi 2 MB (${(file.size / 1024 / 1024).toFixed(2)} MB).`;
  }
  return null;
}

export function buildStorageFileName(file) {
  const extension =
    EXTENSION_BY_TYPE[file.type] ||
    String(file.name).split(".").pop()?.toLowerCase().slice(0, 5) ||
    "jpg";
  return `${crypto.randomUUID()}.${extension}`;
}

export async function uploadImageFiles(supabase, bucket, files, folder = "facilities") {
  const uploadedUrls = [];
  const errors = [];

  for (const file of files) {
    const validationError = validateImageFile(file);
    if (validationError) {
      errors.push(validationError);
      continue;
    }
    const fileName = buildStorageFileName(file);
    const path = `${folder}/${fileName}`;
    const { error } = await supabase.storage.from(bucket).upload(path, file, {
      cacheControl: "31536000",
      upsert: false,
      contentType: file.type,
    });
    if (error) {
      errors.push(`${file.name}: ${error.message}`);
      continue;
    }
    const { data } = supabase.storage.from(bucket).getPublicUrl(path);
    if (data?.publicUrl) uploadedUrls.push(data.publicUrl);
  }

  return { uploadedUrls, errors };
}

export function extractStoragePathFromPublicUrl(url, bucket) {
  if (!url || typeof url !== "string") return null;
  const marker = `/storage/v1/object/public/${bucket}/`;
  const index = url.indexOf(marker);
  if (index === -1) return null;
  return url.slice(index + marker.length);
}

export async function removeImageByUrl(supabase, bucket, url) {
  const path = extractStoragePathFromPublicUrl(url, bucket);
  if (!path) return false;
  const { error } = await supabase.storage.from(bucket).remove([path]);
  return !error;
}
