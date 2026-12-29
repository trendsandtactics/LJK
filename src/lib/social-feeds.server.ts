import { createServerFn } from "@tanstack/react-start";

import {
  YOUTUBE_CHANNEL_SHORTS_URL,
  YOUTUBE_CHANNEL_VIDEOS_URL,
  YOUTUBE_FULL_VIDEOS_RSS_URL,
  YOUTUBE_RSS_URL,
  YOUTUBE_SHORTS_RSS_URL,
  isLikelyYouTubeShort,
  parseYouTubeAtomFeed,
  parseYouTubeChannelPageHtml,
  sanitizeHttpUrl,
  splitAndDedupeYouTubeVideos,
  type SocialFeedsResponse,
  type YouTubeVideoItem,
  type YouTubeVideoKind,
} from "@/lib/social-feeds";

const CACHE_TTL_MS = 5 * 60 * 1000;
const ERROR_BACKOFF_MS = 30 * 1000;
const FETCH_TIMEOUT_MS = 6000;
const SHORT_PROBE_TIMEOUT_MS = 3000;

const BROWSER_USER_AGENT =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";

let cachedFeed: { expiresAt: number; data: SocialFeedsResponse } | null = null;
let lastGoodFeed: SocialFeedsResponse | null = null;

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

async function fetchYouTubeChannelPage(
  url: string,
  kind: YouTubeVideoKind,
  limit = 12,
): Promise<YouTubeVideoItem[]> {
  const safeUrl = sanitizeHttpUrl(url);
  if (!safeUrl) throw new Error("Invalid YouTube channel URL");

  const response = await fetchWithTimeout(safeUrl, FETCH_TIMEOUT_MS, {
    headers: {
      Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
      "Accept-Language": "en-US,en;q=0.9",
      "User-Agent": BROWSER_USER_AGENT,
    },
  });
  if (!response.ok) {
    throw new Error(`YouTube channel page returned HTTP ${response.status}`);
  }

  const html = await response.text();
  return parseYouTubeChannelPageHtml(html, kind, limit);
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
    const errors: string[] = [];

    if (overrideUrl) {
      try {
        const overridden = await fetchYouTubeFeed(overrideUrl, undefined, 20);
        collected.push(...(await classifyFallbackVideos(overridden)));
      } catch (err) {
        errors.push(err instanceof Error ? err.message : "Failed to fetch override RSS feed");
      }
    } else {
      const [fullResult, shortsResult] = await Promise.allSettled([
        fetchYouTubeFeed(fullFeedUrl, "full", 12),
        fetchYouTubeFeed(shortsFeedUrl, "short", 15),
      ]);

      if (fullResult.status === "fulfilled") collected.push(...fullResult.value);
      else errors.push(String(fullResult.reason));
      if (shortsResult.status === "fulfilled") collected.push(...shortsResult.value);
      else errors.push(String(shortsResult.reason));

      if (
        fullResult.status === "rejected" ||
        shortsResult.status === "rejected" ||
        collected.length === 0
      ) {
        try {
          const mainItems = await fetchYouTubeFeed(YOUTUBE_RSS_URL, undefined, 15);
          const existingIds = new Set(collected.map((item) => item.videoId ?? item.url));
          const missing = mainItems.filter((item) => !existingIds.has(item.videoId ?? item.url));
          if (missing.length > 0) {
            collected.push(...(await classifyFallbackVideos(missing)));
          }
        } catch (err) {
          errors.push(err instanceof Error ? err.message : "Failed to fetch main RSS feed");
        }
      }
    }

    // YouTube RSS endpoints frequently return HTTP 503; fall back to channel tab pages.
    const hasFull = collected.some((item) => item.videoKind === "full");
    const hasShorts = collected.some((item) => item.videoKind === "short");

    if (!overrideUrl && (!hasFull || !hasShorts)) {
      const fallbacks: Array<Promise<YouTubeVideoItem[]>> = [];
      if (!hasFull) fallbacks.push(fetchYouTubeChannelPage(YOUTUBE_CHANNEL_VIDEOS_URL, "full", 12));
      if (!hasShorts) {
        fallbacks.push(fetchYouTubeChannelPage(YOUTUBE_CHANNEL_SHORTS_URL, "short", 12));
      }

      const fallbackResults = await Promise.allSettled(fallbacks);
      const existingIds = new Set(collected.map((item) => item.videoId ?? item.url));
      for (const result of fallbackResults) {
        if (result.status === "fulfilled") {
          for (const item of result.value) {
            const key = item.videoId ?? item.url;
            if (!existingIds.has(key)) {
              existingIds.add(key);
              collected.push(item);
            }
          }
        } else {
          errors.push(String(result.reason));
        }
      }
    }

    const { fullVideos, shorts } = splitAndDedupeYouTubeVideos(collected, 12);
    if (fullVideos.length === 0 && shorts.length === 0) {
      if (lastGoodFeed) {
        cachedFeed = { expiresAt: Date.now() + ERROR_BACKOFF_MS, data: lastGoodFeed };
        return lastGoodFeed;
      }
      return {
        fullVideos: [],
        shorts: [],
        updatedAt: new Date().toISOString(),
        error: errors[0] ?? "Failed to load YouTube feed",
      };
    }

    const data: SocialFeedsResponse = {
      fullVideos,
      shorts,
      updatedAt: new Date().toISOString(),
    };

    cachedFeed = { expiresAt: Date.now() + CACHE_TTL_MS, data };
    lastGoodFeed = data;
    return data;
  } catch (error) {
    if (lastGoodFeed) {
      cachedFeed = { expiresAt: Date.now() + ERROR_BACKOFF_MS, data: lastGoodFeed };
      return lastGoodFeed;
    }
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
