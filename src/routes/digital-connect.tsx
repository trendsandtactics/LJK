import { useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  Camera,
  Check,
  Copy,
  ExternalLink,
  FileText,
  Globe,
  Megaphone,
  MessageCircle,
  Newspaper,
  Radio,
  Sparkles,
  Video,
  type LucideIcon,
} from "lucide-react";
import { Link, createFileRoute } from "@tanstack/react-router";

import { useLanguage } from "@/components/site-layout";
import { SocialIcon } from "@/components/social-links";
import { SubpageCta, SubpageHero } from "@/components/subpage-shell";
import { Button } from "@/components/ui/button";
import {
  contentPages,
  socialChannels,
  type LocalizedText,
  type SocialChannelId,
} from "@/data/website-content";

const page = contentPages["/digital-connect"];

const updateIcons: LucideIcon[] = [Megaphone, FileText, CalendarDays, Radio, Newspaper];
const mediaIcons: LucideIcon[] = [Camera, Video, FileText, Globe, Sparkles];

const platformAccent: Record<SocialChannelId | "whatsapp", string> = {
  x: "channel-card--x",
  youtube: "channel-card--youtube",
  facebook: "channel-card--facebook",
  instagram: "channel-card--instagram",
  whatsapp: "channel-card--whatsapp",
};

export const Route = createFileRoute("/digital-connect")({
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
  component: DigitalConnectPage,
});

function DigitalConnectPage() {
  const { language } = useLanguage();
  const t = (text: LocalizedText) => text[language];
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard?.writeText(value);
    } catch {
      // Clipboard may be unavailable in restricted contexts; still give brief feedback.
    }
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
    }, 1800);
  };

  const socialSection = page.sections[0];
  const websiteSection = page.sections[1];
  const updatesSection = page.sections[2];
  const mediaSection = page.sections[3];
  const contactSection = page.sections[4];

  const whatsappItem = socialSection?.items?.find((item) =>
    item.title.en.toLowerCase().includes("whatsapp"),
  );
  const officialUrl = websiteSection?.items?.[0]?.body.en ?? "https://ljkparty.com/";

  return (
    <main className="content-page connect-page" lang={language}>
      <SubpageHero
        eyebrow={page.eyebrow}
        title={page.title}
        lead={page.lead}
        actions={
          <>
            <Button asChild size="lg" className="hero-cta-primary">
              <a href={officialUrl} target="_blank" rel="noreferrer">
                <span>{language === "en" ? "Visit ljkparty.com" : "ljkparty.com இணையதளம்"}</span>
                <ExternalLink aria-hidden="true" />
              </a>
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
          <div className="subpage-hero__panel connect-hero-panel">
            <div className="connect-hero-panel__globe">
              <Globe aria-hidden="true" />
              <div>
                <strong>{language === "en" ? "Official Website" : "அதிகாரப்பூர்வ இணையதளம்"}</strong>
                <span>ljkparty.com</span>
              </div>
            </div>
            <p className="connect-hero-panel__label">
              {language === "en" ? "Verified Social Handles" : "அதிகாரப்பூர்வ சமூக ஊடகங்கள்"}
            </p>
            <div className="connect-hero-panel__icons">
              {socialChannels.map((channel) => (
                <a
                  key={channel.id}
                  href={channel.href}
                  target="_blank"
                  rel="noreferrer"
                  className={`connect-hero-icon ${platformAccent[channel.id]}`}
                  aria-label={`${channel.name[language]} (${channel.handle})`}
                >
                  <SocialIcon id={channel.id} />
                </a>
              ))}
            </div>
          </div>
        }
      />

      {socialSection && (
        <section
          className="subpage-band subpage-band--dotted"
          aria-labelledby="social-channels-title"
        >
          <div className="section-inner">
            <header className="subpage-section-head">
              <div>
                <p className="eyebrow content-page__eyebrow">01 · {t(page.title)}</p>
                <h2 id="social-channels-title">{t(socialSection.title)}</h2>
              </div>
            </header>

            <div className="channels-grid">
              {socialChannels.map((channel) => (
                <article className={`channel-card ${platformAccent[channel.id]}`} key={channel.id}>
                  <div className="channel-card__top">
                    <span className="channel-card__icon" aria-hidden="true">
                      <SocialIcon id={channel.id} />
                    </span>
                    <span className="channel-card__badge">
                      {language === "en" ? "Official" : "அதிகாரப்பூர்வம்"}
                    </span>
                  </div>
                  <h3>{t(channel.name)}</h3>
                  <div className="channel-card__handle-row">
                    <p className="channel-card__handle">{channel.handle}</p>
                    <button
                      type="button"
                      className={`channel-copy-btn${copiedId === channel.id ? " is-copied" : ""}`}
                      aria-label={
                        language === "en" ? `Copy ${channel.handle}` : `${channel.handle} நகலெடுக்க`
                      }
                      onClick={() => handleCopy(channel.id, channel.handle)}
                    >
                      {copiedId === channel.id ? (
                        <>
                          <Check aria-hidden="true" />
                          <span>{language === "en" ? "Copied" : "நகலானது"}</span>
                        </>
                      ) : (
                        <>
                          <Copy aria-hidden="true" />
                          <span>{language === "en" ? "Copy" : "நகல்"}</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p className="channel-card__desc">{t(channel.description)}</p>
                  <a
                    href={channel.href}
                    target="_blank"
                    rel="noreferrer"
                    className="channel-card__action"
                  >
                    <span>{language === "en" ? "Follow Channel" : "பின்தொடருங்கள்"}</span>
                    <ExternalLink aria-hidden="true" />
                  </a>
                </article>
              ))}

              {whatsappItem && (
                <article className="channel-card channel-card--whatsapp">
                  <div className="channel-card__top">
                    <span className="channel-card__icon" aria-hidden="true">
                      <MessageCircle />
                    </span>
                    <span className="channel-card__badge">
                      {language === "en" ? "Authorised" : "அங்கீகரிக்கப்பட்டது"}
                    </span>
                  </div>
                  <h3>{t(whatsappItem.title)}</h3>
                  <p className="channel-card__handle">
                    {language === "en" ? "Official Broadcast" : "அதிகாரப்பூர்வத் தளம்"}
                  </p>
                  <p className="channel-card__desc">{t(whatsappItem.body)}</p>
                  <span className="channel-card__status">
                    {language === "en" ? "Verified Updates" : "சரிபார்க்கப்பட்ட செய்திகள்"}
                  </span>
                </article>
              )}
            </div>
          </div>
        </section>
      )}

      {websiteSection && (
        <section className="activities-section" aria-labelledby="official-website-title">
          <div className="section-inner official-site-banner">
            <div className="official-site-banner__copy">
              <p className="eyebrow">02 · {t(websiteSection.title)}</p>
              <h2 id="official-website-title">{t(websiteSection.title)}</h2>
              {websiteSection.paragraphs?.map((p, idx) => (
                <p key={idx} className="activities-section__lead">
                  {t(p)}
                </p>
              ))}
            </div>
            <div className="official-site-banner__action">
              <span className="official-site-banner__url">{officialUrl}</span>
              <Button asChild size="lg" variant="secondary" className="cta-btn-primary">
                <a href={officialUrl} target="_blank" rel="noreferrer">
                  <span>{language === "en" ? "Open Official Website" : "இணையதளத்தைத் திறக்க"}</span>
                  <ExternalLink aria-hidden="true" />
                </a>
              </Button>
            </div>
          </div>
        </section>
      )}

      <section className="subpage-band subpage-band--soft" aria-labelledby="updates-media-title">
        <div className="section-inner">
          <h2 id="updates-media-title" className="sr-only">
            {language === "en" ? "Updates and Media" : "செய்திகள் மற்றும் ஊடகம்"}
          </h2>

          <div className="bento-dual-grid">
            {updatesSection && (
              <article className="hub-card">
                <div className="hub-card__head">
                  <p className="eyebrow content-page__eyebrow">03 · {t(updatesSection.title)}</p>
                  <h3>{t(updatesSection.title)}</h3>
                  {updatesSection.paragraphs?.map((p, idx) => (
                    <p key={idx} className="hub-card__lead">
                      {t(p)}
                    </p>
                  ))}
                </div>
                {updatesSection.listItems && (
                  <ul className="hub-card__list">
                    {updatesSection.listItems.map((item, idx) => {
                      const Icon = updateIcons[idx] ?? Megaphone;
                      return (
                        <li key={item.en}>
                          <span className="hub-card__item-icon" aria-hidden="true">
                            <Icon />
                          </span>
                          <span>{t(item)}</span>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </article>
            )}

            {mediaSection && (
              <article className="hub-card hub-card--accent">
                <div className="hub-card__head">
                  <p className="eyebrow content-page__eyebrow">04 · {t(mediaSection.title)}</p>
                  <h3>{t(mediaSection.title)}</h3>
                  {mediaSection.paragraphs?.map((p, idx) => (
                    <p key={idx} className="hub-card__lead">
                      {t(p)}
                    </p>
                  ))}
                </div>
                {mediaSection.listItems && (
                  <ul className="hub-card__list">
                    {mediaSection.listItems.map((item, idx) => {
                      const Icon = mediaIcons[idx] ?? Camera;
                      return (
                        <li key={item.en}>
                          <span className="hub-card__item-icon" aria-hidden="true">
                            <Icon />
                          </span>
                          <span>{t(item)}</span>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </article>
            )}
          </div>

          {contactSection && (
            <article className="contact-ribbon">
              <div>
                <p className="eyebrow content-page__eyebrow">05 · {t(contactSection.title)}</p>
                <h3>{t(contactSection.title)}</h3>
                {contactSection.paragraphs?.map((p, idx) => (
                  <p key={idx}>{t(p)}</p>
                ))}
              </div>
              <Button asChild size="lg" className="hero-cta-primary">
                <Link to="/join-it-wing">
                  <span>{t(contentPages["/join-it-wing"].title)}</span>
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </article>
          )}
        </div>
      </section>

      <SubpageCta
        id="connect-cta-title"
        title={{
          en: "Explore the Complete LJK IT Wing.",
          ta: "LJK தகவல் தொழில்நுட்ப அணியை முழுமையாக அறியுங்கள்.",
        }}
        body={contentPages["/about-us"].lead}
        primaryAction={{
          to: "/about-us",
          label: contentPages["/about-us"].title,
        }}
        secondaryAction={{
          to: "/leadership",
          label: contentPages["/leadership"].title,
        }}
      />
    </main>
  );
}
