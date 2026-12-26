import { useRef, useState, type ChangeEvent, type DragEvent } from "react";
import {
  AlertCircle,
  Building2,
  Camera,
  Check,
  Code2,
  Copy,
  Cpu,
  FileSignature,
  Film,
  ImagePlus,
  MapPin,
  Megaphone,
  Palette,
  PenTool,
  Printer,
  RotateCcw,
  Share2,
  Sparkles,
  Trash2,
  User,
  type LucideIcon,
} from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";

import { useLanguage } from "@/components/site-layout";
import { SocialIcon } from "@/components/social-links";
import { SubpageHero } from "@/components/subpage-shell";
import { Button } from "@/components/ui/button";
import { contentPages, type LocalizedText, type SocialChannelId } from "@/data/website-content";

const page = contentPages["/join-it-wing"];
const MAX_PHOTO_BYTES = 5 * 1024 * 1024;

interface SkillOption {
  value: string;
  en: string;
  ta: string;
  icon: LucideIcon;
}

const skillOptions: SkillOption[] = [
  { value: "Graphic Design", en: "Graphic Design", ta: "கிராஃபிக் டிசைன்", icon: Palette },
  { value: "Video Editing", en: "Video Editing", ta: "வீடியோ எடிட்டிங்", icon: Film },
  { value: "Content Writing", en: "Content Writing", ta: "உள்ளடக்க எழுத்து", icon: PenTool },
  {
    value: "Social Media Management",
    en: "Social Media Management",
    ta: "சமூக வலைதள மேலாண்மை",
    icon: Share2,
  },
  {
    value: "Digital Marketing",
    en: "Digital Marketing",
    ta: "டிஜிட்டல் மார்க்கெட்டிங்",
    icon: Megaphone,
  },
  {
    value: "Photography & Videography",
    en: "Photography & Videography",
    ta: "புகைப்படம் மற்றும் வீடியோ பதிவு",
    icon: Camera,
  },
  { value: "Website Development", en: "Website Development", ta: "இணையதள உருவாக்கம்", icon: Code2 },
  { value: "Technology & AI", en: "Technology & AI", ta: "தொழில்நுட்பம் மற்றும் AI", icon: Cpu },
  { value: "Other", en: "Other", ta: "மற்றவை", icon: Sparkles },
];

const genderOptions = [
  { value: "male", en: "Male", ta: "ஆண்" },
  { value: "female", en: "Female", ta: "பெண்" },
  { value: "other", en: "Other", ta: "மற்றவை" },
  { value: "prefer_not_to_say", en: "Prefer not to say", ta: "குறிப்பிட விரும்பவில்லை" },
];

const tnDistricts = [
  "Ariyalur",
  "Chengalpattu",
  "Chennai",
  "Coimbatore",
  "Cuddalore",
  "Dharmapuri",
  "Dindigul",
  "Erode",
  "Kallakurichi",
  "Kanchipuram",
  "Kanniyakumari",
  "Karur",
  "Krishnagiri",
  "Madurai",
  "Mayiladuthurai",
  "Nagapattinam",
  "Namakkal",
  "Nilgiris",
  "Perambalur",
  "Pudukkottai",
  "Puducherry",
  "Ramanathapuram",
  "Ranipet",
  "Salem",
  "Sivaganga",
  "Tenkasi",
  "Thanjavur",
  "Theni",
  "Thoothukudi",
  "Tiruchirappalli",
  "Tirunelveli",
  "Tirupathur",
  "Tiruppur",
  "Tiruvallur",
  "Tiruvannamalai",
  "Tiruvarur",
  "Vellore",
  "Viluppuram",
  "Virudhunagar",
];

const socialFields: {
  name: string;
  ta: string;
  en: string;
  placeholder: string;
  iconId?: SocialChannelId;
}[] = [
  {
    name: "socialInstagram",
    ta: "இன்ஸ்டாகிராம்",
    en: "Instagram",
    placeholder: "@username / https://instagram.com/...",
    iconId: "instagram",
  },
  {
    name: "socialFacebook",
    ta: "பேஸ்புக்",
    en: "Facebook",
    placeholder: "Profile Link / ID",
    iconId: "facebook",
  },
  {
    name: "socialX",
    ta: "எக்ஸ்",
    en: "X (Twitter)",
    placeholder: "@username / https://x.com/...",
    iconId: "x",
  },
  {
    name: "socialYoutube",
    ta: "யூடியூப்",
    en: "YouTube",
    placeholder: "Channel Link / ID",
    iconId: "youtube",
  },
  {
    name: "socialOther",
    ta: "பிற சமூக வலைதளங்கள்",
    en: "Other Social Media",
    placeholder: "LinkedIn / Telegram / Other Profile Link",
  },
];

export const Route = createFileRoute("/join-it-wing")({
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
  component: JoinItWingPage,
});

function JoinItWingPage() {
  const { language } = useLanguage();
  const t = (text: LocalizedText) => text[language];

  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [otherSkill, setOtherSkill] = useState("");
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [photoName, setPhotoName] = useState("");
  const [photoError, setPhotoError] = useState("");
  const [isDraggingPhoto, setIsDraggingPhoto] = useState(false);

  // Track key values for live progress bar & smart copy shortcuts
  const [fullName, setFullName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [whatsappNumber, setWhatsappNumber] = useState("");
  const [emailAddress, setEmailAddress] = useState("");
  const [partyDistrict, setPartyDistrict] = useState("");
  const [addressDistrict, setAddressDistrict] = useState("");
  const [residentialAddress, setResidentialAddress] = useState("");
  const [pinCode, setPinCode] = useState("");
  const [socialValues, setSocialValues] = useState<Record<string, string>>({});
  const [applicantSignature, setApplicantSignature] = useState("");
  const [declared, setDeclared] = useState(false);

  const formRef = useRef<HTMLFormElement | null>(null);
  const photoInputRef = useRef<HTMLInputElement | null>(null);
  const form = page.form;

  const toggleInterest = (optionValue: string) => {
    setSelectedInterests((prev) =>
      prev.includes(optionValue)
        ? prev.filter((item) => item !== optionValue)
        : [...prev, optionValue],
    );
  };

  const loadPhotoFile = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setPhotoError(
        language === "en"
          ? "Please upload an image file (JPG, PNG, or WebP)."
          : "தயவுசெய்து புகைப்படக் கோப்பை (JPG, PNG, WebP) மட்டும் பதிவேற்றவும்.",
      );
      return;
    }
    if (file.size > MAX_PHOTO_BYTES) {
      setPhotoError(
        language === "en"
          ? "Image size must be 5 MB or less."
          : "புகைப்படத்தின் அளவு 5 MB-க்குள் இருக்க வேண்டும்.",
      );
      return;
    }

    setPhotoError("");
    setPhotoName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setPhotoPreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handlePhotoChange = (event: ChangeEvent<HTMLInputElement>) => {
    loadPhotoFile(event.target.files?.[0]);
  };

  const handlePhotoDrop = (event: DragEvent<HTMLElement>) => {
    event.preventDefault();
    setIsDraggingPhoto(false);
    loadPhotoFile(event.dataTransfer.files?.[0]);
  };

  const clearPhoto = () => {
    setPhotoPreview(null);
    setPhotoName("");
    setPhotoError("");
    if (photoInputRef.current) {
      photoInputRef.current.value = "";
    }
  };

  const handleResetForm = () => {
    formRef.current?.reset();
    clearPhoto();
    setSelectedInterests([]);
    setOtherSkill("");
    setFullName("");
    setMobileNumber("");
    setWhatsappNumber("");
    setEmailAddress("");
    setPartyDistrict("");
    setAddressDistrict("");
    setResidentialAddress("");
    setPinCode("");
    setSocialValues({});
    setApplicantSignature("");
    setDeclared(false);
  };

  const hasSocial = Object.values(socialValues).some((value) => value.trim().length > 0);
  const sectionStatus: Record<string, boolean> = {
    "section-personal": Boolean(fullName.trim() && (mobileNumber.trim() || emailAddress.trim())),
    "section-party": Boolean(partyDistrict.trim()),
    "section-address": Boolean(residentialAddress.trim() && addressDistrict.trim()),
    "section-social": hasSocial,
    "section-skills": selectedInterests.length > 0,
    "section-declaration": Boolean(declared && applicantSignature.trim()),
  };

  return (
    <main className="content-page join-page" lang={language}>
      <SubpageHero
        className="join-print-hide"
        eyebrow={page.eyebrow}
        title={page.title}
        lead={page.lead}
      />

      <section
        id="registration-form"
        className="subpage-band subpage-band--soft join-form-band"
        aria-labelledby="form-title"
      >
        <div className="section-inner">
          <form
            ref={formRef}
            className="site-form site-form--enhanced self-profile-form"
            onSubmit={(e) => e.preventDefault()}
            noValidate
          >
            {/* Official Form Letterhead */}
            <div className="profile-letterhead">
              <div className="profile-letterhead__tricolor" aria-hidden="true" />
              <div className="profile-letterhead__sheen" aria-hidden="true" />
              <div className="profile-letterhead__top">
                <span className="profile-letterhead__logo" aria-hidden="true">
                  <img src="/ljk_logo.webp" alt="" loading="eager" decoding="async" />
                </span>
                <div className="profile-letterhead__titles">
                  <span className="profile-letterhead__kicker">
                    {language === "en" ? "Official Application Sheet" : "அதிகாரப்பூர்வ விண்ணப்பப் படிவம்"}
                  </span>
                  <p className="profile-letterhead__ta">லட்சிய ஜனநாயகக் கட்சி – தமிழ்நாடு IT WING</p>
                  <p className="profile-letterhead__en">
                    LAKSHIYA JANANAYAKA KATCHI – TAMIL NADU IT WING
                  </p>
                  <h2 id="form-title" className="profile-letterhead__form-title">
                    சுய விவரப் படிவம் <span>|</span> SELF PROFILE FORM
                  </h2>
                </div>

                {/* Applicant Photograph Box (click or drag & drop) */}
                <div
                  className={`photo-upload-box${isDraggingPhoto ? " is-dragging" : ""}`}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDraggingPhoto(true);
                  }}
                  onDragLeave={() => setIsDraggingPhoto(false)}
                  onDrop={handlePhotoDrop}
                >
                  <input
                    ref={photoInputRef}
                    id="applicantPhoto"
                    name="applicantPhoto"
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={handlePhotoChange}
                  />
                  {photoPreview ? (
                    <div className="photo-upload-box__preview">
                      <img src={photoPreview} alt="Applicant Photograph" />
                      <div className="photo-upload-box__overlay join-print-hide">
                        <button
                          type="button"
                          onClick={() => photoInputRef.current?.click()}
                          aria-label={
                            language === "en" ? "Change photograph" : "புகைப்படத்தை மாற்றவும்"
                          }
                        >
                          <ImagePlus aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={clearPhoto}
                          aria-label={language === "en" ? "Remove photograph" : "புகைப்படத்தை நீக்கவும்"}
                        >
                          <Trash2 aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <label htmlFor="applicantPhoto" className="photo-upload-box__empty">
                      <span className="photo-upload-box__icon-ring" aria-hidden="true">
                        <ImagePlus />
                      </span>
                      <strong>விண்ணப்பதாரர் புகைப்படம்</strong>
                      <span>Applicant Photograph</span>
                      <small className="join-print-hide">
                        {language === "en" ? "Click or drop photo" : "பதிவேற்ற கிளிக் செய்க"}
                      </small>
                    </label>
                  )}
                  {photoName && (
                    <span className="photo-upload-box__filename join-print-hide">{photoName}</span>
                  )}
                  {photoError && (
                    <span className="photo-upload-box__error join-print-hide" role="alert">
                      {photoError}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* 1. PERSONAL DETAILS */}
            <fieldset id="section-personal" className="form-stage form-stage--card">
              <legend className="form-stage__head">
                <span className="form-stage__num">
                  {sectionStatus["section-personal"] ? <Check aria-hidden="true" /> : "01"}
                </span>
                <span className="form-stage__titles">
                  <User className="form-stage__icon" aria-hidden="true" />
                  <strong>தனிப்பட்ட விவரங்கள் | PERSONAL DETAILS</strong>
                </span>
                {sectionStatus["section-personal"] && (
                  <span className="form-stage__done-pill join-print-hide">
                    {language === "en" ? "Done" : "முடிந்தது"}
                  </span>
                )}
              </legend>

              <div className="site-form__grid">
                <ProfileField
                  id="fullName"
                  name="fullName"
                  ta="பெயர்"
                  en="Full Name"
                  type="text"
                  autoComplete="name"
                  value={fullName}
                  onChange={setFullName}
                  placeholder={language === "en" ? "Enter your full name" : "உங்கள் முழுப் பெயர்"}
                />
                <ProfileField
                  id="fatherOrHusbandName"
                  name="fatherOrHusbandName"
                  ta="தந்தை / கணவர் பெயர்"
                  en="Father's / Husband's Name"
                  type="text"
                />
                <label className="site-form__field" htmlFor="gender">
                  <BilingualLabel ta="பாலினம்" en="Gender" />
                  <select id="gender" name="gender" defaultValue="">
                    <option value="">
                      {language === "en" ? "Select Gender" : "பாலினத்தைத் தேர்ந்தெடுக்கவும்"}
                    </option>
                    {genderOptions.map((opt) => (
                      <option value={opt.value} key={opt.value}>
                        {opt.ta} / {opt.en}
                      </option>
                    ))}
                  </select>
                </label>
                <ProfileField
                  id="age"
                  name="age"
                  ta="வயது"
                  en="Age"
                  type="number"
                  min={18}
                  max={100}
                />
                <ProfileField
                  id="dateOfBirth"
                  name="dateOfBirth"
                  ta="பிறந்த தேதி"
                  en="Date of Birth"
                  type="date"
                />
                <ProfileField
                  id="education"
                  name="education"
                  ta="கல்வித்தகுதி"
                  en="Educational Qualification"
                  type="text"
                />
                <ProfileField
                  id="profession"
                  name="profession"
                  ta="தொழில்"
                  en="Occupation / Profession"
                  type="text"
                />
                <ProfileField
                  id="mobileNumber"
                  name="mobileNumber"
                  ta="தொடர்பு எண்"
                  en="Mobile Number"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+91 XXXXX XXXXX"
                  value={mobileNumber}
                  onChange={setMobileNumber}
                />
                <div className="site-form__field">
                  <div className="field-label-row">
                    <label htmlFor="whatsappNumber">
                      <BilingualLabel ta="வாட்ஸ்அப் எண்" en="WhatsApp Number" />
                    </label>
                    {mobileNumber.trim() && (
                      <button
                        type="button"
                        className="field-copy-chip join-print-hide"
                        onClick={() => setWhatsappNumber(mobileNumber)}
                      >
                        <Copy aria-hidden="true" />
                        <span>{language === "en" ? "Same as Mobile" : "அதே எண்"}</span>
                      </button>
                    )}
                  </div>
                  <input
                    id="whatsappNumber"
                    name="whatsappNumber"
                    type="tel"
                    placeholder="+91 XXXXX XXXXX"
                    value={whatsappNumber}
                    onChange={(e) => setWhatsappNumber(e.target.value)}
                  />
                </div>
                <ProfileField
                  id="emailAddress"
                  name="emailAddress"
                  ta="மின்னஞ்சல்"
                  en="Email Address"
                  type="email"
                  autoComplete="email"
                  placeholder="name@example.com"
                  value={emailAddress}
                  onChange={setEmailAddress}
                />
              </div>
            </fieldset>

            {/* 2. PARTY & ORGANISATIONAL DETAILS */}
            <fieldset id="section-party" className="form-stage form-stage--card">
              <legend className="form-stage__head">
                <span className="form-stage__num">
                  {sectionStatus["section-party"] ? <Check aria-hidden="true" /> : "02"}
                </span>
                <span className="form-stage__titles">
                  <Building2 className="form-stage__icon" aria-hidden="true" />
                  <strong>கட்சி மற்றும் அமைப்பு விவரங்கள் | PARTY &amp; ORGANISATIONAL DETAILS</strong>
                </span>
                {sectionStatus["section-party"] && (
                  <span className="form-stage__done-pill join-print-hide">
                    {language === "en" ? "Done" : "முடிந்தது"}
                  </span>
                )}
              </legend>

              <div className="site-form__grid">
                <ProfileField
                  id="positionApplying"
                  name="positionApplying"
                  ta="கட்சியில் விரும்பும் பொறுப்பு"
                  en="Position Applying For"
                  type="text"
                />
                <ProfileField
                  id="currentPosition"
                  name="currentPosition"
                  ta="தற்போதைய கட்சிப் பொறுப்பு"
                  en="Current Party Position"
                  type="text"
                />
                <ProfileField
                  id="district"
                  name="district"
                  ta="மாவட்டம்"
                  en="District"
                  type="text"
                  list="tn-districts-list"
                  placeholder={language === "en" ? "Select or type district" : "மாவட்டத்தை உள்ளிடவும்"}
                  value={partyDistrict}
                  onChange={setPartyDistrict}
                />
                <ProfileField
                  id="unionTownArea"
                  name="unionTownArea"
                  ta="ஒன்றியம் / நகரம் / பகுதி"
                  en="Union / Town / Area"
                  type="text"
                />
                <ProfileField
                  id="constituency"
                  name="constituency"
                  ta="சட்டமன்றத் தொகுதி"
                  en="Assembly Constituency"
                  type="text"
                />
                <ProfileField
                  id="zoneWard"
                  name="zoneWard"
                  ta="வட்டம் / வார்டு"
                  en="Zone / Ward"
                  type="text"
                />
                <ProfileField
                  id="politicalExperience"
                  name="politicalExperience"
                  ta="கட்சியில் முன் அனுபவம்"
                  en="Previous Political Experience"
                  type="textarea"
                  wide
                  rows={3}
                />
                <ProfileField
                  id="itWingExperience"
                  name="itWingExperience"
                  ta="IT Wing அனுபவம்"
                  en="IT Wing Experience"
                  type="textarea"
                  wide
                  rows={3}
                />
              </div>
            </fieldset>

            {/* 3. ADDRESS DETAILS */}
            <fieldset id="section-address" className="form-stage form-stage--card">
              <legend className="form-stage__head">
                <span className="form-stage__num">
                  {sectionStatus["section-address"] ? <Check aria-hidden="true" /> : "03"}
                </span>
                <span className="form-stage__titles">
                  <MapPin className="form-stage__icon" aria-hidden="true" />
                  <strong>முகவரி விவரங்கள் | ADDRESS DETAILS</strong>
                </span>
                {sectionStatus["section-address"] && (
                  <span className="form-stage__done-pill join-print-hide">
                    {language === "en" ? "Done" : "முடிந்தது"}
                  </span>
                )}
              </legend>

              <div className="site-form__grid">
                <ProfileField
                  id="residentialAddress"
                  name="residentialAddress"
                  ta="முழு முகவரி"
                  en="Full Residential Address"
                  type="textarea"
                  autoComplete="street-address"
                  wide
                  rows={3}
                  value={residentialAddress}
                  onChange={setResidentialAddress}
                />
                <ProfileField
                  id="addressArea"
                  name="addressArea"
                  ta="பகுதி"
                  en="Area"
                  type="text"
                />
                <ProfileField id="addressCity" name="addressCity" ta="நகரம்" en="City" type="text" />
                <div className="site-form__field">
                  <div className="field-label-row">
                    <label htmlFor="addressDistrict">
                      <BilingualLabel ta="மாவட்டம்" en="District" />
                    </label>
                    {partyDistrict.trim() && (
                      <button
                        type="button"
                        className="field-copy-chip join-print-hide"
                        onClick={() => setAddressDistrict(partyDistrict)}
                      >
                        <Copy aria-hidden="true" />
                        <span>{language === "en" ? "Same as Party" : "அதே மாவட்டம்"}</span>
                      </button>
                    )}
                  </div>
                  <input
                    id="addressDistrict"
                    name="addressDistrict"
                    type="text"
                    list="tn-districts-list"
                    placeholder={
                      language === "en" ? "Select or type district" : "மாவட்டத்தை உள்ளிடவும்"
                    }
                    value={addressDistrict}
                    onChange={(e) => setAddressDistrict(e.target.value)}
                  />
                </div>
                <ProfileField
                  id="pinCode"
                  name="pinCode"
                  ta="அஞ்சல் குறியீடு"
                  en="PIN Code"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  placeholder="600001"
                  value={pinCode}
                  onChange={(val) => setPinCode(val.replace(/\D/g, "").slice(0, 6))}
                />
              </div>
            </fieldset>

            {/* 4. SOCIAL MEDIA DETAILS */}
            <fieldset id="section-social" className="form-stage form-stage--card">
              <legend className="form-stage__head">
                <span className="form-stage__num">
                  {sectionStatus["section-social"] ? <Check aria-hidden="true" /> : "04"}
                </span>
                <span className="form-stage__titles">
                  <Share2 className="form-stage__icon" aria-hidden="true" />
                  <strong>சமூக வலைதள விவரங்கள் | SOCIAL MEDIA DETAILS</strong>
                </span>
                {sectionStatus["section-social"] && (
                  <span className="form-stage__done-pill join-print-hide">
                    {language === "en" ? "Done" : "முடிந்தது"}
                  </span>
                )}
              </legend>

              <div className="social-fields-grid">
                {socialFields.map((item) => (
                  <label
                    className={`site-form__field social-field-row${item.name === "socialOther" ? " site-form__field--wide" : ""}`}
                    htmlFor={item.name}
                    key={item.name}
                  >
                    <span className="social-field-row__label">
                      <span
                        className={`social-field-row__icon${item.iconId ? ` social-field-row__icon--${item.iconId}` : ""}`}
                        aria-hidden="true"
                      >
                        {item.iconId ? <SocialIcon id={item.iconId} /> : <Share2 />}
                      </span>
                      <BilingualLabel ta={item.ta} en={item.en} />
                    </span>
                    <input
                      id={item.name}
                      name={item.name}
                      type="text"
                      placeholder={item.placeholder}
                      value={socialValues[item.name] ?? ""}
                      onChange={(e) =>
                        setSocialValues((prev) => ({ ...prev, [item.name]: e.target.value }))
                      }
                    />
                  </label>
                ))}
              </div>
            </fieldset>

            {/* 5. SKILLS & CONTRIBUTION */}
            <fieldset id="section-skills" className="form-stage form-stage--card">
              <legend className="form-stage__head">
                <span className="form-stage__num">
                  {sectionStatus["section-skills"] ? <Check aria-hidden="true" /> : "05"}
                </span>
                <span className="form-stage__titles">
                  <Sparkles className="form-stage__icon" aria-hidden="true" />
                  <strong>திறன்கள் மற்றும் பங்களிப்பு | SKILLS &amp; CONTRIBUTION</strong>
                </span>
                {sectionStatus["section-skills"] && (
                  <span className="form-stage__done-pill join-print-hide">
                    {language === "en" ? "Done" : "முடிந்தது"}
                  </span>
                )}
              </legend>

              <div className="skills-block">
                <p className="skills-block__heading">
                  <span>உங்களுடைய திறன்கள் / Your Skills</span>
                  {selectedInterests.length > 0 && (
                    <span className="skills-block__count">
                      {selectedInterests.length} {language === "en" ? "selected" : "தேர்வு"}
                    </span>
                  )}
                </p>

                <div className="site-form__choice-grid skills-grid">
                  {skillOptions.map((option) => {
                    const Icon = option.icon;
                    const checked = selectedInterests.includes(option.value);
                    return (
                      <label
                        key={option.value}
                        className={`site-form__choice-chip site-form__choice-chip--icon${checked ? " is-checked" : ""}`}
                      >
                        <input
                          type="checkbox"
                          name="interest"
                          value={option.value}
                          checked={checked}
                          onChange={() => toggleInterest(option.value)}
                        />
                        <Icon className="site-form__choice-icon" aria-hidden="true" />
                        <span className="skill-chip-text">
                          <strong>{option.en}</strong>
                          <small>{option.ta}</small>
                        </span>
                      </label>
                    );
                  })}
                </div>

                {selectedInterests.includes("Other") && (
                  <label className="site-form__field site-form__field--wide" htmlFor="otherSkill">
                    <BilingualLabel ta="மற்றவை (குறிப்பிடவும்)" en="Other (Please specify)" />
                    <input
                      id="otherSkill"
                      name="otherSkill"
                      type="text"
                      value={otherSkill}
                      onChange={(e) => setOtherSkill(e.target.value)}
                      placeholder={
                        language === "en"
                          ? "Specify your additional skill"
                          : "உங்கள் பிற திறன்களைக் குறிப்பிடவும்"
                      }
                    />
                  </label>
                )}

                <ProfileField
                  id="contribution"
                  name="contribution"
                  ta="IT Wing-ல் நீங்கள் வழங்க விரும்பும் பங்களிப்பு"
                  en="Contribution you wish to offer in IT Wing"
                  type="textarea"
                  wide
                  rows={4}
                />
              </div>
            </fieldset>

            {/* 6. DECLARATION */}
            <fieldset
              id="section-declaration"
              className="form-stage form-stage--card declaration-stage"
            >
              <legend className="form-stage__head">
                <span className="form-stage__num">
                  {sectionStatus["section-declaration"] ? <Check aria-hidden="true" /> : "06"}
                </span>
                <span className="form-stage__titles">
                  <FileSignature className="form-stage__icon" aria-hidden="true" />
                  <strong>உறுதிமொழி | DECLARATION</strong>
                </span>
                {sectionStatus["section-declaration"] && (
                  <span className="form-stage__done-pill join-print-hide">
                    {language === "en" ? "Done" : "முடிந்தது"}
                  </span>
                )}
              </legend>

              <div className="declaration-box">
                <p className="declaration-box__ta">
                  மேலே குறிப்பிடப்பட்டுள்ள அனைத்து விவரங்களும் எனக்குத் தெரிந்தவரை உண்மையானவை என
                  உறுதியளிக்கிறேன். கட்சியின் கொள்கைகள் மற்றும் வழிகாட்டுதல்களுக்கு உட்பட்டு IT Wing பணிகளில் முழு
                  ஈடுபாட்டுடன் செயல்பட உறுதியளிக்கிறேன்.
                </p>
                <p className="declaration-box__en">
                  I hereby declare that all the information provided above is true to the best of my
                  knowledge. I agree to work actively in the IT Wing in accordance with the
                  party&apos;s principles and guidelines.
                </p>

                <label className="site-form__consent site-form__consent--box declaration-check">
                  <input
                    type="checkbox"
                    checked={declared}
                    onChange={(e) => setDeclared(e.target.checked)}
                  />
                  <span>
                    {language === "en"
                      ? "I agree to the above declaration and acknowledge that authorised personnel may review my submission."
                      : "மேற்கண்ட உறுதிமொழிக்கு ஒப்புக்கொள்கிறேன்; என் விவரங்களை அங்கீகரிக்கப்பட்ட நபர்கள் பரிசீலிக்கலாம் என்பதை ஏற்றுக்கொள்கிறேன்."}
                  </span>
                </label>
              </div>

              <div className="signature-grid">
                <ProfileField
                  id="declarationDate"
                  name="declarationDate"
                  ta="தேதி"
                  en="Date"
                  type="date"
                />
                <ProfileField
                  id="declarationPlace"
                  name="declarationPlace"
                  ta="இடம்"
                  en="Place"
                  type="text"
                />
                <div className="site-form__field">
                  <label htmlFor="applicantSignature">
                    <BilingualLabel ta="விண்ணப்பதாரர் கையொப்பம்" en="Applicant Signature" />
                  </label>
                  <input
                    id="applicantSignature"
                    name="applicantSignature"
                    type="text"
                    value={applicantSignature}
                    onChange={(e) => setApplicantSignature(e.target.value)}
                    placeholder={
                      language === "en"
                        ? "Type full name or sign after printing"
                        : "பெயரைத் தட்டச்சு செய்க"
                    }
                  />
                  {applicantSignature.trim() && (
                    <span className="signature-preview" aria-label="Signature preview">
                      {applicantSignature}
                    </span>
                  )}
                </div>
              </div>
            </fieldset>

            {/* Submit & Notice */}
            <div className="form-footer-bar join-print-hide">
              <div className="site-form__submit-row">
                <Button type="button" disabled size="lg" className="join-submit-btn">
                  {form
                    ? t(form.submit)
                    : language === "en"
                      ? "Submit Registration"
                      : "பதிவைச் சமர்ப்பிக்கவும்"}
                </Button>
                <Button type="button" variant="outline" size="lg" onClick={() => window.print()}>
                  <Printer aria-hidden="true" />
                  <span>{language === "en" ? "Print / Save as PDF" : "அச்சிட / PDF சேமிக்க"}</span>
                </Button>
                <Button type="button" variant="ghost" size="lg" onClick={handleResetForm}>
                  <RotateCcw aria-hidden="true" />
                  <span>{language === "en" ? "Clear Form" : "படிவத்தை நீக்க"}</span>
                </Button>
                <span className="join-submit-hint">
                  {language === "en"
                    ? "Online submission opens after official LJK approval. Use Print / Save as PDF for offline submission."
                    : "அதிகாரப்பூர்வ ஒப்புதலுக்குப் பிறகு இணையவழிச் சமர்ப்பிப்பு திறக்கப்படும்."}
                </span>
              </div>

              {form?.note && (
                <aside className="content-note site-form__note">
                  <div className="content-note__title">
                    <AlertCircle aria-hidden="true" />
                    <h3>{t(form.note.title)}</h3>
                  </div>
                  <p>{t(form.note.body)}</p>
                </aside>
              )}
            </div>

            <datalist id="tn-districts-list">
              {tnDistricts.map((district) => (
                <option value={district} key={district} />
              ))}
            </datalist>
          </form>
        </div>
      </section>
    </main>
  );
}

function BilingualLabel({ ta, en }: { ta: string; en: string }) {
  return (
    <span className="bilingual-label">
      <span className="bilingual-label__ta">{ta}</span>
      <span className="bilingual-label__en">{en}</span>
    </span>
  );
}

interface ProfileFieldProps {
  id: string;
  name: string;
  ta: string;
  en: string;
  type: "text" | "tel" | "email" | "number" | "date" | "textarea";
  placeholder?: string;
  wide?: boolean;
  rows?: number;
  min?: number;
  max?: number;
  maxLength?: number;
  list?: string;
  autoComplete?: string;
  inputMode?: "numeric" | "text" | "tel" | "email";
  value?: string;
  onChange?: (value: string) => void;
}

function ProfileField({
  id,
  name,
  ta,
  en,
  type,
  placeholder,
  wide = false,
  rows = 3,
  min,
  max,
  maxLength,
  list,
  autoComplete,
  inputMode,
  value,
  onChange,
}: ProfileFieldProps) {
  const controlledProps =
    value !== undefined && onChange !== undefined
      ? {
          value,
          onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
            onChange(e.target.value),
        }
      : {};

  return (
    <label className={`site-form__field${wide ? " site-form__field--wide" : ""}`} htmlFor={id}>
      <BilingualLabel ta={ta} en={en} />
      {type === "textarea" ? (
        <textarea id={id} name={name} rows={rows} placeholder={placeholder} {...controlledProps} />
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          placeholder={placeholder}
          min={min}
          max={max}
          maxLength={maxLength}
          list={list}
          autoComplete={autoComplete}
          inputMode={inputMode}
          {...controlledProps}
        />
      )}
    </label>
  );
}
