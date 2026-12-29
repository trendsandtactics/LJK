import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  createMemoryHistory,
  createRootRoute,
  createRouter,
  RouterProvider,
} from "@tanstack/react-router";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { SiteLayout } from "@/components/site-layout";
import { SocialFeedSection } from "@/components/social-feed-section";
import {
  YOUTUBE_CHANNEL_ID,
  YOUTUBE_FULL_VIDEOS_RSS_URL,
  YOUTUBE_RSS_URL,
  YOUTUBE_SHORTS_RSS_URL,
  isLikelyYouTubeShort,
  parseYouTubeAtomFeed,
  parseYouTubeChannelPageHtml,
  sanitizeHttpUrl,
  splitAndDedupeYouTubeVideos,
  type SocialFeedsResponse,
} from "@/lib/social-feeds";
import { routeTree } from "@/routeTree.gen";

const sampleMixedAtom = `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns:yt="http://www.youtube.com/xml/schemas/2015" xmlns:media="http://search.yahoo.com/mrss/" xmlns="http://www.w3.org/2005/Atom">
  <entry>
    <id>yt:video:fullVid0001</id>
    <yt:videoId>fullVid0001</yt:videoId>
    <title>LJK IT Wing &amp; State Conference</title>
    <link rel="alternate" href="https://www.youtube.com/watch?v=fullVid0001"/>
    <author><name>LJK IT Wing</name></author>
    <published>2026-12-20T10:30:00+00:00</published>
    <media:group>
      <media:thumbnail url="https://i.ytimg.com/vi/fullVid0001/hqdefault.jpg"/>
      <media:description>Complete coverage of the conference &amp; speeches.</media:description>
    </media:group>
  </entry>
  <entry>
    <id>yt:video:shortVid002</id>
    <yt:videoId>shortVid002</yt:videoId>
    <title>Quick Highlight #shorts</title>
    <link rel="alternate" href="https://www.youtube.com/shorts/shortVid002"/>
    <author><name>LJK IT Wing</name></author>
    <published>2026-12-22T09:00:00+00:00</published>
    <media:group>
      <media:thumbnail url="https://i.ytimg.com/vi/shortVid002/hqdefault.jpg"/>
      <media:description>Short reel clip from Chennai.</media:description>
    </media:group>
  </entry>
</feed>`;

const mockFeedResponse: SocialFeedsResponse = {
  fullVideos: [
    {
      id: "youtube-fullVid0001",
      title: "LJK IT Wing State Conference",
      description: "Full coverage of the conference and speeches.",
      url: "https://www.youtube.com/watch?v=fullVid0001",
      publishedAt: "2026-12-20T10:30:00.000Z",
      thumbnailUrl: "https://i.ytimg.com/vi/fullVid0001/hqdefault.jpg",
      author: "LJK IT Wing",
      videoId: "fullVid0001",
      videoKind: "full",
    },
  ],
  shorts: [
    {
      id: "youtube-shortVid002",
      title: "Youth Rally Highlights #shorts",
      description: "Vertical reel clip from Chennai.",
      url: "https://www.youtube.com/shorts/shortVid002",
      publishedAt: "2026-12-22T09:00:00.000Z",
      thumbnailUrl: "https://i.ytimg.com/vi/shortVid002/hqdefault.jpg",
      author: "LJK IT Wing",
      videoId: "shortVid002",
      videoKind: "short",
    },
  ],
  updatedAt: "2026-12-26T10:00:00.000Z",
};

describe("YouTube feed helpers", () => {
  it("uses official YouTube channel and separate playlist RSS URLs", () => {
    expect(YOUTUBE_RSS_URL).toContain(YOUTUBE_CHANNEL_ID);
    expect(YOUTUBE_FULL_VIDEOS_RSS_URL).toBe(
      "https://www.youtube.com/feeds/videos.xml?playlist_id=UULFPv_o4d76xfTAxIXP34Inkg",
    );
    expect(YOUTUBE_SHORTS_RSS_URL).toBe(
      "https://www.youtube.com/feeds/videos.xml?playlist_id=UUSHPv_o4d76xfTAxIXP34Inkg",
    );
  });

  it("blocks unsafe URLs and separates YouTube Shorts from Full-Size Videos", () => {
    expect(sanitizeHttpUrl("javascript:alert(1)")).toBeUndefined();
    expect(isLikelyYouTubeShort({ url: "https://www.youtube.com/shorts/abc1234" })).toBe(true);
    expect(isLikelyYouTubeShort({ title: "Event recap #Shorts" })).toBe(true);

    const items = parseYouTubeAtomFeed(sampleMixedAtom);
    const { fullVideos, shorts } = splitAndDedupeYouTubeVideos([
      ...items,
      { ...items[0]!, id: "dup" },
    ]);

    expect(fullVideos).toHaveLength(1);
    expect(fullVideos[0]?.videoId).toBe("fullVid0001");
    expect(shorts).toHaveLength(1);
    expect(shorts[0]?.videoId).toBe("shortVid002");
  });

  it("parses YouTube channel Videos and Shorts HTML fallback pages", () => {
    const videosData = {
      contents: {
        twoColumnBrowseResultsRenderer: {
          tabs: [
            {
              tabRenderer: {
                selected: true,
                content: {
                  richGridRenderer: {
                    contents: [
                      {
                        richItemRenderer: {
                          content: {
                            lockupViewModel: {
                              contentId: "dE_Ia2_LXEw",
                              contentImage: {
                                thumbnailViewModel: {
                                  image: {
                                    sources: [
                                      { url: "https://i.ytimg.com/vi/dE_Ia2_LXEw/hq720.jpg", width: 720 },
                                    ],
                                  },
                                },
                              },
                              metadata: {
                                lockupMetadataViewModel: {
                                  title: { content: "LJK Speech" },
                                  metadata: {
                                    contentMetadataViewModel: {
                                      metadataRows: [
                                        {
                                          metadataParts: [
                                            { text: { content: "15" }, accessibilityLabel: "15 views" },
                                            { text: { content: "2w ago" }, accessibilityLabel: "2 weeks ago" },
                                          ],
                                        },
                                      ],
                                    },
                                  },
                                },
                              },
                            },
                          },
                        },
                      },
                    ],
                  },
                },
              },
            },
          ],
        },
      },
    };
    const shortsData = {
      contents: {
        twoColumnBrowseResultsRenderer: {
          tabs: [
            {
              tabRenderer: {
                selected: true,
                content: {
                  richGridRenderer: {
                    contents: [
                      {
                        richItemRenderer: {
                          content: {
                            shortsLockupViewModel: {
                              entityId: "shorts-shelf-item-QJZ1P5fmaTI",
                              onTap: {
                                innertubeCommand: {
                                  reelWatchEndpoint: { videoId: "QJZ1P5fmaTI" },
                                },
                              },
                              overlayMetadata: {
                                primaryText: { content: "CM in Snooze Mode" },
                              },
                              thumbnailViewModel: {
                                thumbnailViewModel: {
                                  image: {
                                    sources: [
                                      { url: "https://i.ytimg.com/vi/QJZ1P5fmaTI/oar2.jpg", width: 405 },
                                    ],
                                  },
                                },
                              },
                            },
                          },
                        },
                      },
                    ],
                  },
                },
              },
            },
          ],
        },
      },
    };

    const nowMs = Date.UTC(2026, 11, 29);
    const full = parseYouTubeChannelPageHtml(
      `<script>var ytInitialData = ${JSON.stringify(videosData)};</script>`,
      "full",
      12,
      nowMs,
    );
    const shorts = parseYouTubeChannelPageHtml(
      `<script>var ytInitialData = ${JSON.stringify(shortsData)};</script>`,
      "short",
      12,
      nowMs,
    );

    expect(full).toHaveLength(1);
    expect(full[0]).toMatchObject({
      videoId: "dE_Ia2_LXEw",
      title: "LJK Speech",
      url: "https://www.youtube.com/watch?v=dE_Ia2_LXEw",
      videoKind: "full",
    });
    expect(shorts).toHaveLength(1);
    expect(shorts[0]).toMatchObject({
      videoId: "QJZ1P5fmaTI",
      title: "CM in Snooze Mode",
      url: "https://www.youtube.com/shorts/QJZ1P5fmaTI",
      videoKind: "short",
    });
  });
});

describe("SocialFeedSection (YouTube-only)", () => {
  let container: HTMLDivElement | null = null;

  beforeEach(() => {
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
  });

  afterEach(() => {
    container?.remove();
    container = null;
    vi.restoreAllMocks();
  });

  it("shows only YouTube on /activities and excludes Facebook, Instagram, and X", async () => {
    const queryClient = new QueryClient();
    const router = createRouter({
      routeTree,
      history: createMemoryHistory({ initialEntries: ["/activities"] }),
      context: { queryClient },
    });

    await act(async () => {
      await router.load();
    });

    container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);

    await act(async () => {
      root.render(
        <QueryClientProvider client={queryClient}>
          <RouterProvider router={router} />
        </QueryClientProvider>,
      );
    });

    const section = container.querySelector("#social-feeds");
    expect(section).not.toBeNull();
    expect(container.querySelector(".activities-bento")).toBeNull();
    expect(container.querySelector(".updates-feature")).toBeNull();
    expect(section?.querySelector("#instagram-feed")).toBeNull();
    expect(section?.querySelector("#facebook-feed")).toBeNull();
    expect(section?.querySelector('iframe[src*="facebook.com"]')).toBeNull();
    expect(section?.querySelector('iframe[src*="instagram.com"]')).toBeNull();
    expect(section?.querySelector(".twitter-timeline")).toBeNull();
    expect(section?.textContent).not.toContain("Instagram");
    expect(section?.textContent).not.toContain("Facebook");
    expect(section?.textContent).toContain("Reels, Shorts & Videos");

    await act(async () => {
      root.unmount();
    });
  });

  it("renders separate Full-Size Videos and Reels & Shorts grids with matching modals and no manual refresh UI", async () => {
    const queryClient = new QueryClient();
    const fetchFeed = vi.fn().mockResolvedValue(mockFeedResponse);

    const testRoot = createRootRoute({
      component: () => (
        <SiteLayout>
          <SocialFeedSection initialData={mockFeedResponse} fetchFeed={fetchFeed} />
        </SiteLayout>
      ),
    });
    const testRouter = createRouter({
      routeTree: testRoot,
      history: createMemoryHistory({ initialEntries: ["/"] }),
      context: { queryClient },
    });
    await act(async () => {
      await testRouter.load();
    });

    container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);

    await act(async () => {
      root.render(
        <QueryClientProvider client={queryClient}>
          <RouterProvider router={testRouter} />
        </QueryClientProvider>,
      );
    });

    // No manual refresh button or "Updated at" timestamp
    expect(container.querySelector(".social-feed-refresh")).toBeNull();
    expect(container.querySelector(".social-feed-updated")).toBeNull();
    expect(container.textContent).not.toContain("Updated at");

    // Automatically refetches on mount
    expect(fetchFeed).toHaveBeenCalledTimes(1);

    const shortsEl = container.querySelector("#youtube-shorts");
    const fullEl = container.querySelector("#youtube-full-videos");
    expect(shortsEl).not.toBeNull();
    expect(fullEl).not.toBeNull();
    // Reels & Shorts must render BEFORE Full-Size Videos
    expect(
      Boolean(
        shortsEl &&
        fullEl &&
        shortsEl.compareDocumentPosition(fullEl) & Node.DOCUMENT_POSITION_FOLLOWING,
      ),
    ).toBe(true);
    expect(container.querySelectorAll("#youtube-full-videos .yt-video-card")).toHaveLength(1);
    expect(container.querySelectorAll("#youtube-shorts .yt-video-card--short")).toHaveLength(1);

    // Filter to Reels & Shorts only
    const shortsTab = Array.from(container.querySelectorAll(".social-filter-btn")).find((btn) =>
      btn.textContent?.includes("Reels & Shorts"),
    ) as HTMLButtonElement | undefined;
    expect(shortsTab).toBeDefined();

    await act(async () => {
      shortsTab?.click();
    });

    expect(container.querySelector("#youtube-full-videos")).toBeNull();
    expect(container.querySelector("#youtube-shorts")).not.toBeNull();

    // Open vertical Shorts modal
    const shortPlayBtn = container.querySelector(
      "#youtube-shorts .yt-video-card__play",
    ) as HTMLButtonElement | null;
    expect(shortPlayBtn).not.toBeNull();

    await act(async () => {
      shortPlayBtn?.click();
    });

    expect(container.querySelector(".social-video-modal__dialog--short")).not.toBeNull();
    expect(
      container.querySelector(
        '.social-video-modal iframe[src*="youtube-nocookie.com/embed/shortVid002"]',
      ),
    ).not.toBeNull();

    await act(async () => {
      root.unmount();
    });
  });
});
