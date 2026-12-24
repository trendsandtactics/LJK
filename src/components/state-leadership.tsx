import { ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";

import { useLanguage } from "@/components/site-layout";
import { leadershipProfile, type LocalizedText } from "@/data/website-content";

interface LeaderCardData {
  id: string;
  designation: LocalizedText;
  name: LocalizedText;
  subtitle: LocalizedText;
  portrait: string;
  paragraphs: LocalizedText[];
  pillars: LocalizedText[];
  highlights: { label: LocalizedText; value: LocalizedText }[];
}

interface StateLeadershipSectionProps {
  id?: string;
  showAction?: boolean;
}

export function StateLeadershipSection({
  id = "leader-secretary",
  showAction = false,
}: StateLeadershipSectionProps) {
  const { language } = useLanguage();
  const t = (text: LocalizedText) => text[language];

  const leaders: LeaderCardData[] = [
    {
      id: "nellai-jeeva",
      designation: leadershipProfile.generalSecretary.designation,
      name: leadershipProfile.generalSecretary.name,
      subtitle: leadershipProfile.generalSecretary.subtitle,
      portrait: leadershipProfile.generalSecretary.portrait,
      paragraphs: leadershipProfile.generalSecretary.paragraphs,
      pillars: leadershipProfile.generalSecretary.pillars,
      highlights: leadershipProfile.generalSecretary.highlights,
    },
    {
      id: "krishna-ljk",
      designation: leadershipProfile.itWingSecretary.designation,
      name: leadershipProfile.itWingSecretary.name,
      subtitle: leadershipProfile.itWingSecretary.subtitle,
      portrait: leadershipProfile.itWingSecretary.portrait,
      paragraphs: leadershipProfile.itWingSecretary.paragraphs,
      pillars: leadershipProfile.itWingSecretary.pillars,
      highlights: leadershipProfile.itWingSecretary.highlights,
    },
  ];

  return (
    <section
      id={id}
      className="state-leadership"
      aria-labelledby={`${id}-title`}
    >
      <div className="section-inner">
        <header className="state-leadership__header">
          <div className="state-leadership__heading">
            <p className="eyebrow state-leadership__eyebrow">
              {language === "en"
                ? "State Leadership · Tamil Nadu"
                : "மாநிலத் தலைமை · தமிழ்நாடு"}
            </p>
            <h2 id={`${id}-title`}>
              {language === "en"
                ? "Tamil Nadu State & IT Wing Leadership"
                : "தமிழ்நாடு மாநில மற்றும் IT Wing தலைமை"}
            </h2>
          </div>
          {showAction && (
            <Link to="/leadership" className="text-action">
              <span>
                {language === "en" ? "View Full Leadership" : "முழுத் தலைமைத்துவம்"}
              </span>
              <ArrowRight aria-hidden="true" />
            </Link>
          )}
        </header>

        <div className="state-leader-grid">
          {leaders.map((leader) => (
            <article className="state-leader-card" key={leader.id}>
              <div className="state-leader-card__media">
                <img
                  src={encodeURI(leader.portrait)}
                  alt={t(leader.name)}
                  loading="lazy"
                  decoding="async"
                />
                <span className="state-leader-card__role">
                  {t(leader.designation)}
                </span>
              </div>

              <div className="state-leader-card__body">
                <h3 className="state-leader-card__name">{t(leader.name)}</h3>
                <p className="state-leader-card__subtitle">{t(leader.subtitle)}</p>

                <div className="state-leader-card__bio">
                  {leader.paragraphs.map((paragraph, idx) => (
                    <p key={idx}>{t(paragraph)}</p>
                  ))}
                </div>

                <dl className="state-leader-card__meta">
                  {leader.highlights.map((item) => (
                    <div key={item.label.en}>
                      <dt>{t(item.label)}</dt>
                      <dd>{t(item.value)}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
