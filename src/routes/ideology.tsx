import {
  ArrowRight,
  Compass,
  Eye,
  Quote,
  Scale,
  ShieldCheck,
  Target,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Link, createFileRoute } from "@tanstack/react-router";

import { useLanguage } from "@/components/site-layout";
import { SubpageCta, SubpageHero } from "@/components/subpage-shell";
import { Button } from "@/components/ui/button";
import { contentPages, type LocalizedText } from "@/data/website-content";

const page = contentPages["/ideology"];
const principleIcons: LucideIcon[] = [ShieldCheck, Scale, Users, Eye];

const relatedLinks = [
  {
    to: "/mission-vision" as const,
    icon: Target,
    eyebrow: { en: "Direction", ta: "திசை" },
    title: contentPages["/mission-vision"].title,
    desc: contentPages["/mission-vision"].lead,
  },
  {
    to: "/leadership" as const,
    icon: Compass,
    eyebrow: { en: "Guidance", ta: "வழிகாட்டல்" },
    title: contentPages["/leadership"].title,
    desc: contentPages["/leadership"].lead,
  },
  {
    to: "/about-us" as const,
    icon: Users,
    eyebrow: { en: "Organisation", ta: "அமைப்பு" },
    title: contentPages["/about-us"].title,
    desc: contentPages["/about-us"].lead,
  },
];

export const Route = createFileRoute("/ideology")({
  head: () => ({
    meta: [
      { title: page.seoTitle.en },
      { name: "description", content: page.seoDescription.en },
      { property: "og:title", content: page.seoTitle.en },
      { property: "og:description", content: page.seoDescription.en },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: IdeologyPage,
});

function IdeologyPage() {
  const { language } = useLanguage();
  const t = (text: LocalizedText) => text[language];

  const introSection = page.sections[0];
  const corePrinciples = page.sections[1];

  return (
    <main className="content-page ideology-page" lang={language}>
      <SubpageHero
        eyebrow={page.eyebrow}
        title={page.title}
        lead={page.lead}
        actions={
          <>
            <Button asChild size="lg" className="hero-cta-primary">
              <Link to="/mission-vision">
                <span>{t(contentPages["/mission-vision"].title)}</span>
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="subpage-hero__btn-outline">
              <Link to="/leadership">
                <span>{t(contentPages["/leadership"].title)}</span>
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </>
        }
        aside={
          corePrinciples?.items && (
            <div className="subpage-hero__panel ideology-compass">
              <p className="ideology-compass__label">
                {language === "en" ? "Four Pillars of Integrity" : "நேர்மையின் நான்கு தூண்கள்"}
              </p>
              <div className="ideology-compass__grid">
                {corePrinciples.items.map((item, idx) => {
                  const Icon = principleIcons[idx] ?? ShieldCheck;
                  return (
                    <div className="ideology-compass__item" key={item.title.en}>
                      <span className="ideology-compass__icon" aria-hidden="true">
                        <Icon />
                      </span>
                      <span className="ideology-compass__num">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <strong>{t(item.title)}</strong>
                    </div>
                  );
                })}
              </div>
            </div>
          )
        }
      />

      {introSection && (
        <section className="subpage-band subpage-band--dotted" aria-labelledby="ideology-intro">
          <div className="section-inner">
            <article className="manifesto-card">
              <div className="manifesto-card__badge">
                <Quote aria-hidden="true" />
              </div>
              <div className="manifesto-card__body">
                <p className="eyebrow content-page__eyebrow">01 · {t(page.eyebrow)}</p>
                <h2 id="ideology-intro">{t(introSection.title)}</h2>
                {introSection.paragraphs?.map((paragraph, idx) => (
                  <p key={idx} className="manifesto-card__text">
                    {t(paragraph)}
                  </p>
                ))}
                <div className="manifesto-card__chips">
                  {corePrinciples?.items?.map((item) => (
                    <span key={item.title.en}>{t(item.title)}</span>
                  ))}
                </div>
              </div>
            </article>
          </div>
        </section>
      )}

      {corePrinciples?.items && (
        <section
          className="subpage-band subpage-band--soft"
          aria-labelledby="core-principles-title"
        >
          <div className="section-inner">
            <header className="subpage-section-head">
              <div>
                <p className="eyebrow content-page__eyebrow">02 · {t(page.title)}</p>
                <h2 id="core-principles-title">{t(corePrinciples.title)}</h2>
              </div>
              <Link to="/digital-connect" className="text-action">
                <span>{t(contentPages["/digital-connect"].title)}</span>
                <ArrowRight aria-hidden="true" />
              </Link>
            </header>

            <div className="principles-grid ideology-cards">
              {corePrinciples.items.map((item, index) => {
                const Icon = principleIcons[index] ?? ShieldCheck;
                return (
                  <article className="principle-card principle-card--rich" key={item.title.en}>
                    <div className="principle-card__top">
                      <span className="principle-card__icon" aria-hidden="true">
                        <Icon />
                      </span>
                      <span className="principle-card__number">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <div className="principle-card__body">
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

      <section className="activities-section" aria-labelledby="ideology-explore-title">
        <div className="section-inner">
          <header className="activities-section__heading">
            <div className="activities-section__heading-copy">
              <p className="eyebrow">
                {language === "en" ? "Continue Exploring" : "தொடர்ந்து அறியுங்கள்"}
              </p>
              <h2 id="ideology-explore-title">
                {language === "en" ? "Principles in Action" : "செயலில் எங்கள் கொள்கைகள்"}
              </h2>
            </div>
          </header>

          <div className="explore-cards-grid">
            {relatedLinks.map((card) => {
              const Icon = card.icon;
              return (
                <Link to={card.to} className="explore-card" key={card.to}>
                  <span className="activity-item__icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <p className="explore-card__eyebrow">{t(card.eyebrow)}</p>
                  <h3>{t(card.title)}</h3>
                  <p>{t(card.desc)}</p>
                  <span className="explore-card__cta">
                    {language === "en" ? "Explore" : "பார்க்க"}
                    <ArrowRight aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <SubpageCta
        id="ideology-cta-title"
        title={{
          en: "Accurate. Responsible. Transparent.",
          ta: "துல்லியம். பொறுப்புணர்வு. வெளிப்படைத்தன்மை.",
        }}
        body={contentPages["/digital-connect"].lead}
        primaryAction={{
          to: "/digital-connect",
          label: contentPages["/digital-connect"].title,
        }}
        secondaryAction={{
          to: "/join-it-wing",
          label: contentPages["/join-it-wing"].title,
        }}
      />
    </main>
  );
}
