export const DLS_YOUTUBE_CHANNEL_URL = "https://www.youtube.com/@dlsnextgen-s";

const YOUTUBE_HOST_RE = /(^|\.)youtube\.com$/i;
const YOUTU_BE_HOST_RE = /^youtu\.be$/i;

export function isValidYoutubeUrl(input: unknown): boolean {
  if (typeof input !== "string") return false;
  const raw = input.trim();
  if (!raw) return false;
  try {
    const u = new URL(raw);
    if (u.protocol !== "http:" && u.protocol !== "https:") return false;
    const host = u.hostname.replace(/^www\./i, "");
    if (YOUTU_BE_HOST_RE.test(host)) {
      const id = u.pathname.replace(/^\//, "").split("/")[0];
      return /^[A-Za-z0-9_-]{6,}$/.test(id);
    }
    if (!YOUTUBE_HOST_RE.test(host)) return false;
    const p = u.pathname;
    if (p === "/watch") {
      const v = u.searchParams.get("v");
      return !!v && /^[A-Za-z0-9_-]{6,}$/.test(v);
    }
    if (p.startsWith("/shorts/") || p.startsWith("/embed/")) {
      const id = p.split("/")[2];
      return !!id && /^[A-Za-z0-9_-]{6,}$/.test(id);
    }
    return false;
  } catch {
    return false;
  }
}

export function extractYoutubeId(input: unknown): string | null {
  if (typeof input !== "string") return null;
  const raw = input.trim();
  if (!raw) return null;
  try {
    const u = new URL(raw);
    if (u.protocol !== "http:" && u.protocol !== "https:") return null;
    const host = u.hostname.replace(/^www\./i, "");
    if (YOUTU_BE_HOST_RE.test(host)) {
      const id = u.pathname.replace(/^\//, "").split("/")[0];
      return /^[A-Za-z0-9_-]{6,}$/.test(id) ? id : null;
    }
    if (!YOUTUBE_HOST_RE.test(host)) return null;
    const p = u.pathname;
    if (p === "/watch") {
      const v = u.searchParams.get("v");
      return v && /^[A-Za-z0-9_-]{6,}$/.test(v) ? v : null;
    }
    if (p.startsWith("/shorts/") || p.startsWith("/embed/")) {
      const id = p.split("/")[2];
      return id && /^[A-Za-z0-9_-]{6,}$/.test(id) ? id : null;
    }
    return null;
  } catch {
    return null;
  }
}

export function getYoutubeEmbedUrl(input: unknown): string | null {
  const id = extractYoutubeId(input);
  if (!id) return null;
  return `https://www.youtube-nocookie.com/embed/${id}`;
}

export function getYoutubeThumbnailUrl(input: unknown): string | null {
  const id = extractYoutubeId(input);
  if (!id) return null;
  return `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
}
