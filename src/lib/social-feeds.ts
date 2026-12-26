export const YOUTUBE_CHANNEL_ID = "UCPv_o4d76xfTAxIXP34Inkg";
export const YOUTUBE_CHANNEL_SUFFIX = YOUTUBE_CHANNEL_ID.replace(/^UC/, "");
export const YOUTUBE_CHANNEL_URL = `https://www.youtube.com/channel/${YOUTUBE_CHANNEL_ID}`;
export const YOUTUBE_RSS_URL = `https://www.youtube.com/feeds/videos.xml?channel_id=${YOUTUBE_CHANNEL_ID}`;
export const YOUTUBE_FULL_VIDEOS_RSS_URL = `https://www.youtube.com/feeds/videos.xml?playlist_id=UULF${YOUTUBE_CHANNEL_SUFFIX}`;
export const YOUTUBE_SHORTS_RSS_URL = `https://www.youtube.com/feeds/videos.xml?playlist_id=UUSH${YOUTUBE_CHANNEL_SUFFIX}`;

export type YouTubeVideoKind = "full" | "short";

export interface YouTubeVideoItem {
  id: string;
  title: string;
  description: string;
  url: string;
  publishedAt: string;
  thumbnailUrl?: string;
  author: string;
  videoId?: string;
  videoKind: YouTubeVideoKind;
}

export interface SocialFeedsResponse {
  fullVideos: YouTubeVideoItem[];
  shorts: YouTubeVideoItem[];
  updatedAt: string;
  error?: string;
}

const DEFAULT_AUTHOR = "LJK IT Wing";
const SHORT_HASHTAG_RE = /(?:#shorts?|#reels?)\b/i;

export function sanitizeHttpUrl(raw?: string | null): string | undefined {
  if (!raw) return undefined;
  const trimmed = raw.trim();
  if (!trimmed) return undefined;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
  } catch {
    return undefined;
  }
  return undefined;
}

export function decodeHtmlEntities(input: string): string {
  return input
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex: string) => {
      const code = Number.parseInt(hex, 16);
      return Number.isFinite(code) ? String.fromCodePoint(code) : "";
    })
    .replace(/&#(\d+);/g, (_, num: string) => {
      const code = Number.parseInt(num, 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : "";
    })
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;|&#0?39;/g, "'")
    .replace(/&nbsp;/g, " ");
}

export function stripHtmlToText(input: string, maxLength = 220): string {
  const withoutCdata = input.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1");
  const withoutScripts = withoutCdata
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ");
  const withoutTags = withoutScripts.replace(/<[^>]+>/g, " ");
  const decoded = decodeHtmlEntities(withoutTags)
    .replace(/\s+/g, " ")
    .replace(/\s+([,.!?;:])/g, "$1")
    .trim();
  if (decoded.length <= maxLength) return decoded;
  return `${decoded.slice(0, maxLength - 1).trimEnd()}…`;
}

function extractTagContent(block: string, tagName: string): string | undefined {
  const escaped = tagName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const regex = new RegExp(`<${escaped}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${escaped}>`, "i");
  const match = block.match(regex);
  return match?.[1]?.trim();
}

function extractTagAttribute(block: string, tagName: string, attr: string): string | undefined {
  const escapedTag = tagName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const escapedAttr = attr.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const regex = new RegExp(`<${escapedTag}\\s[^>]*?${escapedAttr}=["']([^"']+)["'][^>]*\\/?>`, "i");
  const match = block.match(regex);
  return match?.[1] ? decodeHtmlEntities(match[1]).trim() : undefined;
}

function normalizeIsoDate(raw?: string): string {
  if (!raw) return new Date(0).toISOString();
  const parsed = Date.parse(raw);
  if (Number.isNaN(parsed)) return new Date(0).toISOString();
  return new Date(parsed).toISOString();
}

export function extractYouTubeVideoId(url?: string, rawId?: string): string | undefined {
  if (rawId) {
    const cleaned = rawId.trim().replace(/^yt:video:/i, "");
    if (/^[a-zA-Z0-9_-]{6,20}$/.test(cleaned)) {
      return cleaned;
    }
  }
  if (!url) return undefined;
  try {
    const parsed = new URL(url);
    const vParam = parsed.searchParams.get("v");
    if (vParam && /^[a-zA-Z0-9_-]{6,20}$/.test(vParam)) return vParam;
    const pathMatch = parsed.pathname.match(/\/(?:shorts|embed|live|v)\/([a-zA-Z0-9_-]{6,20})/);
    if (pathMatch?.[1]) return pathMatch[1];
    if (parsed.hostname.includes("youtu.be")) {
      const id = parsed.pathname.replace(/^\//, "").split("/")[0];
      if (id && /^[a-zA-Z0-9_-]{6,20}$/.test(id)) return id;
    }
  } catch {
    return undefined;
  }
  return undefined;
}

export function isLikelyYouTubeShort(input: {
  url?: string;
  title?: string;
  description?: string;
}): boolean {
  if (input.url && /\/shorts\//i.test(input.url)) return true;
  if (input.title && SHORT_HASHTAG_RE.test(input.title)) return true;
  if (input.description && SHORT_HASHTAG_RE.test(input.description)) return true;
  return false;
}

export function parseYouTubeAtomFeed(
  xml: string,
  forcedKind?: YouTubeVideoKind,
  limit = 15,
): YouTubeVideoItem[] {
  const entries = xml.match(/<entry\b[\s\S]*?<\/entry>/gi) ?? [];
  const items: YouTubeVideoItem[] = [];

  for (const entry of entries) {
    const videoId = extractYouTubeVideoId(
      undefined,
      extractTagContent(entry, "yt:videoId") ?? extractTagContent(entry, "id"),
    );
    const rawHref = sanitizeHttpUrl(extractTagAttribute(entry, "link", "href"));
    const linkHref =
      rawHref ?? (videoId ? `https://www.youtube.com/watch?v=${videoId}` : undefined);
    if (!linkHref) continue;

    const rawTitle = extractTagContent(entry, "title") ?? "YouTube Video";
    const title = stripHtmlToText(rawTitle, 140);
    const rawDesc =
      extractTagContent(entry, "media:description") ??
      extractTagContent(entry, "summary") ??
      extractTagContent(entry, "content") ??
      "";
    const description = stripHtmlToText(rawDesc, 220);
    const publishedAt = normalizeIsoDate(
      extractTagContent(entry, "published") ?? extractTagContent(entry, "updated"),
    );
    const videoKind: YouTubeVideoKind =
      forcedKind ??
      (isLikelyYouTubeShort({ url: linkHref, title, description }) ? "short" : "full");

    const normalizedUrl =
      videoKind === "short" && videoId ? `https://www.youtube.com/shorts/${videoId}` : linkHref;

    const rawThumb =
      extractTagAttribute(entry, "media:thumbnail", "url") ??
      (videoId ? `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg` : undefined);
    const thumbnailUrl = sanitizeHttpUrl(rawThumb);
    const author =
      stripHtmlToText(extractTagContent(entry, "name") ?? DEFAULT_AUTHOR, 60) || DEFAULT_AUTHOR;

    items.push({
      id: `youtube-${videoId ?? normalizedUrl}`,
      title,
      description,
      url: normalizedUrl,
      publishedAt,
      thumbnailUrl,
      author,
      videoId,
      videoKind,
    });

    if (items.length >= limit) break;
  }

  return items;
}

export function splitAndDedupeYouTubeVideos(
  items: YouTubeVideoItem[],
  maxPerSection = 12,
): { fullVideos: YouTubeVideoItem[]; shorts: YouTubeVideoItem[] } {
  const seen = new Set<string>();
  const fullVideos: YouTubeVideoItem[] = [];
  const shorts: YouTubeVideoItem[] = [];

  const sorted = [...items].sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));

  for (const item of sorted) {
    const key = (item.videoId ?? item.url).toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);

    if (item.videoKind === "short") {
      if (shorts.length < maxPerSection) shorts.push(item);
    } else if (fullVideos.length < maxPerSection) {
      fullVideos.push(item);
    }
  }

  return { fullVideos, shorts };
}
