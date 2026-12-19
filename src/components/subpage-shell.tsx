import type { ReactNode } from "react";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { Link } from "@tanstack/react-router";

import { useLanguage } from "@/components/site-layout";
import { SocialLinks } from "@/components/social-links";
import { Button } from "@/components/ui/button";
import { contentPages, type LocalizedText, type SiteRoute } from "@/data/website-content";

interface SubpageHeroProps {
  eyebrow: LocalizedText;
  title: LocalizedText;
  lead: LocalizedText;
  highlights?: LocalizedText[];
  actions?: ReactNode;
  aside?: ReactNode;
  className?: string;
}

export function SubpageHero({
  eyebrow,
  title,
  lead,
  highlights,
  actions,
  aside,
  className,
}: SubpageHeroProps) {
  const { language } = useLanguage();
  const t = (text: LocalizedText) => text[language];

  return (
    <header
      className={`subpage-hero${aside ? " subpage-hero--split" : ""}${className ? ` ${className}` : ""}`}
    >
      <div className="subpage-hero__tricolor" aria-hidden="true" />
      <div className="subpage-hero__glow subpage-hero__glow--gold" aria-hidden="true" />
      <div className="subpage-hero__glow subpage-hero__glow--crimson" aria-hidden="true" />
      <div className="section-inner subpage-hero__inner">
        <div className="subpage-hero__copy">
          <Link to="/" className="subpage-hero__breadcrumb">
            <ArrowLeft aria-hidden="true" />
            <span>{language === "en" ? "Back to Home" : "முகப்பிற்குத் திரும்பு"}</span>
          </Link>

          <p className="subpage-hero__eyebrow">
            <Sparkles className="subpage-hero__eyebrow-icon" aria-hidden="true" />
            <span>{t(eyebrow)}</span>
          </p>

          <h1>{t(title)}</h1>
          <p className="subpage-hero__lead">{t(lead)}</p>

          {highlights && highlights.length > 0 && (
            <ul className="subpage-hero__highlights">
              {highlights.map((item) => (
                <li key={item.en}>{t(item)}</li>
              ))}
            </ul>
          )}

          {actions && <div className="subpage-hero__actions">{actions}</div>}
        </div>

        {aside && <div className="subpage-hero__aside">{aside}</div>}
      </div>
    </header>
  );
}

interface SubpageCtaProps {
  id: string;
  eyebrow?: LocalizedText;
  title: LocalizedText;
  body: LocalizedText;
  primaryAction: { to: SiteRoute; label: LocalizedText };
  secondaryAction?: { to: SiteRoute; label: LocalizedText };
  highlights?: LocalizedText[];
}

export function SubpageCta({
  id,
  eyebrow,
  title,
  body,
  primaryAction,
  secondaryAction,
  highlights,
}: SubpageCtaProps) {
  const { language } = useLanguage();
  const t = (text: LocalizedText) => text[language];

  return (
    <section className="connect-section home-cta subpage-cta" aria-labelledby={id}>
      <div className="section-inner connect-section__inner">
        <div className="connect-section__copy">
          <p className="eyebrow">{t(eyebrow ?? contentPages["/digital-connect"].eyebrow)}</p>
          <h2 id={id}>{t(title)}</h2>
          <p className="home-cta__body">{t(body)}</p>
          {highlights && highlights.length > 0 && (
            <ul className="home-cta__highlights">
              {highlights.map((item) => (
                <li key={item.en}>{t(item)}</li>
              ))}
            </ul>
          )}
          <SocialLinks className="home-cta__socials" showHandles />
        </div>
        <div className="home-cta__actions">
          <Button asChild variant="secondary" size="lg" className="cta-btn-primary">
            <Link to={primaryAction.to}>
              {t(primaryAction.label)} <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
          {secondaryAction && (
            <Button asChild variant="outline" size="lg" className="cta-btn-outline">
              <Link to={secondaryAction.to}>
                {t(secondaryAction.label)} <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
