import {
  ArrowLeft,
  ArrowRight,
  Droplets,
  ExternalLink,
  Globe2,
  HeartHandshake,
  Quote,
  Sparkles,
  UserCheck,
  type LucideIcon,
} from "lucide-react";
import { Link, createFileRoute } from "@tanstack/react-router";

import { useLanguage } from "@/components/site-layout";
import { SocialLinks } from "@/components/social-links";
import { Button } from "@/components/ui/button";
import { contentPages, leadershipProfile, type LocalizedText } from "@/data/website-content";

const page = contentPages["/leadership"];
const milestoneIcons: LucideIcon[] = [HeartHandshake, Droplets, Globe2];

export const Route = createFileRoute("/leadership")({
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
  component: LeadershipPage,
});

function LeadershipPage() {
  const { language } = useLanguage();
  const t = (text: LocalizedText) => text[language];

  return (
    <main className="content-page leadership-page" lang={language}>
      <header className="content-page__hero leadership-hero">
        <div className="section-inner content-page__hero-inner leadership-hero__grid">
          <div className="leadership-hero__copy">
            <Link to="/" className="content-page__breadcrumb">
              <ArrowLeft aria-hidden="true" />
              <span>{language === "en" ? "Back to Home" : "முகப்பிற்குத் திரும்பு"}</span>
            </Link>
            <p className="eyebrow content-page__eyebrow">
              <Sparkles className="leaders-section__eyebrow-icon" aria-hidden="true" />
              <span>{t(page.eyebrow)}</span>
            </p>
            <h1>{t(leadershipProfile.name)}</h1>
            <p className="content-page__lead">{t(page.lead)}</p>

            <ul className="leadership-hero__highlights" aria-label={t(page.title)}>
              {leadershipProfile.highlights.map((badge) => (
                <li key={badge.en}>{t(badge)}</li>
              ))}
            </ul>

            <div className="leadership-hero__actions">
              <Button asChild size="lg" className="hero-cta-primary">
                <a href={leadershipProfile.officialWebsite} target="_blank" rel="noreferrer">
                  <span>{t(leadershipProfile.officialWebsiteLabel)}</span>
                  <ExternalLink aria-hidden="true" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="hero-cta-secondary">
                <Link to="/ideology">
                  <span>{t(leadershipProfile.secondaryActionLabel)}</span>
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>

            <dl className="leadership-hero__stats" aria-label={t(leadershipProfile.role)}>
              {leadershipProfile.impactStats.map((stat) => (
                <div className="leadership-hero__stat" key={stat.label.en}>
                  <dd>{t(stat.value)}</dd>
                  <dt>{t(stat.label)}</dt>
                </div>
              ))}
            </dl>

            <nav
              className="leadership-hero__jumps"
              aria-label={language === "en" ? "Jump to section" : "பிரிவுக்குச் செல்லவும்"}
            >
              <a href="#leader-journey">{language === "en" ? "Journey" : "பயணம்"}</a>
              <a href="#leader-milestones">{language === "en" ? "Milestones" : "சாதனைகள்"}</a>
              <a href="#leader-secretary">
                {language === "en" ? "State Leadership" : "மாநிலத் தலைமை"}
              </a>
            </nav>
          </div>

          <figure className="leadership-portrait">
            <div className="leadership-portrait__frame">
              <img
                src={leadershipProfile.portrait}
                alt={t(leadershipProfile.name)}
                loading="eager"
                decoding="async"
              />
            </div>
            <figcaption className="leadership-portrait__caption">
              <strong>{t(leadershipProfile.name)}</strong>
              <span>{t(leadershipProfile.role)}</span>
            </figcaption>
          </figure>
        </div>
      </header>

      <section
        id="leader-journey"
        className="content-section leadership-journey"
        aria-labelledby="journey-title"
      >
        <div className="section-inner leadership-journey__inner">
          <div className="leadership-journey__aside">
            <p className="eyebrow content-page__eyebrow">{t(leadershipProfile.journeyEyebrow)}</p>
            <h2 id="journey-title">{t(leadershipProfile.journeyTitle)}</h2>
            <p className="leadership-journey__lead">{t(leadershipProfile.journeyLead)}</p>

            <blockquote className="leadership-quote">
              <Quote className="leadership-quote__icon" aria-hidden="true" />
              <p>“{t(leadershipProfile.quote)}”</p>
              <footer>
                <strong>{t(leadershipProfile.name)}</strong>
                <span>{t(leadershipProfile.role)}</span>
              </footer>
            </blockquote>
          </div>

          <div className="leadership-journey__chapters">
            {leadershipProfile.journeyChapters.map((chapter) => (
              <article className="leadership-chapter" key={chapter.number}>
                <div className="leadership-chapter__head">
                  <span className="leadership-chapter__number">{chapter.number}</span>
                  <h3>{t(chapter.title)}</h3>
                </div>
                <p>{t(chapter.body)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="leader-milestones"
        className="activities-section leadership-milestones"
        aria-labelledby="milestones-title"
      >
        <div className="section-inner">
          <header className="activities-section__heading">
            <div className="activities-section__heading-copy">
              <p className="eyebrow">{t(leadershipProfile.actionsEyebrow)}</p>
              <h2 id="milestones-title">{t(leadershipProfile.actionsTitle)}</h2>
              <p className="activities-section__lead">{t(leadershipProfile.actionsLead)}</p>
            </div>
          </header>

          <div className="leadership-milestones__grid">
            {leadershipProfile.milestones.map((item, index) => {
              const Icon = milestoneIcons[index] ?? Sparkles;
              return (
                <article className="activity-item leadership-milestone-card" key={item.number}>
                  <div className="activity-item__head">
                    <span className="activity-item__icon" aria-hidden="true">
                      <Icon />
                    </span>
                    <span className="activity-item__number">{item.number}</span>
                  </div>
                  <p className="leadership-milestone-card__tag">{t(item.tag)}</p>
                  <h3>{t(item.title)}</h3>
                  <p>{t(item.description)}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="leader-secretary"
        className="content-section leadership-secretary"
        aria-labelledby="general-secretary-title"
      >
        <div className="section-inner">
          <article className="leadership-secretary__card">
            <div className="leadership-secretary__media">
              <div className="leadership-secretary__stage-glow" aria-hidden="true" />
              <span className="leadership-secretary__badge">
                <UserCheck aria-hidden="true" />
                <span>{t(leadershipProfile.generalSecretary.designation)}</span>
              </span>
              <img
                src={encodeURI(leadershipProfile.generalSecretary.portrait)}
                alt={t(leadershipProfile.generalSecretary.name)}
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="leadership-secretary__body">
              <p className="eyebrow content-page__eyebrow">
                <Sparkles className="leaders-section__eyebrow-icon" aria-hidden="true" />
                <span>{t(leadershipProfile.generalSecretary.eyebrow)}</span>
              </p>
              <h2 id="general-secretary-title">{t(leadershipProfile.generalSecretary.name)}</h2>
              <p className="leadership-secretary__subtitle">
                {t(leadershipProfile.generalSecretary.subtitle)}
              </p>
              <p className="leadership-secretary__desc">
                {t(leadershipProfile.generalSecretary.description)}
              </p>

              <ul
                className="leadership-secretary__pillars"
                aria-label={t(leadershipProfile.generalSecretary.designation)}
              >
                {leadershipProfile.generalSecretary.pillars.map((pillar) => (
                  <li key={pillar.en}>{t(pillar)}</li>
                ))}
              </ul>

              <dl className="leadership-secretary__meta">
                {leadershipProfile.generalSecretary.highlights.map((item) => (
                  <div className="leadership-secretary__meta-item" key={item.label.en}>
                    <dt>{t(item.label)}</dt>
                    <dd>{t(item.value)}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </article>
        </div>
      </section>

      <section className="connect-section home-cta" aria-labelledby="leadership-cta-title">
        <div className="section-inner connect-section__inner">
          <div className="connect-section__copy">
            <p className="eyebrow">{t(leadershipProfile.closingEyebrow)}</p>
            <h2 id="leadership-cta-title">{t(leadershipProfile.closingTitle)}</h2>
            <p className="home-cta__body">{t(leadershipProfile.closingBody)}</p>
            <SocialLinks className="home-cta__socials" showHandles />
          </div>
          <div className="home-cta__actions">
            <Button asChild variant="secondary" size="lg" className="cta-btn-primary">
              <Link to="/about-us">
                {t(contentPages["/about-us"].title)} <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="cta-btn-outline">
              <Link to="/mission-vision">
                {t(contentPages["/mission-vision"].title)} <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
