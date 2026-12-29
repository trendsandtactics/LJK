import { createContext, useContext, useEffect, useState, type PropsWithChildren } from "react";
import { ArrowRight, ArrowUp, Globe, Menu, X } from "lucide-react";
import { Link, useRouterState } from "@tanstack/react-router";

import { SocialLinks } from "@/components/social-links";
import { WelcomePopup } from "@/components/welcome-popup";
import { Button } from "@/components/ui/button";
import { navigation, type Language } from "@/data/website-content";

interface LanguageContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used inside SiteLayout.");
  }
  return context;
}

export function SiteLayout({ children }: PropsWithChildren) {
  const [language, setLanguage] = useState<Language>("en");
  const { pathname, hash } = useRouterState({
    select: (state) => ({
      pathname: state.location.pathname,
      hash: state.location.hash,
    }),
  });
  const isHome = pathname === "/";

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    if (hash) {
      const id = hash.replace(/^#/, "");
      const target = document.getElementById(id);
      if (target && typeof target.scrollIntoView === "function") {
        target.scrollIntoView({ behavior: "auto" });
      }
      return;
    }

    if (typeof window !== "undefined") {
      try {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
      } catch {
        // Ignore in test environments (jsdom) without scrollTo implementation.
      }
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }
  }, [pathname, hash]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      <div
        id="top"
        className="site-shell"
        data-language={language}
        data-home={isHome ? "true" : "false"}
      >
        <ScrollProgressBar />
        <SiteHeader />
        {children}
        <SiteFooter />
        <BackToTopButton />
        <WelcomePopup />
      </div>
    </LanguageContext.Provider>
  );
}

function ScrollProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  return (
    <div className="scroll-progress" aria-hidden="true">
      <div className="scroll-progress__bar" style={{ transform: `scaleX(${progress / 100})` }} />
    </div>
  );
}

function BackToTopButton() {
  const { language } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      className={`back-to-top${visible ? " is-visible" : ""}`}
      aria-label={language === "en" ? "Back to top" : "மேலே செல்லுங்கள்"}
      title={language === "en" ? "Back to top" : "மேலே செல்லுங்கள்"}
      onClick={scrollToTop}
      tabIndex={visible ? 0 : -1}
    >
      <ArrowUp aria-hidden="true" />
    </button>
  );
}

const hiddenHeaderRoutes = new Set(["/digital-connect", "/join-it-wing"]);
const headerNavigation = navigation.filter((item) => !hiddenHeaderRoutes.has(item.to));

function BrandLogo({ className }: { className: string }) {
  return (
    <span className={className} aria-hidden="true">
      <img src="/Flag.eafb439314ecee14573d.png" alt="" loading="eager" decoding="async" />
    </span>
  );
}

function LanguageToggle({ className }: { className?: string }) {
  const { language, setLanguage } = useLanguage();

  return (
    <div
      className={className ? `language-toggle ${className}` : "language-toggle"}
      role="group"
      aria-label={language === "en" ? "Language" : "மொழி"}
    >
      <Globe className="language-toggle__icon" aria-hidden="true" />
      <Button
        type="button"
        size="sm"
        variant={language === "en" ? "default" : "ghost"}
        aria-pressed={language === "en"}
        onClick={() => setLanguage("en")}
      >
        English
      </Button>
      <Button
        type="button"
        size="sm"
        variant={language === "ta" ? "default" : "ghost"}
        aria-pressed={language === "ta"}
        onClick={() => setLanguage("ta")}
      >
        தமிழ்
      </Button>
    </div>
  );
}

function SiteHeader() {
  const { language } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const text = (value: { en: string; ta: string }) => value[language];

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link
          to="/"
          className="brand"
          aria-label={language === "en" ? "LJK IT Wing home" : "LJK தகவல் தொழில்நுட்ப அணி முகப்பு"}
          onClick={() => setMenuOpen(false)}
        >
          <BrandLogo className="brand__mark" />
          <span className="brand__text">
            <strong>
              {language === "en" ? "Latchiya Jananayaka Katchi" : "லட்சிய ஜனநாயகக் கட்சி"}
            </strong>
            <small>
              {language === "en" ? "IT Wing · Tamil Nadu" : "தகவல் தொழில்நுட்ப அணி · தமிழ்நாடு"}
            </small>
          </span>
        </Link>

        <nav
          id="main-nav"
          className={`site-nav${menuOpen ? " is-open" : ""}`}
          aria-label={language === "en" ? "Main navigation" : "முதன்மை வழிசெலுத்தல்"}
        >
          {headerNavigation.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              activeProps={{ className: "is-active" }}
              onClick={() => setMenuOpen(false)}
            >
              {text(item.label)}
            </Link>
          ))}
          <div className="site-nav__join">
            <Button asChild size="sm" className="header-join-btn header-join-btn--menu">
              <Link to="/join-it-wing" onClick={() => setMenuOpen(false)}>
                <span>{language === "en" ? "Join IT Wing" : "IT Wing-இல் இணையுங்கள்"}</span>
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
          <div className="site-nav__language">
            <span className="site-nav__language-label">
              {language === "en" ? "Language" : "மொழி"}
            </span>
            <LanguageToggle className="site-nav__language-toggle" />
          </div>
        </nav>

        <div className="site-header__tools">
          <LanguageToggle />
          <Button asChild size="sm" className="header-join-btn header-join-btn--desktop">
            <Link to="/join-it-wing" onClick={() => setMenuOpen(false)}>
              <span>{language === "en" ? "Join IT Wing" : "IT Wing-இல் இணையுங்கள்"}</span>
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="mobile-menu-toggle"
            aria-label={
              menuOpen
                ? language === "en"
                  ? "Close menu"
                  : "மெனுவை மூடவும்"
                : language === "en"
                  ? "Open menu"
                  : "மெனுவைத் திறக்கவும்"
            }
            aria-expanded={menuOpen}
            aria-controls="main-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
      </div>
    </header>
  );
}

function SiteFooter() {
  const { language } = useLanguage();
  const text = (value: { en: string; ta: string }) => value[language];

  return (
    <footer className="site-footer">
      <div className="section-inner site-footer__inner">
        <div className="site-footer__brand">
          <div className="site-footer__identity">
            <BrandLogo className="site-footer__mark" />
            <div>
              <strong>{language === "en" ? "LJK IT Wing" : "LJK தகவல் தொழில்நுட்ப அணி"}</strong>
              <span>
                {language === "en"
                  ? "Latchiya Jananayaka Katchi · Tamil Nadu"
                  : "லட்சிய ஜனநாயகக் கட்சி · தமிழ்நாடு"}
              </span>
            </div>
          </div>
        </div>

        <nav
          className="site-footer__links"
          aria-label={language === "en" ? "Footer navigation" : "அடிக்குறிப்பு வழிசெலுத்தல்"}
        >
          {navigation.map((item) => (
            <Link key={item.to} to={item.to}>
              {text(item.label)}
            </Link>
          ))}
        </nav>

        <div className="site-footer__actions">
          <SocialLinks className="site-footer__socials" />
          <a className="site-footer__top" href="#top">
            <span>{language === "en" ? "Back to top" : "மேலே செல்லுங்கள்"}</span>
            <ArrowUp aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
