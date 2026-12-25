/** Every image and video on the site is served from the "portfolio-images" Vercel Blob store. */
export const BLOB_ORIGIN = "https://nbpg6wnesjmggiwy.public.blob.vercel-storage.com";

export const asset = (file: string) => `${BLOB_ORIGIN}/images/${file}`;
