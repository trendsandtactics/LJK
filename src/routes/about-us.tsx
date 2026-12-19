import {
  ArrowRight,
  Clapperboard,
  Code2,
  Compass,
  Network,
  Radio,
  ShieldCheck,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Link, createFileRoute } from "@tanstack/react-router";

import { LeadersShowcase } from "@/components/leaders-showcase";
import { useLanguage } from "@/components/site-layout";
import { SubpageCta, SubpageHero } from "@/components/subpage-shell";
import { Button } from "@/components/ui/button";
import { contentPages, type LocalizedText } from "@/data/website-content";

const page = contentPages["/about-us"];
const activityIcons: LucideIcon[] = [Radio, Clapperboard, Code2, Network];

const rolePillars = [
  {
    icon: Radio,
    en: "Digital Communication",
    ta: "டிஜிட்டல் தகவல் தொடர்பு",
  },
  {
    icon: Clapperboard,
    en: "Content Coordination",
    ta: "உள்ளடக்க ஒருங்கிணைப்பு",
  },
  {
    icon: Code2,
    en: "Technology Support",
    ta: "தொழில்நுட்ப உதவி",
  },
  {
    icon: ShieldCheck,
    en: "Approved Standards",
    ta: "அங்கீகரிக்கப்பட்ட நடைமுறை",
  },
];

export const Route = createFileRoute("/about-us")({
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
  component: AboutUsPage,
});

function AboutUsPage() {
  const { language } = useLanguage();
  const t = (text: LocalizedText) => text[language];

  const whatWeDo = page.sections[0];
  const keyActivities = page.sections[1];
  const closing = page.sections[2];

  return (
    <main className="content-page about-page" lang={language}>
      <SubpageHero
        eyebrow={page.eyebrow}
        title={page.title}
        lead={page.lead}
        highlights={[
          { en: "4 Core Pillars", ta: "4 முக்கியத் தூண்கள்" },
          { en: "9 Guiding Leaders", ta: "9 வழிகாட்டும் தலைவர்கள்" },
          { en: "English & தமிழ்", ta: "தமிழ் & ஆங்கிலம்" },
        ]}
        actions={
          <>
            <Button asChild size="lg" className="hero-cta-primary">
              <Link to="/activities">
                <span>
                  {language === "en" ? "Explore Our Activities" : "எங்கள் செயல்பாடுகளைப் பார்வையிடுங்கள்"}
                </span>
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="subpage-hero__btn-outline">
              <Link to="/join-it-wing">
                <span>{language === "en" ? "Join the IT Wing" : "IT Wing-இல் இணையுங்கள்"}</span>
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </>
        }
        aside={
          <div className="subpage-hero__panel about-hero-panel">
            <div className="about-hero-panel__brand">
              <span className="about-hero-panel__logo" aria-hidden="true">
                <img src="/ljk_logo.webp" alt="" loading="eager" decoding="async" />
              </span>
              <div>
                <strong>{language === "en" ? "LJK IT Wing" : "LJK தகவல் தொழில்நுட்ப அணி"}</strong>
                <span>
                  {language === "en"
                    ? "Digital & Technology Unit"
                    : "டிஜிட்டல் மற்றும் தொழில்நுட்பப் பிரிவு"}
                </span>
              </div>
            </div>

            <div className="about-hero-panel__grid">
              {rolePillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div className="about-hero-panel__chip" key={pillar.en}>
                    <Icon aria-hidden="true" />
                    <span>{pillar[language]}</span>
                  </div>
                );
              })}
            </div>

            <dl className="subpage-hero__stats">
              <div>
                <dd>04</dd>
                <dt>{language === "en" ? "Core Areas" : "முக்கியத் துறைகள்"}</dt>
              </div>
              <div>
                <dd>09</dd>
                <dt>{language === "en" ? "Inspirations" : "முன்னோடிகள்"}</dt>
              </div>
              <div>
                <dd>2</dd>
                <dt>{language === "en" ? "Languages" : "மொழிகள்"}</dt>
              </div>
            </dl>
          </div>
        }
      />

      {whatWeDo && (
        <section className="subpage-band about-overview" aria-labelledby="about-what-we-do">
          <div className="section-inner about-overview__grid">
            <div className="about-overview__copy">
              <p className="eyebrow content-page__eyebrow">
                <Compass className="leaders-section__eyebrow-icon" aria-hidden="true" />
                <span>01 · {t(page.eyebrow)}</span>
              </p>
              <h2 id="about-what-we-do">{t(whatWeDo.title)}</h2>
              {whatWeDo.paragraphs?.map((paragraph, idx) => (
                <p key={idx} className="subpage-prose">
                  {t(paragraph)}
                </p>
              ))}
              <div className="about-overview__tags">
                <span>
                  <Users aria-hidden="true" />
                  {language === "en" ? "People & Skills Driven" : "திறன் சார்ந்த குழு"}
                </span>
                <span>
                  <ShieldCheck aria-hidden="true" />
                  {language === "en" ? "Verified Standards" : "சரிபார்க்கப்பட்ட நடைமுறை"}
                </span>
              </div>
            </div>

            <div className="about-overview__matrix">
              {rolePillars.map((pillar, index) => {
                const Icon = pillar.icon;
                return (
                  <article className="about-matrix-card" key={pillar.en}>
                    <div className="about-matrix-card__top">
                      <span className="about-matrix-card__icon" aria-hidden="true">
                        <Icon />
                      </span>
                      <span className="about-matrix-card__num">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3>{pillar[language]}</h3>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {keyActivities?.items && (
        <section className="activities-section" aria-labelledby="about-activities-title">
          <div className="section-inner">
            <header className="activities-section__heading">
              <div className="activities-section__heading-copy">
                <p className="eyebrow">02 · {t(page.eyebrow)}</p>
                <h2 id="about-activities-title">{t(keyActivities.title)}</h2>
                <p className="activities-section__lead">{t(contentPages["/activities"].lead)}</p>
              </div>
              <Link to="/activities" className="text-action">
                <span>{language === "en" ? "View All Activities" : "அனைத்து செயல்பாடுகளும்"}</span>
                <ArrowRight aria-hidden="true" />
              </Link>
            </header>

            <div className="activity-list">
              {keyActivities.items.map((item, index) => {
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

      {closing && (
        <section className="subpage-band subpage-band--soft" aria-labelledby="about-closing-title">
          <div className="section-inner">
            <div className="spotlight-statement">
              <div className="spotlight-statement__content">
                <p className="eyebrow content-page__eyebrow">
                  <Sparkles className="leaders-section__eyebrow-icon" aria-hidden="true" />
                  <span>03 · {t(closing.title)}</span>
                </p>
                <h2 id="about-closing-title">{t(closing.title)}</h2>
                {closing.paragraphs?.map((paragraph, idx) => (
                  <p key={idx}>{t(paragraph)}</p>
                ))}
              </div>
              {closing.actions && (
                <div className="spotlight-statement__actions">
                  {closing.actions.map((action, actionIndex) => (
                    <Button
                      key={action.to}
                      asChild
                      size="lg"
                      variant={actionIndex === 0 ? "default" : "outline"}
                      className={actionIndex === 0 ? "hero-cta-primary" : "hero-cta-secondary"}
                    >
                      <Link to={action.to}>
                        {t(action.label)} <ArrowRight aria-hidden="true" />
                      </Link>
                    </Button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {page.leaders && <LeadersShowcase leaders={page.leaders} />}

      <SubpageCta
        id="about-cta-title"
        title={{
          en: "Be Part of LJK’s Digital Future.",
          ta: "LJK-இன் டிஜிட்டல் எதிர்காலத்தில் இணையுங்கள்.",
        }}
        body={contentPages["/join-it-wing"].lead}
        primaryAction={{
          to: "/join-it-wing",
          label: { en: "Join the IT Wing", ta: "IT Wing-இல் இணையுங்கள்" },
        }}
        secondaryAction={{
          to: "/digital-connect",
          label: contentPages["/digital-connect"].title,
        }}
        highlights={[
          { en: "Verified Information", ta: "சரிபார்க்கப்பட்ட தகவல்" },
          { en: "Responsible Tech", ta: "பொறுப்பான தொழில்நுட்பம்" },
          { en: "Official Channels", ta: "அதிகாரப்பூர்வத் தளங்கள்" },
        ]}
      />
    </main>
  );
}
