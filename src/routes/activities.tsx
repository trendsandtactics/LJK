import {
  ArrowRight,
  CalendarDays,
  Camera,
  CheckCircle2,
  Code2,
  FileText,
  Film,
  Palette,
  Radio,
  type LucideIcon,
} from "lucide-react";
import { Link, createFileRoute } from "@tanstack/react-router";

import { useLanguage } from "@/components/site-layout";
import { SubpageCta, SubpageHero } from "@/components/subpage-shell";
import { Button } from "@/components/ui/button";
import { contentPages, type LocalizedText } from "@/data/website-content";

const page = contentPages["/activities"];
const workIcons: LucideIcon[] = [Palette, Film, Code2, Radio];
const updateMetaItems: { icon: LucideIcon; label: LocalizedText }[] = [
  { icon: CalendarDays, label: { en: "Accurate Dates", ta: "சரியான தேதி" } },
  { icon: FileText, label: { en: "Verified Captions", ta: "தெளிவான விளக்கம்" } },
  { icon: Camera, label: { en: "Photos & Videos", ta: "புகைப்படம் & காணொளி" } },
  { icon: CheckCircle2, label: { en: "Relevant Context", ta: "பின்னணி விவரங்கள்" } },
];

export const Route = createFileRoute("/activities")({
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
  component: ActivitiesPage,
});

function ActivitiesPage() {
  const { language } = useLanguage();
  const t = (text: LocalizedText) => text[language];

  const workAreas = page.sections.slice(0, 4);
  const updatesSection = page.sections[4];

  return (
    <main className="content-page activities-page" lang={language}>
      <SubpageHero
        eyebrow={page.eyebrow}
        title={page.title}
        lead={page.lead}
        actions={
          <>
            <Button asChild size="lg" className="hero-cta-primary">
              <Link to="/digital-connect">
                <span>{t(contentPages["/digital-connect"].title)}</span>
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
          <div className="subpage-hero__panel jump-panel">
            <p className="ideology-compass__label">
              {language === "en" ? "Focus Areas" : "முக்கிய செயல்பாட்டுத் துறைகள்"}
            </p>
            <div className="jump-panel__grid">
              {workAreas.map((area, index) => {
                const Icon = workIcons[index] ?? Code2;
                return (
                  <a
                    href={`#activity-${index + 1}`}
                    className="jump-panel__item"
                    key={area.title.en}
                  >
                    <span className="jump-panel__icon" aria-hidden="true">
                      <Icon />
                    </span>
                    <span className="jump-panel__text">
                      <small>{String(index + 1).padStart(2, "0")}</small>
                      <strong>{t(area.title)}</strong>
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        }
      />

      <section
        className="subpage-band subpage-band--dotted"
        aria-labelledby="activities-grid-title"
      >
        <div className="section-inner">
          <header className="subpage-section-head">
            <div>
              <p className="eyebrow content-page__eyebrow">01 · {t(page.eyebrow)}</p>
              <h2 id="activities-grid-title">
                {language === "en" ? "Core Areas of Work" : "முக்கியப் பணித் துறைகள்"}
              </h2>
            </div>
            <Link to="/about-us" className="text-action">
              <span>{t(contentPages["/about-us"].title)}</span>
              <ArrowRight aria-hidden="true" />
            </Link>
          </header>

          <div className="activities-bento">
            {workAreas.map((area, index) => {
              const Icon = workIcons[index] ?? Code2;
              return (
                <article
                  id={`activity-${index + 1}`}
                  className={`activities-bento__card${index === 0 || index === 3 ? " activities-bento__card--featured" : ""}`}
                  key={area.title.en}
                >
                  <div className="activities-bento__top">
                    <span className="activities-bento__icon" aria-hidden="true">
                      <Icon />
                    </span>
                    <span className="activities-bento__num">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3>{t(area.title)}</h3>
                  {area.paragraphs?.map((paragraph, pIdx) => (
                    <p key={pIdx}>{t(paragraph)}</p>
                  ))}
                  <span className="activities-bento__footer">
                    {language === "en"
                      ? "Authorised IT Wing Initiative"
                      : "அங்கீகரிக்கப்பட்ட IT Wing பணி"}
                  </span>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {updatesSection && (
        <section className="activities-section" aria-labelledby="activity-updates-title">
          <div className="section-inner updates-feature">
            <div className="updates-feature__copy">
              <p className="eyebrow">02 · {t(updatesSection.title)}</p>
              <h2 id="activity-updates-title">{t(updatesSection.title)}</h2>
              {updatesSection.paragraphs?.map((paragraph, pIdx) => (
                <p key={pIdx} className="activities-section__lead">
                  {t(paragraph)}
                </p>
              ))}
              <div className="updates-feature__actions">
                <Button asChild variant="secondary" size="lg" className="cta-btn-primary">
                  <Link to="/digital-connect">
                    <span>
                      {language === "en" ? "Follow Official Updates" : "அதிகாரப்பூர்வச் செய்திகளைப் பெற"}
                    </span>
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </div>

            <div className="updates-feature__grid">
              {updateMetaItems.map((item) => {
                const Icon = item.icon;
                return (
                  <div className="updates-feature__item" key={item.label.en}>
                    <span className="activity-item__icon" aria-hidden="true">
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

      <SubpageCta
        id="activities-cta-title"
        title={{
          en: "Contribute Your Skills to the Team.",
          ta: "உங்கள் திறன்களால் அணியில் பங்களியுங்கள்.",
        }}
        body={contentPages["/join-it-wing"].lead}
        primaryAction={{
          to: "/join-it-wing",
          label: contentPages["/join-it-wing"].title,
        }}
        secondaryAction={{
          to: "/digital-connect",
          label: contentPages["/digital-connect"].title,
        }}
      />
    </main>
  );
}
