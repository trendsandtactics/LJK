import {
  ArrowRight,
  Clapperboard,
  Code2,
  Compass,
  Network,
  Radio,
  ShieldCheck,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Link, createFileRoute } from "@tanstack/react-router";

import { useLanguage } from "@/components/site-layout";
import { SubpageCta } from "@/components/subpage-shell";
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
  const heroHighlights = [
    { en: "4 Core Pillars", ta: "4 முக்கியத் தூண்கள்" },
    { en: "English & தமிழ்", ta: "தமிழ் & ஆங்கிலம்" },
  ];

  return (
    <main className="content-page about-page" lang={language}>
      {/* HERO */}
      <header className="subpage-hero subpage-hero--split">
        <div className="subpage-hero__tricolor" aria-hidden="true" />
        <div className="subpage-hero__glow subpage-hero__glow--gold" aria-hidden="true" />
        <div className="subpage-hero__glow subpage-hero__glow--crimson" aria-hidden="true" />
        <div className="section-inner subpage-hero__inner">
          <div className="subpage-hero__copy">
            <p className="subpage-hero__eyebrow">{t(page.eyebrow)}</p>
            <h1>{t(page.title)}</h1>
            <p className="subpage-hero__lead">{t(page.lead)}</p>
            <ul className="subpage-hero__highlights">
              {heroHighlights.map((item) => (
                <li key={item.en}>{t(item)}</li>
              ))}
            </ul>
            <div className="subpage-hero__actions">
              <Button asChild size="lg" className="hero-cta-primary">
                <Link to="/activities">
                  {language === "en"
                    ? "Explore Our Activities"
                    : "எங்கள் செயல்பாடுகளைப் பார்வையிடுங்கள்"}
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>

              <Button
                asChild
                size="lg"
                variant="outline"
                className="subpage-hero__btn-outline"
              >
                <Link to="/join-it-wing">
                  {language === "en" ? "Join the IT Wing" : "IT Wing-இல் இணையுங்கள்"}
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>

          <div className="subpage-hero__aside">
            <div className="about-hero-visual">
              <div className="about-hero-visual__glow" aria-hidden="true" />

              <div className="about-hero-visual__orbit orbit-one" aria-hidden="true" />
              <div className="about-hero-visual__orbit orbit-two" aria-hidden="true" />

              <div className="about-hero-visual__map" aria-hidden="true">
                <svg viewBox="0 0 260 330" fill="none">
                  <path
                    d="M119 9 L151 22 L168 43 L183 59 L176 83
                    L192 105 L180 127 L188 148 L168 171
                    L160 195 L149 218 L143 245 L127 278
                    L111 309 L98 291 L91 264 L77 241
                    L83 217 L66 195 L73 170 L57 150
                    L68 129 L53 107 L72 87 L68 66
                    L91 49 L96 27 Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinejoin="round"
                    strokeDasharray="5 5"
                  />
                  <path
                    d="M119 9 L151 22 L168 43 L183 59 L176 83
                    L192 105 L180 127 L188 148 L168 171
                    L160 195 L149 218 L143 245 L127 278
                    L111 309 L98 291 L91 264 L77 241
                    L83 217 L66 195 L73 170 L57 150
                    L68 129 L53 107 L72 87 L68 66
                    L91 49 L96 27 Z"
                    fill="currentColor"
                    fillOpacity=".08"
                  />
                  <circle cx="119" cy="142" r="5" fill="#FFC400" />
                  <circle cx="119" cy="142" r="14" stroke="#FFC400" opacity=".5" />
                  <path d="M119 142 L173 105" stroke="#FFC400" strokeDasharray="3 4" />
                </svg>
                <span>TAMIL NADU</span>
              </div>

              <div className="about-hero-visual__laptop">
                <div className="about-laptop-screen">
                  <img src="/ljk_logo.webp" alt="LJK logo" />
                  <strong>LJK</strong>
                  <span>IT WING</span>
                  <div className="about-laptop-screen__line" />
                  <small>TECHNOLOGY · COMMUNICATION</small>
                </div>
                <div className="about-laptop-base" />
              </div>

              <div className="about-hero-visual__badge">
                <Radio aria-hidden="true" />
                <span>
                  <strong>Digital Connect</strong>
                  <small>Information &amp; Technology</small>
                </span>
              </div>

              <div className="about-hero-visual__flag" aria-hidden="true">
                <img src="/ljk_logo.webp" alt="" />
              </div>

              <div className="about-hero-visual__particles" aria-hidden="true">
                {Array.from({ length: 12 }).map((_, i) => (
                  <span key={i} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* WHAT WE DO */}
      {whatWeDo && (
        <section className="subpage-band about-overview" aria-labelledby="about-what-we-do">
          <div className="about-overview__decoration" aria-hidden="true" />

          <div className="section-inner about-overview__grid">
            <div className="about-overview__copy">
              <p className="eyebrow content-page__eyebrow">
                <Compass aria-hidden="true" />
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
                    <span className="about-matrix-card__line" aria-hidden="true" />
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* KEY ACTIVITIES */}
      {keyActivities?.items && (
        <section
          className="activities-section about-activities"
          aria-labelledby="about-activities-title"
        >
          <div className="about-activities__texture" aria-hidden="true" />
          <div className="about-activities__glow" aria-hidden="true" />

          <div className="section-inner">
            <header className="activities-section__heading">
              <div className="activities-section__heading-copy">
                <p className="eyebrow">02 · {t(page.eyebrow)}</p>

                <h2 id="about-activities-title">{t(keyActivities.title)}</h2>

                <p className="activities-section__lead">{t(contentPages["/activities"].lead)}</p>
              </div>

              <Link to="/activities" className="text-action">
                {language === "en" ? "View All Activities" : "அனைத்து செயல்பாடுகளும்"}
                <ArrowRight aria-hidden="true" />
              </Link>
            </header>

            <div className="activity-list">
              {keyActivities.items.map((item, index) => {
                const Icon = activityIcons[index] ?? Radio;

                return (
                  <article
                    className={`activity-item activity-item--${index + 1}`}
                    key={item.title.en}
                  >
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

                    <div className="activity-item__visual" aria-hidden="true">
                      <div className="activity-item__visual-symbol">
                        <Icon />
                      </div>
                      <div className="activity-item__visual-glow" />
                      <span className="activity-item__visual-dot" />
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* DIGITAL FUTURE CTA */}
      <div className="about-cta-background">
        <div className="about-cta-background__glow" aria-hidden="true" />
        <div className="about-cta-background__particles" aria-hidden="true" />

        <SubpageCta
          id="about-cta-title"
          title={{
            en: "Be Part of LJK’s Digital Future.",
            ta: "LJK-இன் டிஜிட்டல் எதிர்காலத்தில் இணையுங்கள்.",
          }}
          body={contentPages["/join-it-wing"].lead}
          primaryAction={{
            to: "/join-it-wing",
            label: {
              en: "Join the IT Wing",
              ta: "IT Wing-இல் இணையுங்கள்",
            },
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
      </div>
    </main>
  );
}
