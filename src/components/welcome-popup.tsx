import { useEffect, useRef, useState } from "react";
import { ArrowRight, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/site-layout";

const MOBILE_POPUP_IMAGE = encodeURI("/Triumphant Portrait with Tamil Quote.png");
const DESKTOP_POPUP_IMAGE = encodeURI("/Tamil Visionary Leadership Poster.png");

export function WelcomePopup() {
  const { language } = useLanguage();
  const [isOpen, setIsOpen] = useState(true);
  const ctaRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    ctaRef.current?.focus({ preventScroll: true });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  if (!isOpen) {
    return null;
  }

  const title =
    language === "en" ? "Welcome to LJK IT Wing" : "LJK தகவல் தொழில்நுட்ப அணிக்கு வரவேற்கிறோம்";
  const subtitle =
    language === "en"
      ? "Individual growth is the growth of the nation."
      : "தனி மனித வளர்ச்சியே தேசத்தின் வளர்ச்சி..";
  const imageAlt =
    language === "en"
      ? "LJK leadership poster with the quote: Individual growth is the growth of the nation."
      : "தனி மனித வளர்ச்சியே தேசத்தின் வளர்ச்சி என்ற வாசகத்துடன் LJK தலைமைப் போஸ்டர்.";
  const buttonLabel = language === "en" ? "Open App" : "செயலியைத் திறக்கவும்";
  const closeLabel = language === "en" ? "Close popup" : "பாப்-அப்பை மூடவும்";

  return (
    <div
      className="welcome-popup"
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-popup-title"
      aria-describedby="welcome-popup-subtitle"
    >
      <div className="welcome-popup__backdrop" aria-hidden="true" />
      <div className="welcome-popup__card">
        <span className="welcome-popup__accent" aria-hidden="true" />
        <button
          type="button"
          className="welcome-popup__close"
          aria-label={closeLabel}
          onClick={() => setIsOpen(false)}
        >
          <X aria-hidden="true" />
        </button>

        <div className="welcome-popup__media">
          <picture className="welcome-popup__picture">
            <source
              media="(max-width: 767px)"
              srcSet={MOBILE_POPUP_IMAGE}
              width={1199}
              height={1312}
            />
            <img
              className="welcome-popup__image"
              src={DESKTOP_POPUP_IMAGE}
              alt={imageAlt}
              width={1672}
              height={941}
              loading="eager"
              decoding="async"
            />
          </picture>
        </div>

        <div className="welcome-popup__bar">
          <div className="welcome-popup__identity">
            <span className="welcome-popup__logo" aria-hidden="true">
              <img src="/ljk_logo.webp" alt="" loading="eager" decoding="async" />
            </span>
            <div className="welcome-popup__copy">
              <h2 id="welcome-popup-title">{title}</h2>
              <p id="welcome-popup-subtitle">{subtitle}</p>
            </div>
          </div>

          <Button
            ref={ctaRef}
            type="button"
            size="lg"
            className="welcome-popup__cta"
            onClick={() => setIsOpen(false)}
          >
            <span>{buttonLabel}</span>
            <ArrowRight aria-hidden="true" />
          </Button>
        </div>
      </div>
    </div>
  );
}
