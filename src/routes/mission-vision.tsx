import {
  ArrowRight,
  BookOpen,
  Compass,
  Eye,
  Handshake,
  Laptop,
  Network,
  ShieldCheck,
  Target,
  type LucideIcon,
} from "lucide-react";
import { Link, createFileRoute } from "@tanstack/react-router";

import { useLanguage } from "@/components/site-layout";
import { SubpageCta, SubpageHero } from "@/components/subpage-shell";
import { Button } from "@/components/ui/button";
import { contentPages, type LocalizedText } from "@/data/website-content";

const page = contentPages["/mission-vision"];

const commitmentPillars: { icon: LucideIcon; label: LocalizedText }[] = [
  {
    icon: Laptop,
    label: { en: "Responsible Technology", ta: "பொறுப்பான தொழில்நுட்பம்" },
  },
  {
    icon: BookOpen,
    label: { en: "Continuous Learning", ta: "தொடர்ச்சியான கற்றல்" },
  },
  {
    icon: Handshake,
    label: { en: "Teamwork", ta: "குழுப்பணி" },
  },
  {
    icon: ShieldCheck,
    label: { en: "Accurate Communication", ta: "துல்லியமான தகவல் தொடர்பு" },
  },
  {
    icon: Network,
    label: { en: "Effective Coordination", ta: "சிறந்த ஒருங்கிணைப்பு" },
  },
];

const nextSteps = [
  {
    to: "/ideology" as const,
    icon: Compass,
    title: contentPages["/ideology"].title,
    desc: contentPages["/ideology"].lead,
  },
  {
    to: "/activities" as const,
    icon: Laptop,
    title: contentPages["/activities"].title,
    desc: contentPages["/activities"].lead,
  },
  {
    to: "/join-it-wing" as const,
    icon: Handshake,
    title: contentPages["/join-it-wing"].title,
    desc: contentPages["/join-it-wing"].lead,
  },
];

export const Route = createFileRoute("/mission-vision")({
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
  component: MissionVisionPage,
});

function MissionVisionPage() {
  const { language } = useLanguage();
  const t = (text: LocalizedText) => text[language];

  const vision = page.sections[0];
  const commitment = page.sections[1];
  const missionGoals = page.sections[2];

  return (
    <main className="content-page mission-page" lang={language}>
      <SubpageHero
        eyebrow={page.eyebrow}
        title={page.title}
        lead={page.lead}
        actions={
          <>
            <Button asChild size="lg" className="hero-cta-primary">
              <Link to="/activities">
                <span>{t(contentPages["/activities"].title)}</span>
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="subpage-hero__btn-outline">
              <Link to="/join-it-wing">
                <span>{t(contentPages["/join-it-wing"].title)}</span>
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </>
        }
        aside={
          <div className="subpage-hero__panel roadmap-panel">
            <p className="ideology-compass__label">
              {language === "en" ? "Our Strategic Path" : "எங்கள் பயணத்தின் நிலைகள்"}
            </p>
            <ol className="roadmap-panel__list">
              <li>
                <span className="roadmap-panel__step">01</span>
                <div>
                  <strong>{language === "en" ? "Our Mission" : "எங்கள் நோக்கம்"}</strong>
                  <small>
                    {language === "en" ? "Responsible digital support" : "பொறுப்பான டிஜிட்டல் ஆதரவு"}
                  </small>
                </div>
              </li>
              <li>
                <span className="roadmap-panel__step">02</span>
                <div>
                  <strong>{t(vision?.title ?? { en: "Our Vision", ta: "எங்கள் தொலைநோக்கு" })}</strong>
                  <small>
                    {language === "en" ? "Capable & coordinated team" : "திறமையான ஒருங்கிணைந்த அணி"}
                  </small>
                </div>
              </li>
              <li>
                <span className="roadmap-panel__step">03</span>
                <div>
                  <strong>
                    {t(commitment?.title ?? { en: "Our Commitment", ta: "எங்கள் உறுதிப்பாடு" })}
                  </strong>
                  <small>
                    {language === "en" ? "Learning, teamwork & clarity" : "கற்றல், குழுப்பணி, தெளிவு"}
                  </small>
                </div>
              </li>
            </ol>
          </div>
        }
      />

      <section className="subpage-band subpage-band--dotted" aria-labelledby="dual-pillars-title">
        <div className="section-inner">
          <h2 id="dual-pillars-title" className="sr-only">
            {t(page.title)}
          </h2>
          <div className="dual-pillars">
            <article className="pillar-monolith pillar-monolith--blue">
              <div className="pillar-monolith__head">
                <span className="pillar-monolith__icon" aria-hidden="true">
                  <Target />
                </span>
                <span className="pillar-monolith__badge">01 · {t(page.eyebrow)}</span>
              </div>
              <h3>{language === "en" ? "Our Mission" : "எங்கள் நோக்கம்"}</h3>
              <p>{t(page.lead)}</p>
              <div className="pillar-monolith__accent" aria-hidden="true" />
            </article>

            {vision && (
              <article className="pillar-monolith pillar-monolith--light">
                <div className="pillar-monolith__head">
                  <span className="pillar-monolith__icon" aria-hidden="true">
                    <Eye />
                  </span>
                  <span className="pillar-monolith__badge">02 · {t(vision.title)}</span>
                </div>
                <h3>{t(vision.title)}</h3>
                {vision.paragraphs?.map((paragraph, idx) => (
                  <p key={idx}>{t(paragraph)}</p>
                ))}
                <div className="pillar-monolith__accent" aria-hidden="true" />
              </article>
            )}
          </div>

          {missionGoals?.listItems && (
            <article className="mission-goals-card" aria-labelledby="mission-goals-title">
              <div className="mission-goals-card__head">
                <p className="eyebrow content-page__eyebrow">
                  {language === "en" ? "5 Key Goals" : "5 முக்கிய இலக்குகள்"}
                </p>
                <h3 id="mission-goals-title">{t(missionGoals.title)}</h3>
              </div>
              <ol className="mission-goals-list">
                {missionGoals.listItems.map((item, idx) => (
                  <li className="mission-goals-item" key={item.en}>
                    <span className="mission-goals-item__num">{idx + 1}</span>
                    <p>{t(item)}</p>
                  </li>
                ))}
              </ol>
            </article>
          )}
        </div>
      </section>

      {commitment && (
        <section className="subpage-band subpage-band--soft" aria-labelledby="commitment-title">
          <div className="section-inner commitment-split">
            <div className="commitment-split__copy">
              <p className="eyebrow content-page__eyebrow">03 · {t(commitment.title)}</p>
              <h2 id="commitment-title">{t(commitment.title)}</h2>
              {commitment.paragraphs?.map((paragraph, idx) => (
                <p key={idx} className="subpage-prose">
                  {t(paragraph)}
                </p>
              ))}
            </div>

            <div className="commitment-pillars">
              {commitmentPillars.map((item) => {
                const Icon = item.icon;
                return (
                  <div className="commitment-pill-card" key={item.label.en}>
                    <span className="commitment-pill-card__icon" aria-hidden="true">
                      <Icon />
                    </span>
                    <strong>{t(item.label)}</strong>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <section className="activities-section" aria-labelledby="mission-next-title">
        <div className="section-inner">
          <header className="activities-section__heading">
            <div className="activities-section__heading-copy">
              <p className="eyebrow">{language === "en" ? "Explore More" : "மேலும் அறிய"}</p>
              <h2 id="mission-next-title">
                {language === "en"
                  ? "See How We Put Our Vision Into Practice"
                  : "எங்கள் தொலைநோக்கின் செயல் வடிவங்கள்"}
              </h2>
            </div>
          </header>

          <div className="explore-cards-grid">
            {nextSteps.map((step) => {
              const Icon = step.icon;
              return (
                <Link to={step.to} className="explore-card" key={step.to}>
                  <span className="activity-item__icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <h3>{t(step.title)}</h3>
                  <p>{t(step.desc)}</p>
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
        id="mission-cta-title"
        title={{
          en: "Build Together With the IT Wing.",
          ta: "தகவல் தொழில்நுட்ப அணியுடன் இணைந்து செயல்படுவோம்.",
        }}
        body={contentPages["/join-it-wing"].lead}
        primaryAction={{
          to: "/join-it-wing",
          label: contentPages["/join-it-wing"].title,
        }}
        secondaryAction={{
          to: "/about-us",
          label: contentPages["/about-us"].title,
        }}
      />
    </main>
  );
}
