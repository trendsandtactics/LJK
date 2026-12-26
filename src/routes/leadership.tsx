import { Droplets, Globe2, HeartHandshake, type LucideIcon } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";

import { useLanguage } from "@/components/site-layout";
import { StateLeadershipSection } from "@/components/state-leadership";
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
      <header className="subpage-hero leadership-hero-banner">
        <div className="subpage-hero__tricolor" aria-hidden="true" />
        <div className="subpage-hero__glow subpage-hero__glow--gold" aria-hidden="true" />
        <div className="subpage-hero__glow subpage-hero__glow--crimson" aria-hidden="true" />
        <div className="section-inner subpage-hero__inner">
          <div className="subpage-hero__copy">
            <h1>{t(page.title)}</h1>
          </div>
        </div>
      </header>

      <StateLeadershipSection id="leader-secretary" />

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
              const Icon = milestoneIcons[index] ?? Globe2;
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
    </main>
  );
}
