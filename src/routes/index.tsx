import { useEffect, useState } from "react";
import {
  ArrowRight,
  Clapperboard,
  Code2,
  Eye,
  Network,
  Radio,
  Scale,
  ShieldCheck,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Link, createFileRoute } from "@tanstack/react-router";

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
    src: "/ljkhomebanner11.png",
    alt: {
      en: "LJK leaders greeting viewers in front of a map of Tamil Nadu.",
      ta: "தமிழ்நாட்டின் வரைபடத்தின் முன் LJK தலைவர்கள் வணக்கம் தெரிவிக்கின்றனர்.",
    },
  },
  {
    src: "/ljkhomebanner22.png",
    alt: {
      en: "LJK banner featuring leadership waving in front of the Tamil Nadu map.",
      ta: "தமிழ்நாட்டின் வரைபடத்தின் முன் கையசைத்து வணங்கும் LJK தலைமைப் பேனர்.",
    },
  },
  {
    src: "/ljkhomebanner33.png",
    alt: {
      en: "LJK leaders offering a raised-hand greeting in front of the Tamil Nadu map.",
      ta: "தமிழ்நாட்டின் வரைபடத்தின் முன் கைகூப்பி வரவேற்கும் LJK தலைவர்கள்.",
    },
  },
] as const;

const bannerSloganLines = ["சொல்!", "அல்ல!!", "செயல்!!!"] as const;

const activityIcons: LucideIcon[] = [Radio, Clapperboard, Code2, Network];
const principleIcons: LucideIcon[] = [ShieldCheck, Scale, Users, Eye];

function HomePage() {
  const { language } = useLanguage();
  const t = (text: { en: string; ta: string }) => text[language];
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const exploreAction = homeCopy.actions.find((action) => action.to === "/about-us");
  const joinAction = homeCopy.actions.find((action) => action.to === "/join-it-wing");
  const keyActivitiesSection = contentPages["/about-us"].sections[1];
  const principlesSection = contentPages["/ideology"].sections[1];
  const missionGoalsSection = contentPages["/mission-vision"].sections[2];
  const exploreActivitiesLabel =
    contentPages["/about-us"].sections[2]?.actions?.[0]?.label ??
    exploreAction?.label ??
    contentPages["/activities"].title;

  useEffect(() => {
    if (isPaused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % bannerSlides.length);
    }, 4500);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  return (
    <main className="home-page" lang={language}>
      <section className="home-banner" aria-labelledby="banner-title">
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
            <div className="home-banner__vignette" aria-hidden="true" />
            <div className="home-banner__slogan" aria-label={bannerSloganLines.join(" ")}>
              {bannerSloganLines.map((word, index) => (
                <span
                  className="home-banner__slogan-line"
                  style={{ animationDelay: `${index * 130}ms` }}
                  key={word}
                >
                  {word}
                </span>
              ))}
            </div>
            <div
              className="home-banner__track"
              style={{ transform: `translate3d(-${activeSlide * 100}%, 0, 0)` }}
            >
              {bannerSlides.map((slide, index) => (
                <div
                  key={slide.src}
                  className={`home-banner__slide${index === activeSlide ? " is-active" : ""}`}
                  aria-hidden={index !== activeSlide}
                >
                  <img
                    className="home-banner__image"
                    src={slide.src}
                    alt={t(slide.alt)}
                    loading="eager"
                    decoding="async"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="section-inner home-banner__panel-wrap">
          <div className="home-banner__content">
            <div className="home-banner__headline-col">
              <p className="eyebrow home-banner__eyebrow">
                <span className="home-banner__beacon" aria-hidden="true" />
                <Sparkles className="home-banner__eyebrow-icon" aria-hidden="true" />
                <span>
                  {language === "en"
                    ? "Latchiya Jananayaka Katchi · IT Wing"
                    : "லட்சிய ஜனநாயகக் கட்சி · தகவல் தொழில்நுட்ப அணி"}
                </span>
              </p>
              <h1 id="banner-title">{t(homeCopy.heroTitle)}</h1>
              <div className="home-banner__actions">
                {exploreAction && (
                  <Button asChild size="lg" className="hero-cta-primary">
                    <Link to={exploreAction.to}>
                      {t(exploreAction.label)} <ArrowRight aria-hidden="true" />
                    </Link>
                  </Button>
                )}
                {joinAction && (
                  <Button asChild size="lg" variant="outline" className="hero-cta-secondary">
                    <Link to={joinAction.to}>
                      {t(joinAction.label)} <ArrowRight aria-hidden="true" />
                    </Link>
                  </Button>
                )}
              </div>
            </div>

            <div className="home-banner__copy-col">
              <p className="home-banner__description">{t(homeCopy.heroBody)}</p>
              <div className="home-banner__pillars" aria-label={t(homeCopy.quickLinksTitle)}>
                <Link to="/mission-vision" className="home-banner__pillar-chip">
                  {t(contentPages["/mission-vision"].title)}
                  <ArrowRight aria-hidden="true" />
                </Link>
                <Link to="/digital-connect" className="home-banner__pillar-chip">
                  {t(contentPages["/digital-connect"].title)}
                  <ArrowRight aria-hidden="true" />
                </Link>
                <Link to="/leadership" className="home-banner__pillar-chip">
                  {t(contentPages["/leadership"].title)}
                  <ArrowRight aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {keyActivitiesSection?.items && (
        <section className="activities-section" aria-labelledby="home-activities-title">
          <div className="section-inner">
            <div className="activities-section__heading">
              <div className="activities-section__heading-copy">
                <p className="eyebrow">{t(contentPages["/about-us"].eyebrow)}</p>
                <h2 id="home-activities-title">{t(keyActivitiesSection.title)}</h2>
                <p className="activities-section__lead">{t(contentPages["/activities"].lead)}</p>
              </div>
              <Link to="/activities" className="text-action">
                {t(exploreActivitiesLabel)}
                <ArrowRight aria-hidden="true" />
              </Link>
            </div>
            <div className="activity-list">
              {keyActivitiesSection.items.map((item, index) => {
                const Icon = activityIcons[index] ?? Radio;
                return (
                  <article className="activity-item" key={item.title.en}>
                    <div className="activity-item__head">
                      <span className="activity-item__icon" aria-hidden="true">
                        <Icon />
                      </span>
                      <span className="activity-item__number">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3>{t(item.title)}</h3>
                    <p>{t(item.body)}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {principlesSection?.items && (
        <section className="principles-section" aria-labelledby="home-principles-title">
          <div className="section-inner">
            <div className="principles-section__heading">
              <div className="principles-section__heading-copy">
                <p className="eyebrow">{t(contentPages["/ideology"].eyebrow)}</p>
                <h2 id="home-principles-title">{t(principlesSection.title)}</h2>
                <p className="principles-section__lead">{t(contentPages["/ideology"].lead)}</p>
              </div>
              <Link to="/ideology" className="text-action">
                {t(contentPages["/ideology"].title)} <ArrowRight aria-hidden="true" />
              </Link>
            </div>
            <div className="principles-grid">
              {principlesSection.items.map((item, index) => {
                const Icon = principleIcons[index] ?? ShieldCheck;
                return (
                  <article className="principle-card" key={item.title.en}>
                    <span className="principle-card__icon" aria-hidden="true">
                      <Icon />
                    </span>
                    <div className="principle-card__body">
                      <span className="principle-card__number">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h3>{t(item.title)}</h3>
                      <p>{t(item.body)}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {missionGoalsSection?.listItems && (
        <section className="mission-section" aria-labelledby="home-mission-title">
          <div className="section-inner">
            <article className="mission-goals-card mission-goals-card--home">
              <div className="mission-goals-card__top">
                <div className="mission-goals-card__head">
                  <p className="eyebrow content-page__eyebrow">
                    {language === "en" ? "5 Key Goals" : "5 முக்கிய இலக்குகள்"}
                  </p>
                  <h2 id="home-mission-title">{t(missionGoalsSection.title)}</h2>
                </div>
                <Link to="/mission-vision" className="text-action">
                  {t(contentPages["/mission-vision"].title)} <ArrowRight aria-hidden="true" />
                </Link>
              </div>
              <ol className="mission-goals-list">
                {missionGoalsSection.listItems.map((item, idx) => (
                  <li className="mission-goals-item" key={item.en}>
                    <span className="mission-goals-item__num">{idx + 1}</span>
                    <p>{t(item)}</p>
                  </li>
                ))}
              </ol>
            </article>
          </div>
        </section>
      )}

      <StateLeadershipSection id="home-state-leadership" showAction />

      <section className="connect-section home-cta" aria-labelledby="home-cta-title">
        <div className="section-inner connect-section__inner">
          <div className="connect-section__copy">
            <p className="eyebrow">{t(contentPages["/digital-connect"].eyebrow)}</p>
            <h2 id="home-cta-title">{t(homeCopy.introTitle)}</h2>
            <p className="home-cta__body">{t(homeCopy.ctaBody)}</p>
            <ul
              className="home-cta__highlights"
              aria-label={t(contentPages["/digital-connect"].title)}
            >
              <li>{language === "en" ? "Verified Information" : "சரிபார்க்கப்பட்ட தகவல்"}</li>
              <li>{language === "en" ? "Official Channels" : "அதிகாரப்பூர்வத் தளங்கள்"}</li>
              <li>{language === "en" ? "English & தமிழ்" : "தமிழ் & ஆங்கிலம்"}</li>
            </ul>
            <SocialLinks className="home-cta__socials" showHandles />
          </div>
          <div className="home-cta__actions">
            {homeCopy.actions.map((action, index) => (
              <Button
                key={action.to}
                asChild
                variant={index === 0 ? "secondary" : "outline"}
                size="lg"
                className={index === 0 ? "cta-btn-primary" : "cta-btn-outline"}
              >
                <Link to={action.to}>
                  {t(action.label)} <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
