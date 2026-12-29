export const YOUTUBE_CHANNEL_ID = "UCPv_o4d76xfTAxIXP34Inkg";
export const YOUTUBE_CHANNEL_SUFFIX = YOUTUBE_CHANNEL_ID.replace(/^UC/, "");
export const YOUTUBE_CHANNEL_URL = `https://www.youtube.com/channel/${YOUTUBE_CHANNEL_ID}`;
export const YOUTUBE_CHANNEL_VIDEOS_URL = `${YOUTUBE_CHANNEL_URL}/videos`;
export const YOUTUBE_CHANNEL_SHORTS_URL = `${YOUTUBE_CHANNEL_URL}/shorts`;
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
      ...(thumbnailUrl ? { thumbnailUrl } : {}),
      author,
      ...(videoId ? { videoId } : {}),
      videoKind,
    });

    if (items.length >= limit) break;
  }

  return items;
}

function parseRelativeTimeToIso(raw?: string, nowMs = Date.now()): string {
  if (!raw) return new Date(0).toISOString();
  const normalized = raw.trim().toLowerCase();
  const match = normalized.match(
    /(\d+)\s*(s|sec|second|seconds|m|min|minute|minutes|h|hr|hour|hours|d|day|days|w|wk|week|weeks|mo|month|months|y|yr|year|years)\b/,
  );
  if (!match?.[1] || !match[2]) return new Date(0).toISOString();
  const amount = Number.parseInt(match[1], 10);
  if (!Number.isFinite(amount) || amount <= 0) return new Date(0).toISOString();

  const unit = match[2];
  let unitMs = 0;
  if (unit.startsWith("s")) unitMs = 1000;
  else if (unit === "m" || unit.startsWith("min")) unitMs = 60 * 1000;
  else if (unit.startsWith("h")) unitMs = 60 * 60 * 1000;
  else if (unit.startsWith("d")) unitMs = 24 * 60 * 60 * 1000;
  else if (unit.startsWith("w")) unitMs = 7 * 24 * 60 * 60 * 1000;
  else if (unit === "mo" || unit.startsWith("month")) unitMs = 30 * 24 * 60 * 60 * 1000;
  else if (unit.startsWith("y")) unitMs = 365 * 24 * 60 * 60 * 1000;

  if (unitMs <= 0) return new Date(0).toISOString();
  return new Date(Math.max(0, nowMs - amount * unitMs)).toISOString();
}

function pickBestThumbnail(sources: unknown): string | undefined {
  if (!Array.isArray(sources) || sources.length === 0) return undefined;
  let bestUrl: string | undefined;
  let bestWidth = -1;
  for (const entry of sources) {
    if (!entry || typeof entry !== "object") continue;
    const candidate = entry as { url?: unknown; width?: unknown };
    if (typeof candidate.url !== "string") continue;
    const safeUrl = sanitizeHttpUrl(candidate.url);
    if (!safeUrl) continue;
    const width = typeof candidate.width === "number" ? candidate.width : 0;
    if (width >= bestWidth) {
      bestWidth = width;
      bestUrl = safeUrl;
    }
  }
  return bestUrl;
}

function extractYtInitialData(html: string): Record<string, unknown> | null {
  const patterns = [
    /var\s+ytInitialData\s*=\s*(\{[\s\S]*?\});\s*<\/script>/,
    /ytInitialData\s*=\s*(\{[\s\S]*?\});\s*<\/script>/,
    /window\["ytInitialData"\]\s*=\s*(\{[\s\S]*?\});/,
  ];
  for (const pattern of patterns) {
    const match = html.match(pattern);
    if (!match?.[1]) continue;
    try {
      const parsed: unknown = JSON.parse(match[1]);
      if (parsed && typeof parsed === "object") {
        return parsed as Record<string, unknown>;
      }
    } catch {
      continue;
    }
  }
  return null;
}

function extractRichGridContents(data: Record<string, unknown>): unknown[] {
  const contents = data["contents"] as Record<string, unknown> | undefined;
  const twoCol = contents?.["twoColumnBrowseResultsRenderer"] as
    | Record<string, unknown>
    | undefined;
  const tabs = twoCol?.["tabs"];
  if (!Array.isArray(tabs)) return [];

  const activeTab = tabs.find((tab) => {
    const renderer = (tab as Record<string, unknown> | undefined)?.["tabRenderer"] as
      | Record<string, unknown>
      | undefined;
    return renderer?.["selected"] === true;
  }) as Record<string, unknown> | undefined;

  const renderer = activeTab?.["tabRenderer"] as Record<string, unknown> | undefined;
  const tabContent = renderer?.["content"] as Record<string, unknown> | undefined;
  const richGrid = tabContent?.["richGridRenderer"] as Record<string, unknown> | undefined;
  return Array.isArray(richGrid?.["contents"]) ? richGrid["contents"] : [];
}

export function parseYouTubeChannelPageHtml(
  html: string,
  kind: YouTubeVideoKind,
  limit = 12,
  nowMs = Date.now(),
): YouTubeVideoItem[] {
  const data = extractYtInitialData(html);
  if (!data) return [];

  const gridContents = extractRichGridContents(data);
  const items: YouTubeVideoItem[] = [];

  for (const entry of gridContents) {
    const richItem = (entry as Record<string, unknown> | undefined)?.["richItemRenderer"] as
      | Record<string, unknown>
      | undefined;
    const content = richItem?.["content"] as Record<string, unknown> | undefined;
    if (!content) continue;

    if (kind === "short") {
      const shortsVm = content["shortsLockupViewModel"] as Record<string, unknown> | undefined;
      const reelItem = content["reelItemRenderer"] as Record<string, unknown> | undefined;

      if (shortsVm) {
        const onTap = shortsVm["onTap"] as Record<string, unknown> | undefined;
        const cmd = onTap?.["innertubeCommand"] as Record<string, unknown> | undefined;
        const reelEndpoint = cmd?.["reelWatchEndpoint"] as Record<string, unknown> | undefined;
        const entityId =
          typeof shortsVm["entityId"] === "string"
            ? shortsVm["entityId"].replace(/^shorts-shelf-item-/i, "")
            : undefined;
        const videoId = extractYouTubeVideoId(
          undefined,
          typeof reelEndpoint?.["videoId"] === "string" ? reelEndpoint["videoId"] : entityId,
        );
        if (!videoId) continue;

        const overlayMetadata = shortsVm["overlayMetadata"] as Record<string, unknown> | undefined;
        const primaryText = overlayMetadata?.["primaryText"] as Record<string, unknown> | undefined;
        const rawTitle =
          typeof primaryText?.["content"] === "string"
            ? primaryText["content"]
            : typeof shortsVm["accessibilityText"] === "string"
              ? shortsVm["accessibilityText"]
              : "YouTube Short";
        const title = stripHtmlToText(rawTitle, 140);

        const thumbVm = shortsVm["thumbnailViewModel"] as Record<string, unknown> | undefined;
        const innerThumbVm = thumbVm?.["thumbnailViewModel"] as Record<string, unknown> | undefined;
        const imageObj = innerThumbVm?.["image"] as Record<string, unknown> | undefined;
        const fallbackThumb = shortsVm["thumbnail"] as Record<string, unknown> | undefined;
        const endpointThumb = reelEndpoint?.["thumbnail"] as Record<string, unknown> | undefined;

        const thumbnailUrl =
          pickBestThumbnail(imageObj?.["sources"]) ??
          pickBestThumbnail(fallbackThumb?.["sources"]) ??
          pickBestThumbnail(endpointThumb?.["thumbnails"]) ??
          `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;

        items.push({
          id: `youtube-${videoId}`,
          title,
          description: "",
          url: `https://www.youtube.com/shorts/${videoId}`,
          publishedAt: new Date(0).toISOString(),
          thumbnailUrl,
          author: DEFAULT_AUTHOR,
          videoId,
          videoKind: "short",
        });
      } else if (reelItem) {
        const videoId = extractYouTubeVideoId(
          undefined,
          typeof reelItem["videoId"] === "string" ? reelItem["videoId"] : undefined,
        );
        if (!videoId) continue;
        const headline = reelItem["headline"] as Record<string, unknown> | undefined;
        const rawTitle =
          typeof headline?.["simpleText"] === "string" ? headline["simpleText"] : "YouTube Short";
        const thumbObj = reelItem["thumbnail"] as Record<string, unknown> | undefined;
        const thumbnailUrl =
          pickBestThumbnail(thumbObj?.["thumbnails"]) ??
          `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;

        items.push({
          id: `youtube-${videoId}`,
          title: stripHtmlToText(rawTitle, 140),
          description: "",
          url: `https://www.youtube.com/shorts/${videoId}`,
          publishedAt: new Date(0).toISOString(),
          thumbnailUrl,
          author: DEFAULT_AUTHOR,
          videoId,
          videoKind: "short",
        });
      }
    } else {
      const lockupVm = content["lockupViewModel"] as Record<string, unknown> | undefined;
      const videoRenderer = content["videoRenderer"] as Record<string, unknown> | undefined;

      if (lockupVm) {
        const videoId = extractYouTubeVideoId(
          undefined,
          typeof lockupVm["contentId"] === "string" ? lockupVm["contentId"] : undefined,
        );
        if (!videoId) continue;

        const metadata = lockupVm["metadata"] as Record<string, unknown> | undefined;
        const lockupMeta = metadata?.["lockupMetadataViewModel"] as
          | Record<string, unknown>
          | undefined;
        const titleObj = lockupMeta?.["title"] as Record<string, unknown> | undefined;
        const rawTitle =
          typeof titleObj?.["content"] === "string" ? titleObj["content"] : "YouTube Video";

        const metaContainer = lockupMeta?.["metadata"] as Record<string, unknown> | undefined;
        const contentMeta = metaContainer?.["contentMetadataViewModel"] as
          | Record<string, unknown>
          | undefined;
        const rows = contentMeta?.["metadataRows"];
        let relativeTime: string | undefined;
        if (Array.isArray(rows)) {
          for (const row of rows) {
            const parts = (row as Record<string, unknown> | undefined)?.["metadataParts"];
            if (!Array.isArray(parts)) continue;
            for (const part of parts) {
              const partObj = part as Record<string, unknown> | undefined;
              const label =
                typeof partObj?.["accessibilityLabel"] === "string"
                  ? partObj["accessibilityLabel"]
                  : typeof (partObj?.["text"] as Record<string, unknown> | undefined)?.[
                        "content"
                      ] === "string"
                    ? ((partObj?.["text"] as Record<string, unknown>)["content"] as string)
                    : undefined;
              if (label && /\bago\b/i.test(label)) {
                relativeTime = label;
                break;
              }
            }
            if (relativeTime) break;
          }
        }

        const contentImage = lockupVm["contentImage"] as Record<string, unknown> | undefined;
        const thumbVm = contentImage?.["thumbnailViewModel"] as Record<string, unknown> | undefined;
        const imageObj = thumbVm?.["image"] as Record<string, unknown> | undefined;
        const thumbnailUrl =
          pickBestThumbnail(imageObj?.["sources"]) ??
          `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;

        items.push({
          id: `youtube-${videoId}`,
          title: stripHtmlToText(rawTitle, 140),
          description: "",
          url: `https://www.youtube.com/watch?v=${videoId}`,
          publishedAt: parseRelativeTimeToIso(relativeTime, nowMs),
          thumbnailUrl,
          author: DEFAULT_AUTHOR,
          videoId,
          videoKind: "full",
        });
      } else if (videoRenderer) {
        const videoId = extractYouTubeVideoId(
          undefined,
          typeof videoRenderer["videoId"] === "string" ? videoRenderer["videoId"] : undefined,
        );
        if (!videoId) continue;

        const titleObj = videoRenderer["title"] as Record<string, unknown> | undefined;
        const runs = titleObj?.["runs"];
        const rawTitle = Array.isArray(runs)
          ? runs
              .map((run) => {
                const text = (run as Record<string, unknown> | undefined)?.["text"];
                return typeof text === "string" ? text : "";
              })
              .join("")
          : typeof titleObj?.["simpleText"] === "string"
            ? titleObj["simpleText"]
            : "YouTube Video";

        const publishedObj = videoRenderer["publishedTimeText"] as
          | Record<string, unknown>
          | undefined;
        const relativeTime =
          typeof publishedObj?.["simpleText"] === "string"
            ? publishedObj["simpleText"]
            : undefined;
        const thumbObj = videoRenderer["thumbnail"] as Record<string, unknown> | undefined;
        const thumbnailUrl =
          pickBestThumbnail(thumbObj?.["thumbnails"]) ??
          `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;

        items.push({
          id: `youtube-${videoId}`,
          title: stripHtmlToText(rawTitle, 140),
          description: "",
          url: `https://www.youtube.com/watch?v=${videoId}`,
          publishedAt: parseRelativeTimeToIso(relativeTime, nowMs),
          thumbnailUrl,
          author: DEFAULT_AUTHOR,
          videoId,
          videoKind: "full",
        });
      }
    }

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
