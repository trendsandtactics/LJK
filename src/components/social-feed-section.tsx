import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  AlertCircle,
  CalendarDays,
  ExternalLink,
  Film,
  Play,
  Smartphone,
  X as CloseIcon,
} from "lucide-react";

import { useLanguage } from "@/components/site-layout";
import { SocialIcon } from "@/components/social-links";
import { Button } from "@/components/ui/button";
import {
  YOUTUBE_CHANNEL_URL,
  type SocialFeedsResponse,
  type YouTubeVideoItem,
} from "@/lib/social-feeds";
import { getSocialFeeds } from "@/lib/social-feeds.server";

type FilterValue = "all" | "short" | "full";

const AUTO_REFRESH_MS = 60 * 1000;

function formatPublishedDate(iso: string, language: "en" | "ta"): string {
  const time = Date.parse(iso);
  if (Number.isNaN(time) || time <= 0) {
    return language === "en" ? "Recent upload" : "சமீபத்திய பதிவு";
  }
  try {
    return new Intl.DateTimeFormat(language === "en" ? "en-IN" : "ta-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(new Date(time));
  } catch {
    return new Date(time).toISOString().slice(0, 10);
  }
}

function YouTubeVideoCard({
  item,
  language,
  onPlay,
}: {
  item: YouTubeVideoItem;
  language: "en" | "ta";
  onPlay: (video: YouTubeVideoItem) => void;
}) {
  const isShort = item.videoKind === "short";
  const isPlayable = Boolean(item.videoId);

  return (
    <article
      className={`yt-video-card${isShort ? " yt-video-card--short" : " yt-video-card--full"}`}
    >
      {item.thumbnailUrl && (
        <div className="yt-video-card__media">
          <img src={item.thumbnailUrl} alt={item.title} loading="lazy" decoding="async" />
          <span className={`yt-kind-badge${isShort ? " yt-kind-badge--short" : ""}`}>
            {isShort
              ? language === "en"
                ? "Short / Reel"
                : "ஷார்ட்ஸ்"
              : language === "en"
                ? "Full Video"
                : "முழு காணொளி"}
          </span>
          {isPlayable && (
            <button
              type="button"
              className="yt-video-card__play"
              aria-label={
                language === "en" ? `Play video: ${item.title}` : `காணொளியை இயக்கவும்: ${item.title}`
              }
              onClick={() => onPlay(item)}
            >
              <Play aria-hidden="true" />
            </button>
          )}
        </div>
      )}

      <div className="yt-video-card__body">
        <div className="yt-video-card__date">
          <CalendarDays aria-hidden="true" />
          <time dateTime={item.publishedAt}>{formatPublishedDate(item.publishedAt, language)}</time>
        </div>
        <h3>{item.title}</h3>
        <div className="yt-video-card__footer">
          <a href={item.url} target="_blank" rel="noreferrer" className="yt-video-card__link">
            <span>
              {isShort
                ? language === "en"
                  ? "Watch Short"
                  : "ஷார்ட்ஸ் பார்க்க"
                : language === "en"
                  ? "Watch on YouTube"
                  : "YouTube-இல் பார்க்க"}
            </span>
            <ExternalLink aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}

export function SocialFeedSection({
  initialData,
  fetchFeed = () => getSocialFeeds(),
}: {
  initialData?: SocialFeedsResponse;
  fetchFeed?: () => Promise<SocialFeedsResponse>;
}) {
  const { language } = useLanguage();
  const [filter, setFilter] = useState<FilterValue>("all");
  const [activeVideo, setActiveVideo] = useState<YouTubeVideoItem | null>(null);

  const { data, isLoading, isError } = useQuery<SocialFeedsResponse>({
    queryKey: ["youtube-feeds"],
    queryFn: fetchFeed,
    initialData,
    staleTime: 30 * 1000,
    refetchInterval: AUTO_REFRESH_MS,
    refetchIntervalInBackground: false,
    refetchOnWindowFocus: true,
    refetchOnMount: "always",
    retry: 2,
  });

  useEffect(() => {
    if (!activeVideo) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveVideo(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeVideo]);

  const fullVideos = data?.fullVideos ?? [];
  const shorts = data?.shorts ?? [];
  const totalCount = fullVideos.length + shorts.length;

  const showShortsSection = filter === "all" || filter === "short";
  const showFullSection = filter === "all" || filter === "full";

  return (
    <section
      id="social-feeds"
      className="subpage-band subpage-band--soft yt-feed-section"
      aria-labelledby="yt-feed-title"
    >
      <div className="section-inner">
        <header className="social-feed-head">
          <div className="social-feed-head__copy">
            <h2 id="yt-feed-title">
              {language === "en" ? "Reels, Shorts & Videos" : "ரீல்ஸ், ஷார்ட்ஸ் & காணொளிகள்"}
            </h2>
          </div>

          <div className="social-feed-head__actions">
            <Button asChild size="sm" className="yt-channel-cta">
              <a href={YOUTUBE_CHANNEL_URL} target="_blank" rel="noreferrer">
                <span className="yt-channel-cta__icon" aria-hidden="true">
                  <SocialIcon id="youtube" />
                </span>
                <span>{language === "en" ? "Open YouTube" : "YouTube திறக்க"}</span>
                <ExternalLink aria-hidden="true" />
              </a>
            </Button>
          </div>
        </header>

        <div
          className="social-feed-filters"
          role="group"
          aria-label={language === "en" ? "Filter videos" : "காணொளிகளை வடிகட்ட"}
        >
          <button
            type="button"
            className={`social-filter-btn${filter === "all" ? " is-active" : ""}`}
            aria-pressed={filter === "all"}
            onClick={() => setFilter("all")}
          >
            <span>{language === "en" ? "All" : "அனைத்தும்"}</span>
            <span className="social-filter-btn__count">{totalCount}</span>
          </button>
          <button
            type="button"
            className={`social-filter-btn${filter === "short" ? " is-active" : ""}`}
            aria-pressed={filter === "short"}
            onClick={() => setFilter("short")}
          >
            <Smartphone className="yt-filter-lucide" aria-hidden="true" />
            <span>{language === "en" ? "Reels & Shorts" : "ரீல்ஸ் & ஷார்ட்ஸ்"}</span>
            <span className="social-filter-btn__count">{shorts.length}</span>
          </button>
          <button
            type="button"
            className={`social-filter-btn${filter === "full" ? " is-active" : ""}`}
            aria-pressed={filter === "full"}
            onClick={() => setFilter("full")}
          >
            <Film className="yt-filter-lucide" aria-hidden="true" />
            <span>{language === "en" ? "Full-Size Videos" : "முழு நீளக் காணொளிகள்"}</span>
            <span className="social-filter-btn__count">{fullVideos.length}</span>
          </button>
        </div>

        {isLoading && (
          <div className="yt-shorts-grid" aria-busy="true">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div className="social-feed-skeleton" key={idx} aria-hidden="true" />
            ))}
          </div>
        )}

        {!isLoading && totalCount === 0 && (
          <div className="social-feed-empty" role="status">
            <AlertCircle aria-hidden="true" />
            <div>
              <strong>
                {isError || data?.error
                  ? language === "en"
                    ? "Videos could not be loaded right now."
                    : "காணொளிகளை இப்போது பெற முடியவில்லை."
                  : language === "en"
                    ? "No videos available yet."
                    : "காணொளிகள் இன்னும் ஏற்றப்படவில்லை."}
              </strong>
              <p>
                {language === "en"
                  ? "Visit our official YouTube channel directly."
                  : "எங்கள் அதிகாரப்பூர்வ YouTube தளத்தை நேரடியாகப் பார்வையிடவும்."}
              </p>
            </div>
          </div>
        )}

        {!isLoading && showShortsSection && shorts.length > 0 && (
          <div className="yt-group" id="youtube-shorts">
            <header className="yt-group__head">
              <div className="yt-group__title-wrap">
                <span className="yt-group__icon yt-group__icon--short" aria-hidden="true">
                  <Smartphone />
                </span>
                <div>
                  <h3>{language === "en" ? "Reels & Shorts" : "ரீல்ஸ் & ஷார்ட்ஸ்"}</h3>
                </div>
              </div>
              <span className="yt-group__count">{shorts.length}</span>
            </header>

            <div className="yt-shorts-grid">
              {shorts.map((video) => (
                <YouTubeVideoCard
                  key={video.id}
                  item={video}
                  language={language}
                  onPlay={setActiveVideo}
                />
              ))}
            </div>
          </div>
        )}

        {!isLoading && filter === "short" && shorts.length === 0 && totalCount > 0 && (
          <div className="social-feed-empty" role="status">
            <Smartphone aria-hidden="true" />
            <div>
              <strong>
                {language === "en"
                  ? "No Reels & Shorts found in the latest uploads."
                  : "சமீபத்திய பதிவுகளில் ரீல்ஸ் & ஷார்ட்ஸ் இல்லை."}
              </strong>
            </div>
          </div>
        )}

        {!isLoading && showFullSection && fullVideos.length > 0 && (
          <div className="yt-group" id="youtube-full-videos">
            <header className="yt-group__head">
              <div className="yt-group__title-wrap">
                <span className="yt-group__icon" aria-hidden="true">
                  <Film />
                </span>
                <div>
                  <h3>{language === "en" ? "Full-Size Videos" : "முழு நீளக் காணொளிகள்"}</h3>
                </div>
              </div>
              <span className="yt-group__count">{fullVideos.length}</span>
            </header>

            <div className="yt-full-grid">
              {fullVideos.map((video) => (
                <YouTubeVideoCard
                  key={video.id}
                  item={video}
                  language={language}
                  onPlay={setActiveVideo}
                />
              ))}
            </div>
          </div>
        )}

        {!isLoading && filter === "full" && fullVideos.length === 0 && totalCount > 0 && (
          <div className="social-feed-empty" role="status">
            <Film aria-hidden="true" />
            <div>
              <strong>
                {language === "en"
                  ? "No full-size videos found in the latest uploads."
                  : "சமீபத்திய பதிவுகளில் முழு நீளக் காணொளிகள் இல்லை."}
              </strong>
            </div>
          </div>
        )}
      </div>

      {activeVideo?.videoId && (
        <div
          className="social-video-modal"
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title}
          onClick={() => setActiveVideo(null)}
        >
          <div
            className={`social-video-modal__dialog${activeVideo.videoKind === "short" ? " social-video-modal__dialog--short" : ""}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="social-video-modal__head">
              <h3>{activeVideo.title}</h3>
              <button
                type="button"
                className="social-video-modal__close"
                aria-label={language === "en" ? "Close video" : "காணொளியை மூடவும்"}
                onClick={() => setActiveVideo(null)}
              >
                <CloseIcon aria-hidden="true" />
              </button>
            </div>
            <div
              className={`social-video-modal__frame${activeVideo.videoKind === "short" ? " social-video-modal__frame--short" : ""}`}
            >
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${activeVideo.videoId}?autoplay=1`}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
