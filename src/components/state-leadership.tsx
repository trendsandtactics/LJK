import { useState } from "react";
import {
  ArrowRight,
  BriefcaseBusiness,
  CalendarDays,
  ChevronDown,
  ChevronUp,
  MapPin,
} from "lucide-react";
import { Link } from "@tanstack/react-router";

import { useLanguage } from "@/components/site-layout";
import { leadershipProfile, type LocalizedText } from "@/data/website-content";

interface LeaderCardData {
  id: string;
  featured?: boolean;
  designation: LocalizedText;
  name: LocalizedText;
  subtitle: LocalizedText;
  portrait: string;
  summary: LocalizedText;
  paragraphs: LocalizedText[];
  pillars: LocalizedText[];
  highlights: { label: LocalizedText; value: LocalizedText }[];
}

interface StateLeadershipSectionProps {
  id?: string;
  showAction?: boolean;
}

const shortSummaries: Record<string, LocalizedText> = {
  "jose-charles-martin": {
    en: "Founder of LJK (Dec 14, 2025), Kamaraj Nagar MLA, and executive head of the Martin Group & Charles Group (including South Star Rail). Champions grassroots development, youth employment, and STEM philanthropy.",
    ta: "LJK நிறுவனர் (டிச 14, 2025), காமராஜர் நகர் சட்டமன்ற உறுப்பினர் மற்றும் மார்ட்டின் குழுமம் & சார்லஸ் குழும நிர்வாக இயக்குநர். அடிமட்ட வளர்ச்சி, இளைஞர் வேலைவாய்ப்பு மற்றும் கல்வி சேவைகளை முன்னெடுக்கிறார்.",
  },
  "nellai-jeeva": {
    en: "State General Secretary leading statewide organization and grassroots mobilization. An engineer from National Engineering College, Tirunelveli, with deep public service experience across southern and central Tamil Nadu.",
    ta: "மாநிலம் முழுவதும் கட்சி அமைப்பு மற்றும் அடிமட்ட மக்கள் திரட்டலை வழிநடத்தும் பொதுச்செயலாளர். திருநெல்வேலி நேஷனல் இன்ஜினியரிங் கல்லூரி பட்டதாரி (B.E.) மற்றும் சமூக சேவை அனுபவம் கொண்டவர்.",
  },
  "krishna-ljk": {
    en: "Based in Chennai, leading LJK's digital infrastructure, grassroots communication networks, and youth outreach to connect citizens with transparent, people-first governance.",
    ta: "சென்னையை மையமாகக் கொண்டு கட்சியின் டிஜிட்டல் கட்டமைப்பு, அடிமட்டத் தகவல் தொடர்பு மற்றும் இளைஞர் தொடர்புப் பணிகளை வழிநடத்தி மக்களை நேரடியாக இணைக்கிறார்.",
  },
};

export function StateLeadershipSection({
  id = "leader-secretary",
  showAction = false,
}: StateLeadershipSectionProps) {
  const { language } = useLanguage();
  const isTamil = language === "ta";
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const t = (text: LocalizedText) => text[language];

  const leaders: LeaderCardData[] = [
    {
      id: "jose-charles-martin",
      featured: true,
      designation: leadershipProfile.managingDirector.designation,
      name: leadershipProfile.managingDirector.name,
      subtitle: leadershipProfile.managingDirector.subtitle,
      portrait: leadershipProfile.managingDirector.portrait,
      summary: shortSummaries["jose-charles-martin"]!,
      paragraphs: leadershipProfile.managingDirector.paragraphs,
      pillars: leadershipProfile.managingDirector.pillars,
      highlights: leadershipProfile.managingDirector.highlights,
    },
    {
      id: "nellai-jeeva",
      designation: leadershipProfile.generalSecretary.designation,
      name: leadershipProfile.generalSecretary.name,
      subtitle: leadershipProfile.generalSecretary.subtitle,
      portrait: leadershipProfile.generalSecretary.portrait,
      summary: shortSummaries["nellai-jeeva"]!,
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
      summary: shortSummaries["krishna-ljk"]!,
      paragraphs: leadershipProfile.itWingSecretary.paragraphs,
      pillars: leadershipProfile.itWingSecretary.pillars,
      highlights: leadershipProfile.itWingSecretary.highlights,
    },
  ];

  const featuredLeader = leaders.find((leader) => leader.featured);
  const otherLeaders = leaders.filter((leader) => !leader.featured);

  const toggleExpanded = (leaderId: string) => {
    setExpandedId((current) => (current === leaderId ? null : leaderId));
  };

  const renderHighlights = (leader: LeaderCardData) => (
    <dl className="state-leader-card__meta">
      {leader.highlights.map((item, index) => {
        const Icon =
          index === 0
            ? BriefcaseBusiness
            : index === 1
              ? CalendarDays
              : MapPin;

        return (
          <div key={item.label.en} className="state-leader-card__meta-item">
            <Icon aria-hidden="true" />
            <div>
              <dt>{t(item.label)}</dt>
              <dd>{t(item.value)}</dd>
            </div>
          </div>
        );
      })}
    </dl>
  );

  const renderMedia = (leader: LeaderCardData) => (
    <div className="state-leader-card__media">
      <span className="state-leader-card__laser-border" aria-hidden="true" />
      <span className="state-leader-card__laser-glow" aria-hidden="true" />
      <div className="state-leader-card__media-inner">
        <img
          src={encodeURI(leader.portrait)}
          alt={t(leader.name)}
          loading="lazy"
          decoding="async"
        />
        <span className="state-leader-card__laser-sweep" aria-hidden="true" />
        <span className="state-leader-card__role">
          {t(leader.designation)}
        </span>
      </div>
    </div>
  );

  const renderBio = (leader: LeaderCardData) => {
    const isExpanded = expandedId === leader.id;

    return (
      <div className="state-leader-card__bio">
        {isExpanded ? (
          leader.paragraphs.map((paragraph, index) => (
            <p key={`${leader.id}-paragraph-${index}`}>{t(paragraph)}</p>
          ))
        ) : (
          <p>{t(leader.summary)}</p>
        )}

        <button
          type="button"
          className="state-leader-card__toggle"
          aria-expanded={isExpanded}
          onClick={() => toggleExpanded(leader.id)}
        >
          <span>
            {isExpanded
              ? isTamil
                ? "சுருக்கமாகக் காண்க"
                : "Show less"
              : isTamil
                ? "மேலும் அறிக"
                : "Read full bio"}
          </span>
          {isExpanded ? (
            <ChevronUp aria-hidden="true" />
          ) : (
            <ChevronDown aria-hidden="true" />
          )}
        </button>
      </div>
    );
  };

  return (
    <section
      id={id}
      className="state-leadership"
      aria-labelledby={`${id}-title`}
    >
      <img
        src={encodeURI("/Tamil Nadu Government Secretariat Backdrop.png")}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="state-leadership__bg"
      />
      <div className="section-inner state-leadership__content">
        {/* Section Header */}
        <header className="state-leadership__header">
          <div className="state-leadership__heading">
            <p className="eyebrow state-leadership__eyebrow">
              {isTamil
                ? "மாநிலத் தலைமை · தமிழ்நாடு"
                : "STATE LEADERSHIP · TAMIL NADU"}
            </p>

            <h2 id={`${id}-title`}>
              {isTamil ? (
                <>
                  தமிழ்நாடு மாநில மற்றும்
                  <span> IT Wing தலைமை</span>
                </>
              ) : (
                <>
                  Tamil Nadu State & IT Wing
                  <span> Leadership</span>
                </>
              )}
            </h2>

            <div className="state-leadership__title-line" />
          </div>

          {showAction && (
            <Link to="/leadership" className="state-leadership__action">
              {isTamil ? "முழுத் தலைமைத்துவம்" : "View Full Leadership"}
              <ArrowRight aria-hidden="true" />
            </Link>
          )}
        </header>

        {/* Featured Leader */}
        {featuredLeader && (
          <article className="state-leader-card state-leader-card--featured">
            {renderMedia(featuredLeader)}

            <div className="state-leader-card__body">
              <div className="state-leader-card__identity">
                <span className="state-leader-card__eyebrow">
                  {isTamil ? "நிறுவனர் மற்றும் தலைவர்" : "FOUNDER & LEADERSHIP"}
                </span>

                <h3 className="state-leader-card__name">
                  {t(featuredLeader.name)}
                </h3>

                <p className="state-leader-card__subtitle">
                  {t(featuredLeader.subtitle)}
                </p>
              </div>

              {renderBio(featuredLeader)}

              {featuredLeader.pillars.length > 0 && (
                <div className="state-leader-card__pillars">
                  {featuredLeader.pillars.map((pillar, index) => (
                    <span key={`${featuredLeader.id}-pillar-${index}`}>
                      {t(pillar)}
                    </span>
                  ))}
                </div>
              )}

              {renderHighlights(featuredLeader)}
            </div>
          </article>
        )}

        {/* Other Leadership Members */}
        <div className="state-leadership__grid">
          {otherLeaders.map((leader) => (
            <article
              className="state-leader-card state-leader-card--secondary"
              key={leader.id}
            >
              {renderMedia(leader)}

              <div className="state-leader-card__body">
                <h3 className="state-leader-card__name">{t(leader.name)}</h3>

                <p className="state-leader-card__subtitle">
                  {t(leader.subtitle)}
                </p>

                <div className="state-leader-card__accent" />

                {renderBio(leader)}

                {leader.pillars.length > 0 && (
                  <div className="state-leader-card__pillars">
                    {leader.pillars.map((pillar, index) => (
                      <span key={`${leader.id}-pillar-${index}`}>
                        {t(pillar)}
                      </span>
                    ))}
                  </div>
                )}

                {renderHighlights(leader)}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default StateLeadershipSection;
