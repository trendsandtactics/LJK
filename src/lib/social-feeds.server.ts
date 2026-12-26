import { createServerFn } from "@tanstack/react-start";

import {
  YOUTUBE_FULL_VIDEOS_RSS_URL,
  YOUTUBE_RSS_URL,
  YOUTUBE_SHORTS_RSS_URL,
  isLikelyYouTubeShort,
  parseYouTubeAtomFeed,
  sanitizeHttpUrl,
  splitAndDedupeYouTubeVideos,
  type SocialFeedsResponse,
  type YouTubeVideoItem,
  type YouTubeVideoKind,
} from "@/lib/social-feeds";

const CACHE_TTL_MS = 60 * 1000;
const FETCH_TIMEOUT_MS = 8000;
const SHORT_PROBE_TIMEOUT_MS = 3000;

let cachedFeed: { expiresAt: number; data: SocialFeedsResponse } | null = null;

function readEnv(key: string): string | undefined {
  if (typeof process === "undefined" || !process.env) return undefined;
  const value = process.env[key]?.trim();
  return value ? value : undefined;
}

async function fetchWithTimeout(
  url: string,
  timeoutMs = FETCH_TIMEOUT_MS,
  init?: RequestInit,
): Promise<Response> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, {
      ...init,
      cache: "no-store",
      signal: controller.signal,
      headers: {
        Accept: "application/atom+xml, application/xml, text/xml;q=0.9, */*;q=0.8",
        "Cache-Control": "no-cache",
        "User-Agent": "LJK-IT-Wing-Website/1.0",
        ...(init?.headers ?? {}),
      },
    });
  } finally {
    clearTimeout(timeout);
  }
}

async function fetchYouTubeFeed(
  url: string,
  forcedKind?: YouTubeVideoKind,
  limit = 15,
): Promise<YouTubeVideoItem[]> {
  const safeUrl = sanitizeHttpUrl(url);
  if (!safeUrl) throw new Error("Invalid YouTube feed URL");

  const response = await fetchWithTimeout(safeUrl);
  if (!response.ok) {
    throw new Error(`YouTube feed returned HTTP ${response.status}`);
  }

  const xml = await response.text();
  return parseYouTubeAtomFeed(xml, forcedKind, limit);
}

async function probeIsShort(videoId: string): Promise<boolean | undefined> {
  try {
    const response = await fetchWithTimeout(
      `https://www.youtube.com/shorts/${encodeURIComponent(videoId)}`,
      SHORT_PROBE_TIMEOUT_MS,
      { method: "HEAD", redirect: "manual" },
    );
    if (response.status === 200) return true;
    if (response.status >= 300 && response.status < 400) return false;
    return undefined;
  } catch {
    return undefined;
  }
}

async function classifyFallbackVideos(items: YouTubeVideoItem[]): Promise<YouTubeVideoItem[]> {
  return await Promise.all(
    items.map(async (item) => {
      if (isLikelyYouTubeShort(item)) {
        return {
          ...item,
          videoKind: "short" as const,
          url: item.videoId ? `https://www.youtube.com/shorts/${item.videoId}` : item.url,
        };
      }
      if (!item.videoId) return item;
      const isShort = await probeIsShort(item.videoId);
      if (isShort === true) {
        return {
          ...item,
          videoKind: "short" as const,
          url: `https://www.youtube.com/shorts/${item.videoId}`,
        };
      }
      return { ...item, videoKind: "full" as const };
    }),
  );
}

async function loadYouTubeFeeds(): Promise<SocialFeedsResponse> {
  if (cachedFeed && Date.now() < cachedFeed.expiresAt) {
    return cachedFeed.data;
  }

  const overrideUrl = readEnv("SOCIAL_FEED_YOUTUBE_RSS_URL");
  const fullFeedUrl = readEnv("SOCIAL_FEED_YOUTUBE_FULL_RSS_URL") ?? YOUTUBE_FULL_VIDEOS_RSS_URL;
  const shortsFeedUrl = readEnv("SOCIAL_FEED_YOUTUBE_SHORTS_RSS_URL") ?? YOUTUBE_SHORTS_RSS_URL;

  try {
    const collected: YouTubeVideoItem[] = [];

    if (overrideUrl) {
      const overridden = await fetchYouTubeFeed(overrideUrl, undefined, 20);
      collected.push(...(await classifyFallbackVideos(overridden)));
    } else {
      const [fullResult, shortsResult] = await Promise.allSettled([
        fetchYouTubeFeed(fullFeedUrl, "full", 12),
        fetchYouTubeFeed(shortsFeedUrl, "short", 15),
      ]);

      if (fullResult.status === "fulfilled") collected.push(...fullResult.value);
      if (shortsResult.status === "fulfilled") collected.push(...shortsResult.value);

      if (
        fullResult.status === "rejected" ||
        shortsResult.status === "rejected" ||
        collected.length === 0
      ) {
        const mainItems = await fetchYouTubeFeed(YOUTUBE_RSS_URL, undefined, 15);
        const existingIds = new Set(collected.map((item) => item.videoId ?? item.url));
        const missing = mainItems.filter((item) => !existingIds.has(item.videoId ?? item.url));
        if (missing.length > 0) {
          collected.push(...(await classifyFallbackVideos(missing)));
        }
      }
    }

    const { fullVideos, shorts } = splitAndDedupeYouTubeVideos(collected, 12);
    const data: SocialFeedsResponse = {
      fullVideos,
      shorts,
      updatedAt: new Date().toISOString(),
    };

    cachedFeed = { expiresAt: Date.now() + CACHE_TTL_MS, data };
    return data;
  } catch (error) {
    return {
      fullVideos: [],
      shorts: [],
      updatedAt: new Date().toISOString(),
      error: error instanceof Error ? error.message : "Failed to load YouTube feed",
    };
  }
}

export const getSocialFeeds = createServerFn({ method: "GET" }).handler(async () => {
  return await loadYouTubeFeeds();
});
