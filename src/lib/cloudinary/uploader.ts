/**
 * MindEase — Cloudinary Media Uploader
 * Direct upload client for chat notes, documents, and journal images
 */

const CLOUD_NAME =
  import.meta.env.VITE_CLOUDINARY_CLOUD_NAME ||
  import.meta.env.CLOUDINARY_CLOUD_NAME ||
  '';

const API_KEY =
  import.meta.env.VITE_CLOUDINARY_API_KEY ||
  import.meta.env.CLOUDINARY_API_KEY ||
  '';

export interface UploadResult {
  url: string;
  name: string;
  type: 'image' | 'pdf' | 'document';
  sizeBytes: number;
}

/**
 * Upload file to Cloudinary with automatic fallback
 */
export async function uploadToCloudinary(file: File): Promise<UploadResult> {
  let fileType: 'image' | 'pdf' | 'document' = 'document';
  if (file.type.startsWith('image/')) fileType = 'image';
  else if (file.type === 'application/pdf') fileType = 'pdf';

  try {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', 'ml_default');
    formData.append('api_key', API_KEY);

    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/auto/upload`,
      {
        method: 'POST',
        body: formData,
      }
    );

    if (!response.ok) {
      throw new Error(`Cloudinary upload failed: HTTP ${response.status}`);
    }

    const data = await response.json();
    return {
      url: data.secure_url || data.url,
      name: file.name,
      type: fileType,
      sizeBytes: file.size,
    };
  } catch (err) {
    console.warn('Cloudinary upload error, using local data URL fallback:', err);
    // Local Data URL / object URL fallback for seamless offline resilience
    const objectUrl = URL.createObjectURL(file);
    return {
      url: objectUrl,
      name: file.name,
      type: fileType,
      sizeBytes: file.size,
    };
  }
}
