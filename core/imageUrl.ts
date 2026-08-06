import { IMAGE_URL } from "@/core/url";

export const getImageUrl = (path?: string | null): { uri: string } => {
  const fallback = "https://www.gravatar.com/avatar/?d=mp";

  if (!path) return { uri: fallback };

  if (path.startsWith("http") || path.startsWith("file://")) {
    return { uri: path };
  }

  const cleanBase = IMAGE_URL.replace(/\/$/, "");
  const cleanPath = path.startsWith("/") ? path : `/${path}`;

  return { uri: `${cleanBase}${cleanPath}` };
};
