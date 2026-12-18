import { ArrowRight, Award, Quote, Sparkles } from "lucide-react";
import { Link } from "@tanstack/react-router";

import { useLanguage } from "@/components/site-layout";
import type { LeadersSectionData, LocalizedText, SiteRoute } from "@/data/website-content";

function valueFor(text: LocalizedText, language: "en" | "ta") {
  return text[language];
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

  return (
    <section
      className="content-section content-section--muted leaders-section"
      aria-labelledby={headingId}
    >
      <div className="section-inner">
        <header className="leaders-section__header">
          <div className="leaders-section__header-copy">
            <p className="eyebrow content-page__eyebrow">
              <Sparkles className="leaders-section__eyebrow-icon" aria-hidden="true" />
              <span>{valueFor(leaders.eyebrow, language)}</span>
            </p>
            <h2 id={headingId}>{valueFor(leaders.title, language)}</h2>
            <p className="leaders-section__lead">{valueFor(leaders.lead, language)}</p>
          </div>
          {action && (
            <Link to={action.to} className="text-action leaders-section__action">
              <span>{valueFor(action.label, language)}</span>
              <ArrowRight aria-hidden="true" />
            </Link>
          )}
        </header>

        <div className="leaders-grid">
          {leaders.items.map((leader) => (
            <article className="leader-card" key={leader.number}>
              <div className="leader-card__media">
                <div className="leader-card__media-backdrop" aria-hidden="true" />
                <span className="leader-card__number" aria-hidden="true">
                  {leader.number}
                </span>
                <img
                  src={encodeURI(leader.image)}
                  alt={valueFor(leader.name, language)}
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="leader-card__body">
                <p className="leader-card__theme">
                  <Award className="leader-card__theme-icon" aria-hidden="true" />
                  <span>{valueFor(leader.theme, language)}</span>
                </p>
                <h3 className="leader-card__name">{valueFor(leader.name, language)}</h3>
                <p className="leader-card__bio">{valueFor(leader.description, language)}</p>
                <blockquote className="leader-card__quote">
                  <Quote className="leader-card__quote-icon" aria-hidden="true" />
                  <span>{valueFor(leader.quote, language)}</span>
                </blockquote>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
