
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link, createFileRoute } from "@tanstack/react-router";

import { AboutSection } from "@/components/about-section";
import { SocialFeedSection } from "@/components/social-feed-section";
import { SocialLinks } from "@/components/social-links";
import { StateLeadershipSection } from "@/components/state-leadership";
import { Button } from "@/components/ui/button";
import { contentPages, homeCopy } from "@/data/website-content";
import { useLanguage } from "@/components/site-layout";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: homeCopy.seoTitle.en },
      { name: "description", content: homeCopy.seoDescription.en },
      { property: "og:title", content: homeCopy.seoTitle.en },
      { property: "og:description", content: homeCopy.seoDescription.en },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

const bannerSlides = [
  {
    src: "/Ljktamilnaduhomebanner1.png",
    mobileSrc: "/mobilehero.jpeg",
    width: 1671,
    height: 941,
    mobileWidth: 941,
    mobileHeight: 1672,
    alt: {
      en: "LJK leaders greeting viewers in front of a map of Tamil Nadu.",
      ta: "தமிழ்நாட்டின் வரைபடத்தின் முன் LJK தலைவர்கள் வணக்கம் தெரிவிக்கின்றனர்.",
    },
  },
] as const;

function HomePage() {
  const { language } = useLanguage();

  const t = (text: { en: string; ta: string }) =>
    text[language];

  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const joinAction = homeCopy.actions.find(
    (action) => action.to === "/join-it-wing"
  );

  // Five key goals / values
  const missionGoalsSection =
    contentPages["/mission-vision"].sections[2];

  useEffect(() => {
    if (isPaused) return;

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveSlide(
        (prev) => (prev + 1) % bannerSlides.length
      );
    }, 4500);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  return (
    <main className="home-page" lang={language}>

      {/* HERO BANNER */}
      <section
        className="home-banner"
        aria-label={t(homeCopy.heroTitle)}
      >
        <h1 className="sr-only">
          {t(homeCopy.heroTitle)}
        </h1>

        <div
          className="home-banner__stage"
          role="region"
          aria-roledescription="carousel"
          aria-label={
            language === "en"
              ? "LJK IT Wing showcase banners"
              : "LJK தகவல் தொழில்நுட்ப அணி காட்சிப் பேனர்கள்"
          }
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
        >
          <div className="home-banner__viewport">
            <div
              className="home-banner__track"
              style={{
                transform: `translate3d(-${activeSlide * 100}%, 0, 0)`,
              }}
            >
              {bannerSlides.map((slide, index) => (
                <div
                  key={slide.src}
                  className={`home-banner__slide${
                    index === activeSlide ? " is-active" : ""
                  }`}
                  aria-hidden={index !== activeSlide}
                >
                  <div className="home-banner__media">
                    <picture className="home-banner__picture">
                      <source
                        media="(max-width: 767px)"
                        srcSet={slide.mobileSrc}
                        width={slide.mobileWidth}
                        height={slide.mobileHeight}
                      />

                      <img
                        className="home-banner__image"
                        src={slide.src}
                        alt={t(slide.alt)}
                        width={slide.width}
                        height={slide.height}
                        loading="eager"
                        decoding="async"
                      />
                    </picture>

                    {joinAction && (
                      <Button
                        asChild
                        size="lg"
                        className="home-banner__join-btn"
                      >
                        <Link to={joinAction.to}>
                          <span>{t(joinAction.label)}</span>
                          <ArrowRight aria-hidden="true" />
                        </Link>
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <AboutSection />

      {/* FIVE KEY GOALS / VALUES */}
      {missionGoalsSection?.listItems && (
        <section
          className="mission-section"
          aria-labelledby="home-mission-title"
          style={{
            backgroundImage: "url('/images/our-mission-bg.png')",
          }}
        >
          <div className="mission-section__overlay" />

          <div className="section-inner mission-section__content">
            <article className="mission-goals-card mission-goals-card--home">

              <div className="mission-goals-card__top">
                <div className="mission-goals-card__head">

                  <p className="eyebrow content-page__eyebrow">
                    {language === "en"
                      ? "5 Key Values"
                      : "5 முக்கிய மதிப்புகள்"}
                  </p>

                  <h2 id="home-mission-title">
                    {t(missionGoalsSection.title)}
                  </h2>

                </div>

                <Link
                  to="/mission-vision"
                  className="text-action"
                >
                  {t(contentPages["/mission-vision"].title)}
                  <ArrowRight aria-hidden="true" />
                </Link>
              </div>

              <ol className="mission-goals-list">
                {missionGoalsSection.listItems
                  .slice(0, 5)
                  .map((item, idx) => (
                    <li
                      className="mission-goals-item"
                      key={item.en}
                    >
                      <span className="mission-goals-item__num">
                        {String(idx + 1).padStart(2, "0")}
                      </span>

                      <p>{t(item)}</p>
                    </li>
                  ))}
              </ol>

            </article>
          </div>
        </section>
      )}

      {/* STATE LEADERSHIP */}
      <StateLeadershipSection
        id="home-state-leadership"
        showAction
      />

      {/* SOCIAL MEDIA FEED */}
      <SocialFeedSection />

      {/* CONNECT / CTA SECTION */}
      <section
        className="connect-section home-cta"
        aria-labelledby="home-cta-title"
      >
        <div className="section-inner connect-section__inner">

          <div className="connect-section__copy">

            <p className="eyebrow">
              {t(contentPages["/digital-connect"].eyebrow)}
            </p>

            <h2 id="home-cta-title">
              {t(homeCopy.introTitle)}
            </h2>

            <p className="home-cta__body">
              {t(homeCopy.ctaBody)}
            </p>

            <SocialLinks
              className="home-cta__socials"
              showHandles
            />

          </div>

          <div className="home-cta__actions">
            {homeCopy.actions.map((action, index) => (
              <Button
                key={action.to}
                asChild
                variant={
                  index === 0
                    ? "secondary"
                    : "outline"
                }
                size="lg"
                className={
                  index === 0
                    ? "cta-btn-primary"
                    : "cta-btn-outline"
                }
              >
                <Link to={action.to}>
                  {t(action.label)}
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            ))}
          </div>

        </div>
      </section>

    </main>
  );
}
