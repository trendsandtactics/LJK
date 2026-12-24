import { useState, type CSSProperties } from "react";
import { ArrowRight, Grid2X2 } from "lucide-react";
import { Link } from "@tanstack/react-router";

import { useLanguage } from "@/components/site-layout";
import type { LeadersSectionData, LocalizedText, SiteRoute } from "@/data/website-content";

function valueFor(text: LocalizedText, language: "en" | "ta") {
  return text[language];
}

type LeaderFilter = "all" | "courage" | "justice" | "vision";

const filterOptions: { id: LeaderFilter; label: LocalizedText }[] = [
  { id: "all", label: { en: "All Leaders", ta: "அனைவரும்" } },
  {
    id: "courage",
    label: { en: "Courage & Freedom", ta: "வீரம் & சுதந்திரம்" },
  },
  {
    id: "justice",
    label: { en: "Social Justice", ta: "சமூக நீதி" },
  },
  {
    id: "vision",
    label: { en: "Integrity & Youth", ta: "நேர்மை & இளைஞர்" },
  },
];

function matchesFilter(themeEn: string, filter: LeaderFilter): boolean {
  if (filter === "all") return true;

  const key = themeEn.toLowerCase();

  if (filter === "courage") return key.includes("courage") || key.includes("sacrifice");

  if (filter === "justice")
    return key.includes("justice") || key.includes("worker") || key.includes("puducherry");

  if (filter === "vision")
    return key.includes("integrity") || key.includes("youth") || key.includes("dream");

  return true;
}

interface LeadersShowcaseProps {
  leaders: LeadersSectionData;
  action?:
    | {
        label: LocalizedText;
        to: SiteRoute;
      }
    | undefined;
  headingId?: string;
}

export function LeadersShowcase({
  leaders,
  action,
  headingId = "leaders-showcase-title",
}: LeadersShowcaseProps) {
  const { language } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<LeaderFilter>("all");

  const visibleLeaders = leaders.items.filter((leader) =>
    matchesFilter(leader.theme.en, activeFilter),
  );

  return (
    <section className="content-section leaders-section" aria-labelledby={headingId}>
      <div className="section-inner leaders-section__inner">
        {/* Section Heading */}
        <header className="leaders-section__header">
          <div className="leaders-section__header-copy">
            <p className="leaders-section__eyebrow">
              <span className="leaders-section__eyebrow-line" aria-hidden="true" />
              {valueFor(leaders.eyebrow, language)}
            </p>

            <h2 id={headingId}>{valueFor(leaders.title, language)}</h2>

            <p className="leaders-section__lead">{valueFor(leaders.lead, language)}</p>
          </div>

          {action && (
            <Link to={action.to} className="leaders-section__action">
              <span>{valueFor(action.label, language)}</span>
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          )}
        </header>

        {/* Category Filters */}
        <div
          className="leaders-filter-bar"
          role="group"
          aria-label={language === "en" ? "Filter leaders by theme" : "தலைவர்களை வகைப்படுத்துக"}
        >
          {filterOptions.map((option) => {
            const count = leaders.items.filter((leader) =>
              matchesFilter(leader.theme.en, option.id),
            ).length;

            const isActive = activeFilter === option.id;

            return (
              <button
                key={option.id}
                type="button"
                className={`leaders-filter-pill ${isActive ? "is-active" : ""}`}
                aria-pressed={isActive}
                onClick={() => setActiveFilter(option.id)}
              >
                {isActive && <Grid2X2 size={13} aria-hidden="true" />}

                <span>{valueFor(option.label, language)}</span>

                <span className="leaders-filter-pill__count">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Leaders Grid */}
        <div className="leaders-grid">
          {visibleLeaders.map((leader, index) => (
            <article
              className="leader-card"
              key={leader.number}
              style={{ "--card-index": index } as CSSProperties}
            >
              {/* Portrait */}
              <div className="leader-card__media">
                <div className="leader-card__paint leader-card__paint--blue" aria-hidden="true" />

                <div className="leader-card__paint leader-card__paint--red" aria-hidden="true" />

                <span className="leader-card__number">{leader.number}</span>

                <img
                  src={encodeURI(leader.image)}
                  alt={valueFor(leader.name, language)}
                  loading="lazy"
                  decoding="async"
                />
              </div>

              {/* Information */}
              <div className="leader-card__body">
                <p className="leader-card__theme">
                  <span className="leader-card__theme-dot" aria-hidden="true" />
                  {valueFor(leader.theme, language)}
                </p>

                <h3 className="leader-card__name">{valueFor(leader.name, language)}</h3>

                <p className="leader-card__bio">{valueFor(leader.description, language)}</p>
              </div>
            </article>
          ))}
        </div>

        {visibleLeaders.length === 0 && (
          <div className="leaders-empty">
            {language === "en"
              ? "No leaders found in this category."
              : "இந்தப் பிரிவில் தலைவர்கள் இல்லை."}
          </div>
        )}
      </div>
    </section>
  );
}
