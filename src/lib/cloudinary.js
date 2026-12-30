import { apiFetch, readApiResponse } from "./api";

const MAX_IMAGE_SIZE = 10 * 1024 * 1024;
const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

export const uploadArtworkImage = async (file) => {
  if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
    throw new Error("Choose a JPG, PNG, or WebP image.");
  }
  if (file.size > MAX_IMAGE_SIZE) {
    throw new Error("Images must be 10 MB or smaller.");
  }

  const signature = await readApiResponse(await apiFetch("/uploads/sign", {
    method: "POST",
    body: JSON.stringify({}),
  }));
  const formData = new FormData();
  formData.append("file", file);
  formData.append("api_key", signature.apiKey);
  formData.append("timestamp", String(signature.timestamp));
  formData.append("folder", signature.folder);
  formData.append("upload_preset", signature.uploadPreset);
  formData.append("signature", signature.signature);

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${encodeURIComponent(signature.cloudName)}/image/upload`,
    { method: "POST", body: formData },
  );
  const payload = await response.json();
  if (!response.ok) {
    throw new Error(payload.error?.message || "Cloudinary could not upload this image.");
  }
  if (!payload.secure_url) {
    throw new Error("Cloudinary did not return the uploaded image URL.");
  }
  return payload.secure_url;
};
