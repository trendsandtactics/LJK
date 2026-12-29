import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  AlertCircle,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  Clapperboard,
  Code2,
  Compass,
  ExternalLink,
  Eye,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Network,
  Phone,
  Radio,
  Share2,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Users,
  Video,
  type LucideIcon,
} from "lucide-react";
import { Link } from "@tanstack/react-router";

import { LeadersShowcase } from "@/components/leaders-showcase";
import { Button } from "@/components/ui/button";
import { submitFormViaEmail } from "@/lib/form-submit";
import {
  contentPages,
  type ContentPageData,
  type FormField,
  type LocalizedText,
  type PageKey,
} from "@/data/website-content";
import { useLanguage } from "@/components/site-layout";

function valueFor(text: LocalizedText, language: "en" | "ta") {
  return text[language];
}

function getItemIcon(pageKey: PageKey, titleEn: string): LucideIcon {
  const key = titleEn.toLowerCase();
  if (pageKey === "/leadership") return UserCheck;
  if (key.includes("website")) return Globe;
  if (key.includes("facebook") || key.includes("instagram") || key.includes("x (twitter)"))
    return Share2;
  if (key.includes("youtube") || key.includes("video")) return Video;
  if (key.includes("whatsapp")) return MessageCircle;
  if (key.includes("phone")) return Phone;
  if (key.includes("email")) return Mail;
  if (key.includes("address")) return MapPin;
  if (key.includes("party name")) return Building2;
  if (key.includes("accuracy") || key.includes("responsibility")) return ShieldCheck;
  if (key.includes("transparency")) return Eye;
  if (key.includes("respect")) return Users;
  if (key.includes("communication")) return Radio;
  if (key.includes("media")) return Clapperboard;
  if (key.includes("technology")) return Code2;
  if (key.includes("coordination")) return Network;
  return Compass;
}

export function ContentPage({ pageKey }: { pageKey: PageKey }) {
  const { language } = useLanguage();
  const page = contentPages[pageKey];

  return (
    <main className="content-page" lang={language}>
      <header className="content-page__hero">
        <div className="section-inner content-page__hero-inner">
          <h1>{valueFor(page.title, language)}</h1>
          <p className="content-page__lead">{valueFor(page.lead, language)}</p>
        </div>
      </header>

      {page.sections.map((section, index) => (
        <section
          className={`content-section${index % 2 === 1 ? " content-section--muted" : ""}`}
          key={`${page.route}-${section.title.en}`}
          aria-labelledby={`section-${page.route.slice(1)}-${index}`}
        >
          <div className="section-inner content-section__inner">
            <header className="content-section__heading">
              <span className="content-section__number">{String(index + 1).padStart(2, "0")}</span>
              <h2 id={`section-${page.route.slice(1)}-${index}`}>
                {valueFor(section.title, language)}
              </h2>
            </header>
            <div className="content-section__body">
              {section.paragraphs?.map((paragraph, paragraphIndex) => (
                <p key={`${section.title.en}-p-${paragraphIndex}`}>
                  {valueFor(paragraph, language)}
                </p>
              ))}

              {section.items && (
                <div className="content-item-list">
                  {section.items.map((item) => {
                    const body = valueFor(item.body, language);
                    const isExternalUrl = body.startsWith("https://");
                    const isPlaceholder = body.startsWith("[") && body.endsWith("]");
                    const Icon = getItemIcon(pageKey, item.title.en);

                    return (
                      <article
                        className={`content-item${isPlaceholder ? " content-item--placeholder" : ""}`}
                        key={`${item.title.en}-${item.body.en}`}
                      >
                        <div className="content-item__header">
                          <span className="content-item__icon" aria-hidden="true">
                            <Icon />
                          </span>
                          <h3>{valueFor(item.title, language)}</h3>
                        </div>
                        {isExternalUrl ? (
                          <a
                            href={body}
                            target="_blank"
                            rel="noreferrer"
                            className="content-external-link"
                          >
                            <span>{body}</span>
                            <ExternalLink aria-hidden="true" />
                          </a>
                        ) : (
                          <>
                            <p>{body}</p>
                            {item.href && (
                              <a
                                href={item.href}
                                target="_blank"
                                rel="noreferrer"
                                className="content-external-link content-item__link"
                              >
                                <span>{item.linkLabel ?? item.href}</span>
                                <ExternalLink aria-hidden="true" />
                              </a>
                            )}
                          </>
                        )}
                      </article>
                    );
                  })}
                </div>
              )}

              {section.listItems && (
                <ul className="content-link-list">
                  {section.listItems.map((item) => (
                    <li key={item.en}>
                      <CheckCircle2 aria-hidden="true" />
                      <span>{valueFor(item, language)}</span>
                    </li>
                  ))}
                </ul>
              )}

              {section.actions && (
                <div className="content-actions">
                  {section.actions.map((action, actionIndex) => (
                    <Button
                      key={action.to}
                      asChild
                      size="lg"
                      variant={actionIndex === 0 ? "default" : "outline"}
                    >
                      <Link to={action.to}>
                        {valueFor(action.label, language)} <ArrowRight aria-hidden="true" />
                      </Link>
                    </Button>
                  ))}
                </div>
              )}

              {section.note && (
                <aside className="content-note">
                  <div className="content-note__title">
                    <AlertCircle aria-hidden="true" />
                    <h3>{valueFor(section.note.title, language)}</h3>
                  </div>
                  <p>{valueFor(section.note.body, language)}</p>
                </aside>
              )}
            </div>
          </div>
        </section>
      ))}

      {page.leaders && <LeadersShowcase leaders={page.leaders} />}
      {page.form && <ContentForm form={page.form} />}
      {page.faqs && (
        <section className="content-section content-section--muted" aria-labelledby="faq-title">
          <div className="section-inner content-section__inner">
            <header className="content-section__heading">
              <span className="content-section__number">
                <Sparkles aria-hidden="true" /> FAQ
              </span>
              <h2 id="faq-title">
                {language === "en" ? "Frequently Asked Questions" : "அடிக்கடி கேட்கப்படும் கேள்விகள்"}
              </h2>
            </header>
            <div className="content-section__body faq-list">
              {page.faqs.map((faq) => (
                <details className="faq-item" key={faq.question.en}>
                  <summary>
                    <span>{valueFor(faq.question, language)}</span>
                    <ChevronDown className="faq-item__chevron" aria-hidden="true" />
                  </summary>
                  <p>{valueFor(faq.answer, language)}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}

function ContentForm({ form }: { form: NonNullable<ContentPageData["form"]> }) {
  const { language } = useLanguage();
  const t = (text: LocalizedText) => valueFor(text, language);
  const formRef = useRef<HTMLFormElement | null>(null);
  const [submitState, setSubmitState] = useState<"idle" | "submitting" | "success" | "error">(
    "idle",
  );
  const [submitMessage, setSubmitMessage] = useState("");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    if (url.searchParams.get("submitted") === "true") {
      setSubmitState("success");
      setSubmitMessage(
        language === "en"
          ? "Thank you! Your submission has been received."
          : "நன்றி! உங்கள் விவரம் வெற்றிகரமாக அனுப்பப்பட்டது.",
      );
      url.searchParams.delete("submitted");
      window.history.replaceState({}, "", url.pathname + url.search + url.hash);
    }
  }, [language]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formEl = formRef.current;
    if (!formEl || submitState === "submitting") return;

    setSubmitState("submitting");
    setSubmitMessage("");

    try {
      const result = await submitFormViaEmail(formEl, {
        subject: `New LJK Form Submission – ${form.title.en}`,
        extraFields: { formName: form.title.en },
      });

      if (!result.ok) {
        setSubmitState("error");
        setSubmitMessage(
          result.message ||
            (language === "en"
              ? "Unable to send your form right now. Please try again."
              : "இப்போது படிவத்தை அனுப்ப முடியவில்லை. மீண்டும் முயற்சிக்கவும்."),
        );
        return;
      }

      formEl.reset();
      setSubmitState("success");
      setSubmitMessage(
        language === "en"
          ? "Thank you! Your submission has been received."
          : "நன்றி! உங்கள் விவரம் வெற்றிகரமாக அனுப்பப்பட்டது.",
      );
    } catch {
      setSubmitState("error");
      setSubmitMessage(
        language === "en"
          ? "Network error while sending your form. Please try again."
          : "இணையப் பிழை ஏற்பட்டுள்ளது. மீண்டும் முயற்சிக்கவும்.",
      );
    }
  };

  return (
    <section className="content-form-section" aria-labelledby="form-title">
      <div className="section-inner content-form-section__inner">
        <header className="content-section__heading">
          <span className="content-section__number">FORM</span>
          <h2 id="form-title">{t(form.title)}</h2>
        </header>
        <form ref={formRef} className="site-form" method="POST" onSubmit={handleSubmit}>
          <input type="text" name="_gotcha" className="hidden" tabIndex={-1} autoComplete="off" />
          <div className="site-form__grid">
            {form.fields.map((field) => (
              <FormControl key={field.name} field={field} />
            ))}
          </div>
          {form.consent && (
            <label className="site-form__consent">
              <input type="checkbox" required />
              <span>{t(form.consent)}</span>
            </label>
          )}
          <div className="site-form__submit-row">
            <Button type="submit" disabled={submitState === "submitting"} size="lg">
              {submitState === "submitting"
                ? language === "en"
                  ? "Submitting..."
                  : "அனுப்பப்படுகிறது..."
                : t(form.submit)}
            </Button>
          </div>
          {submitState === "success" && submitMessage && (
            <div
              role="status"
              className="mt-4 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-900"
            >
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
              <span>{submitMessage}</span>
            </div>
          )}
          {submitState === "error" && submitMessage && (
            <div
              role="alert"
              className="mt-4 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-900"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
              <span>{submitMessage}</span>
            </div>
          )}
          {form.note && (
            <aside className="content-note site-form__note">
              <div className="content-note__title">
                <AlertCircle aria-hidden="true" />
                <h3>{t(form.note.title)}</h3>
              </div>
              <p>{t(form.note.body)}</p>
            </aside>
          )}
        </form>
      </div>
    </section>
  );
}

function FormControl({ field }: { field: FormField }) {
  const { language } = useLanguage();
  const label = valueFor(field.label, language);

  if (field.type === "multiselect") {
    return (
      <fieldset className="site-form__field site-form__field--wide site-form__choices">
        <legend>{label}</legend>
        <div className="site-form__choice-grid">
          {field.options?.map((option) => (
            <label key={option.en} className="site-form__choice-chip">
              <input type="checkbox" name={field.name} value={option.en} />
              <span>{valueFor(option, language)}</span>
            </label>
          ))}
        </div>
      </fieldset>
    );
  }

  return (
    <label
      className={`site-form__field${field.type === "textarea" ? " site-form__field--wide" : ""}`}
      htmlFor={field.name}
    >
      <span>{label}</span>
      {field.type === "textarea" ? (
        <textarea id={field.name} name={field.name} rows={4} />
      ) : field.type === "select" ? (
        <select id={field.name} name={field.name} defaultValue="">
          <option value="">{label}</option>
          {field.options?.map((option) => (
            <option value={option.en} key={option.en}>
              {valueFor(option, language)}
            </option>
          ))}
        </select>
      ) : (
        <input id={field.name} name={field.name} type={field.type} />
      )}
    </label>
  );
}
