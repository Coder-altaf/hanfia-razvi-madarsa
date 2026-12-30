const removeTrailingSlash = (url: string): string => {
  return url.trim().replace(/\/+$/, "");
};

export const apiConfig = {
  baseUrl: removeTrailingSlash(
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api"
  ),

  imageBaseUrl: removeTrailingSlash(
    process.env.NEXT_PUBLIC_IMAGE_BASE_URL || "http://localhost:8000"
  ),

  timeout: 30000,

  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
} as const;

// Generate API URL
export const getApiUrl = (endpoint: string): string => {
  return `${apiConfig.baseUrl}/${endpoint.replace(/^\/+/, "")}`;
};

// Generate image URL
export const getImageUrl = (path?: string | null): string => {
  if (!path?.trim()) return "/images/placeholder.png";

  const imagePath = path.trim();

  // Already complete URL or temporary browser image
  if (/^(https?:\/\/|blob:|data:image\/)/i.test(imagePath)) {
    return imagePath;
  }

  // Frontend public folder images
  if (imagePath.startsWith("/images/")) {
    return imagePath;
  }

  // Backend public folder images
  return `${apiConfig.imageBaseUrl}/${imagePath.replace(/^\/+/, "")}`;
};

export default apiConfig;