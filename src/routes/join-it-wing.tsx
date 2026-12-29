import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
  type FormEvent,
} from "react";
import { toast } from "sonner";
import {
  AlertCircle,
  Building2,
  Camera,
  Check,
  Code2,
  Copy,
  Cpu,
  FileSignature,
  FileText,
  Film,
  IdCard,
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
import { CONTACT_TO_EMAIL, submitFormViaEmail } from "@/lib/form-submit";

const page = contentPages["/join-it-wing"];
const MAX_PHOTO_BYTES = 5 * 1024 * 1024;
const MAX_DOCUMENT_BYTES = 5 * 1024 * 1024;
const ACCEPTED_DOCUMENT_TYPES = ["application/pdf", "image/jpeg", "image/png", "image/webp"];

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
  const [aadhaarNumber, setAadhaarNumber] = useState("");
  const [aadhaarFileName, setAadhaarFileName] = useState("");
  const [aadhaarFileError, setAadhaarFileError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitState, setSubmitState] = useState<"idle" | "submitting" | "success" | "error">(
    "idle",
  );
  const [submitMessage, setSubmitMessage] = useState("");

  const clearFieldError = (fieldKey: string) => {
    setFieldErrors((prev) => {
      if (!(fieldKey in prev)) return prev;
      const next = { ...prev };
      delete next[fieldKey];
      return next;
    });
  };

  useEffect(() => {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    if (url.searchParams.get("submitted") === "true") {
      setSubmitState("success");
      setSubmitMessage(
        language === "en"
          ? "Thank you! Your profile has been submitted successfully."
          : "நன்றி! உங்கள் சுய விவரம் வெற்றிகரமாகச் சமர்ப்பிக்கப்பட்டது.",
      );
      url.searchParams.delete("submitted");
      window.history.replaceState({}, "", url.pathname + url.search + url.hash);
    }
  }, [language]);

  const formRef = useRef<HTMLFormElement | null>(null);
  const photoInputRef = useRef<HTMLInputElement | null>(null);
  const aadhaarInputRef = useRef<HTMLInputElement | null>(null);
  const form = page.form;

  const toggleInterest = (optionValue: string) => {
    setSelectedInterests((prev) => {
      const next = prev.includes(optionValue)
        ? prev.filter((item) => item !== optionValue)
        : [...prev, optionValue];
      if (next.length > 0) {
        clearFieldError("interest");
      }
      if (!next.includes("Other")) {
        clearFieldError("otherSkill");
      }
      return next;
    });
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
    clearFieldError("applicantPhoto");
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

  const validateDocumentFile = (
    file: File | undefined,
    setName: (name: string) => void,
    setError: (err: string) => void,
    inputEl: HTMLInputElement | null,
  ) => {
    if (!file) {
      setName("");
      setError("");
      return;
    }

    const lowerName = file.name.toLowerCase();
    const isPdf = file.type === "application/pdf" || lowerName.endsWith(".pdf");
    const isImage =
      file.type.startsWith("image/") ||
      ACCEPTED_DOCUMENT_TYPES.includes(file.type) ||
      /\.(jpe?g|png|webp)$/i.test(lowerName);

    if (!isPdf && !isImage) {
      setName("");
      setError(
        language === "en"
          ? "Please upload a PDF or image file (JPG, PNG, WebP)."
          : "தயவுசெய்து PDF அல்லது புகைப்படக் கோப்பை (JPG, PNG, WebP) மட்டும் பதிவேற்றவும்.",
      );
      if (inputEl) inputEl.value = "";
      return;
    }

    if (file.size > MAX_DOCUMENT_BYTES) {
      setName("");
      setError(
        language === "en"
          ? "File size must be 5 MB or less."
          : "கோப்பின் அளவு 5 MB-க்குள் இருக்க வேண்டும்.",
      );
      if (inputEl) inputEl.value = "";
      return;
    }

    setError("");
    clearFieldError("aadhaarDocument");
    const sizeKb = Math.max(1, Math.round(file.size / 1024));
    const sizeLabel = sizeKb >= 1024 ? `${(sizeKb / 1024).toFixed(1)} MB` : `${sizeKb} KB`;
    setName(`${file.name} (${sizeLabel})`);
  };

  const clearDocumentInput = (
    inputRef: { current: HTMLInputElement | null },
    setName: (name: string) => void,
    setError: (err: string) => void,
  ) => {
    if (inputRef.current) inputRef.current.value = "";
    setName("");
    setError("");
  };

  const handleResetForm = () => {
    formRef.current?.reset();
    clearPhoto();
    clearDocumentInput(aadhaarInputRef, setAadhaarFileName, setAadhaarFileError);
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
    setAadhaarNumber("");
    setApplicantSignature("");
    setDeclared(false);
    setFieldErrors({});
    setSubmitState("idle");
    setSubmitMessage("");
  };

  const validateAllFields = (
    formEl: HTMLFormElement,
  ): { errors: Record<string, string>; labels: string[]; firstId: string | null } => {
    const formData = new FormData(formEl);
    const getText = (name: string) => {
      const value = formData.get(name);
      return typeof value === "string" ? value.trim() : "";
    };

    const errors: Record<string, string> = {};
    const labels: string[] = [];
    let firstId: string | null = null;
    const isEn = language === "en";

    const addError = (key: string, enLabel: string, taLabel: string, customMsg?: string) => {
      if (!firstId) firstId = key;
      const label = isEn ? enLabel : taLabel;
      labels.push(label);
      errors[key] = customMsg ?? (isEn ? `${enLabel} is required.` : `${taLabel} கட்டாயம் உள்ளிடவும்.`);
    };

    // Applicant Photograph (mandatory image)
    const photoFile = photoInputRef.current?.files?.[0];
    if (photoError) {
      addError("applicantPhoto", "Applicant Photograph", "விண்ணப்பதாரர் புகைப்படம்", photoError);
    } else if (!photoFile && !photoPreview) {
      addError(
        "applicantPhoto",
        "Applicant Photograph",
        "விண்ணப்பதாரர் புகைப்படம்",
        isEn
          ? "Please upload the Applicant Photograph (JPG, PNG, or WebP)."
          : "தயவுசெய்து விண்ணப்பதாரர் புகைப்படத்தைப் பதிவேற்றவும்.",
      );
    }

    // 1. Personal Details
    if (!getText("fullName")) addError("fullName", "Full Name", "பெயர்");
    if (!getText("fatherOrHusbandName"))
      addError("fatherOrHusbandName", "Father's / Husband's Name", "தந்தை / கணவர் பெயர்");
    if (!getText("gender")) addError("gender", "Gender", "பாலினம்");

    const ageValue = getText("age");
    if (!ageValue) {
      addError("age", "Age", "வயது");
    } else {
      const ageNum = Number(ageValue);
      if (!Number.isFinite(ageNum) || ageNum < 18 || ageNum > 100) {
        addError(
          "age",
          "Age",
          "வயது",
          isEn ? "Age must be between 18 and 100." : "வயது 18 முதல் 100-க்குள் இருக்க வேண்டும்.",
        );
      }
    }

    if (!getText("dateOfBirth")) addError("dateOfBirth", "Date of Birth", "பிறந்த தேதி");
    if (!getText("education")) addError("education", "Educational Qualification", "கல்வித்தகுதி");
    if (!getText("profession")) addError("profession", "Occupation / Profession", "தொழில்");

    const mobileVal = getText("mobileNumber");
    const mobileDigits = mobileVal.replace(/\D/g, "");
    if (!mobileVal) {
      addError("mobileNumber", "Mobile Number", "தொடர்பு எண்");
    } else if (mobileDigits.length < 10) {
      addError(
        "mobileNumber",
        "Mobile Number",
        "தொடர்பு எண்",
        isEn
          ? "Enter a valid Mobile Number (at least 10 digits)."
          : "சரியான தொடர்பு எண்ணை உள்ளிடவும் (குறைந்தது 10 இலக்கங்கள்).",
      );
    }

    const whatsappVal = getText("whatsappNumber");
    const whatsappDigits = whatsappVal.replace(/\D/g, "");
    if (!whatsappVal) {
      addError("whatsappNumber", "WhatsApp Number", "வாட்ஸ்அப் எண்");
    } else if (whatsappDigits.length < 10) {
      addError(
        "whatsappNumber",
        "WhatsApp Number",
        "வாட்ஸ்அப் எண்",
        isEn
          ? "Enter a valid WhatsApp Number (at least 10 digits)."
          : "சரியான வாட்ஸ்அப் எண்ணை உள்ளிடவும் (குறைந்தது 10 இலக்கங்கள்).",
      );
    }

    const emailVal = getText("emailAddress");
    if (!emailVal) {
      addError("emailAddress", "Email Address", "மின்னஞ்சல்");
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
      addError(
        "emailAddress",
        "Email Address",
        "மின்னஞ்சல்",
        isEn ? "Enter a valid Email Address." : "சரியான மின்னஞ்சல் முகவரியை உள்ளிடவும்.",
      );
    }

    // 2. Party & Organisational Details
    if (!getText("positionApplying"))
      addError("positionApplying", "Position Applying For", "கட்சியில் விரும்பும் பொறுப்பு");
    if (!getText("currentPosition"))
      addError("currentPosition", "Current Party Position", "தற்போதைய கட்சிப் பொறுப்பு");
    if (!getText("district")) addError("district", "Party District", "மாவட்டம்");
    if (!getText("unionTownArea"))
      addError("unionTownArea", "Union / Town / Area", "ஒன்றியம் / நகரம் / பகுதி");
    if (!getText("constituency"))
      addError("constituency", "Assembly Constituency", "சட்டமன்றத் தொகுதி");
    if (!getText("zoneWard")) addError("zoneWard", "Zone / Ward", "வட்டம் / வார்டு");
    if (!getText("politicalExperience"))
      addError("politicalExperience", "Previous Political Experience", "கட்சியில் முன் அனுபவம்");
    if (!getText("itWingExperience"))
      addError("itWingExperience", "IT Wing Experience", "IT Wing அனுபவம்");

    // 3. Address Details
    if (!getText("residentialAddress"))
      addError("residentialAddress", "Full Residential Address", "முழு முகவரி");
    if (!getText("addressArea")) addError("addressArea", "Area", "பகுதி");
    if (!getText("addressCity")) addError("addressCity", "City", "நகரம்");
    if (!getText("addressDistrict")) addError("addressDistrict", "Address District", "மாவட்டம்");

    const pinVal = getText("pinCode");
    const pinDigits = pinVal.replace(/\D/g, "");
    if (!pinVal) {
      addError("pinCode", "PIN Code", "அஞ்சல் குறியீடு");
    } else if (pinDigits.length !== 6) {
      addError(
        "pinCode",
        "PIN Code",
        "அஞ்சல் குறியீடு",
        isEn ? "PIN Code must be 6 digits." : "அஞ்சல் குறியீடு 6 இலக்கங்களாக இருக்க வேண்டும்.",
      );
    }

    // 4. Social Media Details
    for (const item of socialFields) {
      if (!getText(item.name)) {
        addError(item.name, item.en, item.ta);
      }
    }

    // 5. Skills & Contribution
    if (selectedInterests.length === 0) {
      addError(
        "interest",
        "Your Skills",
        "உங்களுடைய திறன்கள்",
        isEn ? "Please select at least one skill." : "குறைந்தது ஒரு திறனையாவது தேர்ந்தெடுக்கவும்.",
      );
    }
    if (selectedInterests.includes("Other") && !getText("otherSkill")) {
      addError("otherSkill", "Other Skill", "மற்றவை (குறிப்பிடவும்)");
    }
    if (!getText("contribution"))
      addError("contribution", "Contribution", "IT Wing-ல் வழங்க விரும்பும் பங்களிப்பு");

    // 6. Identity Documents (Aadhaar number & mandatory upload)
    const aadhaarVal = getText("aadhaarNumber");
    const aadhaarDigits = aadhaarVal.replace(/\D/g, "");
    if (!aadhaarVal) {
      addError("aadhaarNumber", "Aadhaar Number", "ஆதார் எண்");
    } else if (aadhaarDigits.length !== 12) {
      addError(
        "aadhaarNumber",
        "Aadhaar Number",
        "ஆதார் எண்",
        isEn ? "Aadhaar Number must be 12 digits." : "ஆதார் எண் 12 இலக்கங்களாக இருக்க வேண்டும்.",
      );
    }

    const aadhaarFile = aadhaarInputRef.current?.files?.[0];
    if (aadhaarFileError) {
      addError("aadhaarDocument", "Aadhaar Card Upload", "ஆதார் அட்டை நகல்", aadhaarFileError);
    } else if (!aadhaarFile && !aadhaarFileName) {
      addError(
        "aadhaarDocument",
        "Aadhaar Card Upload",
        "ஆதார் அட்டை நகல்",
        isEn
          ? "Please upload your Aadhaar Card copy (Image or PDF)."
          : "தயவுசெய்து ஆதார் அட்டை நகலைப் (படம் / PDF) பதிவேற்றவும்.",
      );
    }

    // 7. Declaration
    if (!declared) {
      addError(
        "declaration",
        "Declaration Checkbox",
        "உறுதிமொழி ஒப்புதல்",
        isEn
          ? "Please tick the declaration checkbox to submit."
          : "சமர்ப்பிக்க உறுதிமொழிப் பெட்டியைத் தேர்ந்தெடுக்கவும்.",
      );
    }
    if (!getText("declarationDate")) addError("declarationDate", "Date", "தேதி");
    if (!getText("declarationPlace")) addError("declarationPlace", "Place", "இடம்");
    if (!getText("applicantSignature"))
      addError("applicantSignature", "Applicant Signature", "விண்ணப்பதாரர் கையொப்பம்");

    return { errors, labels, firstId };
  };

  const scrollToErrorField = (fieldKey: string | null) => {
    if (!fieldKey || typeof document === "undefined") return;
    const targetId =
      fieldKey === "applicantPhoto"
        ? "applicantPhotoBox"
        : fieldKey === "aadhaarDocument"
          ? "aadhaarDocumentBox"
          : fieldKey === "interest"
            ? "section-skills"
            : fieldKey === "declaration"
              ? "declarationCheck"
              : fieldKey;
    const el = document.getElementById(targetId);
    if (!el) return;
    if (typeof el.scrollIntoView === "function") {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    if (
      el instanceof HTMLInputElement ||
      el instanceof HTMLSelectElement ||
      el instanceof HTMLTextAreaElement
    ) {
      el.focus({ preventScroll: true });
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formEl = formRef.current;
    if (!formEl || submitState === "submitting") return;

    const { errors, labels, firstId } = validateAllFields(formEl);
    setFieldErrors(errors);

    if (labels.length > 0) {
      if (errors["applicantPhoto"]) {
        setPhotoError(errors["applicantPhoto"]);
      }
      if (errors["aadhaarDocument"]) {
        setAadhaarFileError(errors["aadhaarDocument"]);
      }

      const previewList = labels.slice(0, 4).join(", ");
      const remaining = labels.length - 4;
      const summary =
        language === "en"
          ? `Please complete all mandatory fields (${labels.length} missing/invalid): ${previewList}${remaining > 0 ? ` and ${remaining} more` : ""}.`
          : `அனைத்து கட்டாயப் புலங்களையும் நிரப்பவும் (${labels.length} குறைபாடுகள்): ${previewList}${remaining > 0 ? ` மற்றும் ${remaining} மேலும்` : ""}.`;

      setSubmitState("error");
      setSubmitMessage(summary);
      toast.error(
        language === "en"
          ? `${labels.length} mandatory field${labels.length > 1 ? "s" : ""} missing or invalid`
          : `${labels.length} கட்டாயப் புலங்கள் நிரப்பப்படவில்லை`,
        {
          description: `${previewList}${remaining > 0 ? (language === "en" ? ` and ${remaining} more` : ` மற்றும் ${remaining} மேலும்`) : ""}`,
        },
      );
      scrollToErrorField(firstId);
      return;
    }

    setSubmitState("submitting");
    setSubmitMessage("");

    try {
      const result = await submitFormViaEmail(formEl, {
        subject: `New LJK IT Wing Self Profile – ${fullName.trim()}`,
        replyTo: emailAddress.trim(),
        extraFields: {
          formName: "LJK IT Wing Self Profile Form",
          declarationAccepted: declared ? "Yes" : "No",
          skills: selectedInterests.join(", "),
        },
      });

      if (!result.ok) {
        const errorText =
          result.message ||
          (language === "en"
            ? "Unable to send your form right now. Please try again or use Print / Save as PDF."
            : "இப்போது படிவத்தை அனுப்ப முடியவில்லை. மீண்டும் முயற்சிக்கவும் அல்லது PDF ஆகச் சேமிக்கவும்.");
        setSubmitState("error");
        setSubmitMessage(errorText);
        toast.error(language === "en" ? "Submission failed" : "சமர்ப்பிப்பு தோல்வியடைந்தது", {
          description: errorText,
        });
        return;
      }

      handleResetForm();
      const successText =
        language === "en"
          ? "Thank you! Your profile has been submitted successfully."
          : "நன்றி! உங்கள் சுய விவரம் வெற்றிகரமாகச் சமர்ப்பிக்கப்பட்டது.";
      setSubmitState("success");
      setSubmitMessage(successText);
      toast.success(language === "en" ? "Form submitted!" : "படிவம் சமர்ப்பிக்கப்பட்டது!", {
        description: successText,
      });
    } catch {
      const networkError =
        language === "en"
          ? "Network error while sending your form. Please check your connection and try again."
          : "இணையப் பிழை ஏற்பட்டுள்ளது. இணைப்பைச் சரிபார்த்து மீண்டும் முயற்சிக்கவும்.";
      setSubmitState("error");
      setSubmitMessage(networkError);
      toast.error(language === "en" ? "Network error" : "இணையப் பிழை", {
        description: networkError,
      });
    }
  };

  const hasSocial = Object.values(socialValues).some((value) => value.trim().length > 0);
  const sectionStatus: Record<string, boolean> = {
    "section-personal": Boolean(fullName.trim() && (mobileNumber.trim() || emailAddress.trim())),
    "section-party": Boolean(partyDistrict.trim()),
    "section-address": Boolean(residentialAddress.trim() && addressDistrict.trim()),
    "section-social": hasSocial,
    "section-skills": selectedInterests.length > 0,
    "section-identity": Boolean(aadhaarNumber.trim() || aadhaarFileName),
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
            method="POST"
            encType="multipart/form-data"
            onSubmit={handleSubmit}
            onInput={(e) => {
              const target = e.target;
              if (
                (target instanceof HTMLInputElement ||
                  target instanceof HTMLSelectElement ||
                  target instanceof HTMLTextAreaElement) &&
                target.name
              ) {
                clearFieldError(target.name);
              }
            }}
            onChange={(e) => {
              const target = e.target;
              if (
                (target instanceof HTMLInputElement ||
                  target instanceof HTMLSelectElement ||
                  target instanceof HTMLTextAreaElement) &&
                target.name
              ) {
                clearFieldError(target.name);
              }
            }}
            noValidate
          >
            <input type="text" name="_gotcha" className="hidden" tabIndex={-1} autoComplete="off" />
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
                  id="applicantPhotoBox"
                  className={`photo-upload-box${isDraggingPhoto ? " is-dragging" : ""}${fieldErrors["applicantPhoto"] ? " has-error" : ""}`}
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
                    required
                    aria-required="true"
                    aria-invalid={Boolean(fieldErrors["applicantPhoto"])}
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
                      <strong>
                        விண்ணப்பதாரர் புகைப்படம்
                        <span className="required-star" aria-hidden="true">
                          *
                        </span>
                      </strong>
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
                  error={fieldErrors["fullName"]}
                  placeholder={language === "en" ? "Enter your full name" : "உங்கள் முழுப் பெயர்"}
                />
                <ProfileField
                  id="fatherOrHusbandName"
                  name="fatherOrHusbandName"
                  ta="தந்தை / கணவர் பெயர்"
                  en="Father's / Husband's Name"
                  type="text"
                  error={fieldErrors["fatherOrHusbandName"]}
                />
                <label
                  className={`site-form__field${fieldErrors["gender"] ? " has-error" : ""}`}
                  htmlFor="gender"
                >
                  <BilingualLabel ta="பாலினம்" en="Gender" />
                  <select
                    id="gender"
                    name="gender"
                    defaultValue=""
                    required
                    aria-required="true"
                    aria-invalid={Boolean(fieldErrors["gender"])}
                  >
                    <option value="">
                      {language === "en" ? "Select Gender" : "பாலினத்தைத் தேர்ந்தெடுக்கவும்"}
                    </option>
                    {genderOptions.map((opt) => (
                      <option value={opt.value} key={opt.value}>
                        {opt.ta} / {opt.en}
                      </option>
                    ))}
                  </select>
                  {fieldErrors["gender"] && (
                    <span className="field-error-text" role="alert">
                      {fieldErrors["gender"]}
                    </span>
                  )}
                </label>
                <ProfileField
                  id="age"
                  name="age"
                  ta="வயது"
                  en="Age"
                  type="number"
                  min={18}
                  max={100}
                  error={fieldErrors["age"]}
                />
                <ProfileField
                  id="dateOfBirth"
                  name="dateOfBirth"
                  ta="பிறந்த தேதி"
                  en="Date of Birth"
                  type="date"
                  error={fieldErrors["dateOfBirth"]}
                />
                <ProfileField
                  id="education"
                  name="education"
                  ta="கல்வித்தகுதி"
                  en="Educational Qualification"
                  type="text"
                  error={fieldErrors["education"]}
                />
                <ProfileField
                  id="profession"
                  name="profession"
                  ta="தொழில்"
                  en="Occupation / Profession"
                  type="text"
                  error={fieldErrors["profession"]}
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
                  error={fieldErrors["mobileNumber"]}
                />
                <div
                  className={`site-form__field${fieldErrors["whatsappNumber"] ? " has-error" : ""}`}
                >
                  <div className="field-label-row">
                    <label htmlFor="whatsappNumber">
                      <BilingualLabel ta="வாட்ஸ்அப் எண்" en="WhatsApp Number" />
                    </label>
                    {mobileNumber.trim() && (
                      <button
                        type="button"
                        className="field-copy-chip join-print-hide"
                        onClick={() => {
                          setWhatsappNumber(mobileNumber);
                          clearFieldError("whatsappNumber");
                        }}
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
                    required
                    aria-required="true"
                    aria-invalid={Boolean(fieldErrors["whatsappNumber"])}
                    value={whatsappNumber}
                    onChange={(e) => {
                      setWhatsappNumber(e.target.value);
                      clearFieldError("whatsappNumber");
                    }}
                  />
                  {fieldErrors["whatsappNumber"] && (
                    <span className="field-error-text" role="alert">
                      {fieldErrors["whatsappNumber"]}
                    </span>
                  )}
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
                  error={fieldErrors["emailAddress"]}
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
                  error={fieldErrors["positionApplying"]}
                />
                <ProfileField
                  id="currentPosition"
                  name="currentPosition"
                  ta="தற்போதைய கட்சிப் பொறுப்பு"
                  en="Current Party Position"
                  type="text"
                  error={fieldErrors["currentPosition"]}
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
                  error={fieldErrors["district"]}
                />
                <ProfileField
                  id="unionTownArea"
                  name="unionTownArea"
                  ta="ஒன்றியம் / நகரம் / பகுதி"
                  en="Union / Town / Area"
                  type="text"
                  error={fieldErrors["unionTownArea"]}
                />
                <ProfileField
                  id="constituency"
                  name="constituency"
                  ta="சட்டமன்றத் தொகுதி"
                  en="Assembly Constituency"
                  type="text"
                  error={fieldErrors["constituency"]}
                />
                <ProfileField
                  id="zoneWard"
                  name="zoneWard"
                  ta="வட்டம் / வார்டு"
                  en="Zone / Ward"
                  type="text"
                  error={fieldErrors["zoneWard"]}
                />
                <ProfileField
                  id="politicalExperience"
                  name="politicalExperience"
                  ta="கட்சியில் முன் அனுபவம்"
                  en="Previous Political Experience"
                  type="textarea"
                  wide
                  rows={3}
                  error={fieldErrors["politicalExperience"]}
                />
                <ProfileField
                  id="itWingExperience"
                  name="itWingExperience"
                  ta="IT Wing அனுபவம்"
                  en="IT Wing Experience"
                  type="textarea"
                  wide
                  rows={3}
                  error={fieldErrors["itWingExperience"]}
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
                  error={fieldErrors["residentialAddress"]}
                />
                <ProfileField
                  id="addressArea"
                  name="addressArea"
                  ta="பகுதி"
                  en="Area"
                  type="text"
                  error={fieldErrors["addressArea"]}
                />
                <ProfileField
                  id="addressCity"
                  name="addressCity"
                  ta="நகரம்"
                  en="City"
                  type="text"
                  error={fieldErrors["addressCity"]}
                />
                <div
                  className={`site-form__field${fieldErrors["addressDistrict"] ? " has-error" : ""}`}
                >
                  <div className="field-label-row">
                    <label htmlFor="addressDistrict">
                      <BilingualLabel ta="மாவட்டம்" en="District" />
                    </label>
                    {partyDistrict.trim() && (
                      <button
                        type="button"
                        className="field-copy-chip join-print-hide"
                        onClick={() => {
                          setAddressDistrict(partyDistrict);
                          clearFieldError("addressDistrict");
                        }}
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
                    required
                    aria-required="true"
                    aria-invalid={Boolean(fieldErrors["addressDistrict"])}
                    placeholder={
                      language === "en" ? "Select or type district" : "மாவட்டத்தை உள்ளிடவும்"
                    }
                    value={addressDistrict}
                    onChange={(e) => {
                      setAddressDistrict(e.target.value);
                      clearFieldError("addressDistrict");
                    }}
                  />
                  {fieldErrors["addressDistrict"] && (
                    <span className="field-error-text" role="alert">
                      {fieldErrors["addressDistrict"]}
                    </span>
                  )}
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
                  error={fieldErrors["pinCode"]}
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
                    className={`site-form__field social-field-row${item.name === "socialOther" ? " site-form__field--wide" : ""}${fieldErrors[item.name] ? " has-error" : ""}`}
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
                      required
                      aria-required="true"
                      aria-invalid={Boolean(fieldErrors[item.name])}
                      placeholder={item.placeholder}
                      value={socialValues[item.name] ?? ""}
                      onChange={(e) => {
                        setSocialValues((prev) => ({ ...prev, [item.name]: e.target.value }));
                        clearFieldError(item.name);
                      }}
                    />
                    {fieldErrors[item.name] && (
                      <span className="field-error-text" role="alert">
                        {fieldErrors[item.name]}
                      </span>
                    )}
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

              <div className={`skills-block${fieldErrors["interest"] ? " has-error" : ""}`}>
                <p className="skills-block__heading">
                  <span>
                    உங்களுடைய திறன்கள் / Your Skills
                    <span className="required-star" aria-hidden="true">
                      *
                    </span>
                  </span>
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

                {fieldErrors["interest"] && (
                  <span className="field-error-text" role="alert">
                    {fieldErrors["interest"]}
                  </span>
                )}

                {selectedInterests.includes("Other") && (
                  <label
                    className={`site-form__field site-form__field--wide${fieldErrors["otherSkill"] ? " has-error" : ""}`}
                    htmlFor="otherSkill"
                  >
                    <BilingualLabel ta="மற்றவை (குறிப்பிடவும்)" en="Other (Please specify)" />
                    <input
                      id="otherSkill"
                      name="otherSkill"
                      type="text"
                      required
                      aria-required="true"
                      aria-invalid={Boolean(fieldErrors["otherSkill"])}
                      value={otherSkill}
                      onChange={(e) => {
                        setOtherSkill(e.target.value);
                        clearFieldError("otherSkill");
                      }}
                      placeholder={
                        language === "en"
                          ? "Specify your additional skill"
                          : "உங்கள் பிற திறன்களைக் குறிப்பிடவும்"
                      }
                    />
                    {fieldErrors["otherSkill"] && (
                      <span className="field-error-text" role="alert">
                        {fieldErrors["otherSkill"]}
                      </span>
                    )}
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
                  error={fieldErrors["contribution"]}
                />
              </div>
            </fieldset>

            {/* 6. IDENTITY DOCUMENTS */}
            <fieldset id="section-identity" className="form-stage form-stage--card">
              <legend className="form-stage__head">
                <span className="form-stage__num">
                  {sectionStatus["section-identity"] ? <Check aria-hidden="true" /> : "06"}
                </span>
                <span className="form-stage__titles">
                  <IdCard className="form-stage__icon" aria-hidden="true" />
                  <strong>அடையாள ஆவணங்கள் | IDENTITY DOCUMENTS</strong>
                </span>
                {sectionStatus["section-identity"] && (
                  <span className="form-stage__done-pill join-print-hide">
                    {language === "en" ? "Done" : "முடிந்தது"}
                  </span>
                )}
              </legend>

              <div className="site-form__grid">
                <ProfileField
                  id="aadhaarNumber"
                  name="aadhaarNumber"
                  ta="ஆதார் எண்"
                  en="Aadhaar Number"
                  type="text"
                  inputMode="numeric"
                  maxLength={14}
                  placeholder="XXXX XXXX XXXX"
                  value={aadhaarNumber}
                  error={fieldErrors["aadhaarNumber"]}
                  onChange={(val) => {
                    const digits = val.replace(/\D/g, "").slice(0, 12);
                    const formatted = digits.replace(/(\d{4})(?=\d)/g, "$1 ");
                    setAadhaarNumber(formatted);
                    clearFieldError("aadhaarNumber");
                  }}
                />
                <DocumentUploadField
                  id="aadhaarDocument"
                  name="aadhaarDocument"
                  boxId="aadhaarDocumentBox"
                  ta="ஆதார் அட்டை நகல் (படம் / PDF)"
                  en="Aadhaar Card Upload (Image / PDF)"
                  inputRef={aadhaarInputRef}
                  fileName={aadhaarFileName}
                  error={aadhaarFileError || fieldErrors["aadhaarDocument"] || ""}
                  language={language}
                  onChange={(file) =>
                    validateDocumentFile(
                      file,
                      setAadhaarFileName,
                      setAadhaarFileError,
                      aadhaarInputRef.current,
                    )
                  }
                  onClear={() =>
                    clearDocumentInput(aadhaarInputRef, setAadhaarFileName, setAadhaarFileError)
                  }
                />
              </div>

              <p className="mt-3 text-xs text-muted-foreground">
                {language === "en"
                  ? "Accepted formats: JPG, PNG, WebP, or PDF (max 5 MB per file). Uploaded documents are used strictly for authorised verification."
                  : "ஏற்கப்படும் வடிவங்கள்: JPG, PNG, WebP அல்லது PDF (அதிகபட்சம் 5 MB). பதிவேற்றப்படும் ஆவணங்கள் அங்கீகரிக்கப்பட்ட சரிபார்ப்புக்கு மட்டுமே பயன்படுத்தப்படும்."}
              </p>
            </fieldset>

            {/* 7. DECLARATION */}
            <fieldset
              id="section-declaration"
              className="form-stage form-stage--card declaration-stage"
            >
              <legend className="form-stage__head">
                <span className="form-stage__num">
                  {sectionStatus["section-declaration"] ? <Check aria-hidden="true" /> : "07"}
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

                <label
                  id="declarationCheck"
                  className={`site-form__consent site-form__consent--box declaration-check${fieldErrors["declaration"] ? " has-error" : ""}`}
                >
                  <input
                    type="checkbox"
                    required
                    aria-required="true"
                    aria-invalid={Boolean(fieldErrors["declaration"])}
                    checked={declared}
                    onChange={(e) => {
                      setDeclared(e.target.checked);
                      if (e.target.checked) clearFieldError("declaration");
                    }}
                  />
                  <span>
                    {language === "en"
                      ? "I agree to the above declaration and acknowledge that authorised personnel may review my submission."
                      : "மேற்கண்ட உறுதிமொழிக்கு ஒப்புக்கொள்கிறேன்; என் விவரங்களை அங்கீகரிக்கப்பட்ட நபர்கள் பரிசீலிக்கலாம் என்பதை ஏற்றுக்கொள்கிறேன்."}
                    <span className="required-star" aria-hidden="true">
                      *
                    </span>
                  </span>
                </label>
                {fieldErrors["declaration"] && (
                  <span className="field-error-text" role="alert">
                    {fieldErrors["declaration"]}
                  </span>
                )}
              </div>

              <div className="signature-grid">
                <ProfileField
                  id="declarationDate"
                  name="declarationDate"
                  ta="தேதி"
                  en="Date"
                  type="date"
                  error={fieldErrors["declarationDate"]}
                />
                <ProfileField
                  id="declarationPlace"
                  name="declarationPlace"
                  ta="இடம்"
                  en="Place"
                  type="text"
                  error={fieldErrors["declarationPlace"]}
                />
                <div
                  className={`site-form__field${fieldErrors["applicantSignature"] ? " has-error" : ""}`}
                >
                  <label htmlFor="applicantSignature">
                    <BilingualLabel ta="விண்ணப்பதாரர் கையொப்பம்" en="Applicant Signature" />
                  </label>
                  <input
                    id="applicantSignature"
                    name="applicantSignature"
                    type="text"
                    required
                    aria-required="true"
                    aria-invalid={Boolean(fieldErrors["applicantSignature"])}
                    value={applicantSignature}
                    onChange={(e) => {
                      setApplicantSignature(e.target.value);
                      clearFieldError("applicantSignature");
                    }}
                    placeholder={
                      language === "en"
                        ? "Type full name or sign after printing"
                        : "பெயரைத் தட்டச்சு செய்க"
                    }
                  />
                  {fieldErrors["applicantSignature"] && (
                    <span className="field-error-text" role="alert">
                      {fieldErrors["applicantSignature"]}
                    </span>
                  )}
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
                <Button
                  type="submit"
                  disabled={submitState === "submitting"}
                  size="lg"
                  className="join-submit-btn"
                >
                  {submitState === "submitting"
                    ? language === "en"
                      ? "Submitting..."
                      : "அனுப்பப்படுகிறது..."
                    : form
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
                    ? `Submissions are emailed to ${CONTACT_TO_EMAIL}. You can also Print / Save as PDF.`
                    : `படிவ விவரங்கள் ${CONTACT_TO_EMAIL} மின்னஞ்சலுக்கு அனுப்பப்படும்.`}
                </span>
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
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-red-700"
                    aria-hidden="true"
                  />
                  <span>{submitMessage}</span>
                </div>
              )}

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

function BilingualLabel({
  ta,
  en,
  required = true,
}: {
  ta: string;
  en: string;
  required?: boolean;
}) {
  return (
    <span className="bilingual-label">
      <span className="bilingual-label__ta">{ta}</span>
      <span className="bilingual-label__en">
        {en}
        {required && (
          <span className="required-star" aria-hidden="true">
            *
          </span>
        )}
      </span>
    </span>
  );
}

interface DocumentUploadFieldProps {
  id: string;
  name: string;
  boxId?: string;
  ta: string;
  en: string;
  inputRef: { current: HTMLInputElement | null };
  fileName: string;
  error: string;
  language: "en" | "ta";
  onChange: (file: File | undefined) => void;
  onClear: () => void;
}

function DocumentUploadField({
  id,
  name,
  boxId,
  ta,
  en,
  inputRef,
  fileName,
  error,
  language,
  onChange,
  onClear,
}: DocumentUploadFieldProps) {
  return (
    <div className="site-form__field">
      <label htmlFor={id}>
        <BilingualLabel ta={ta} en={en} />
      </label>
      <div
        id={boxId}
        className={`document-upload-box flex flex-wrap items-center gap-2 rounded-lg border border-dashed border-border bg-muted/40 px-3 py-2.5${error ? " has-error" : ""}`}
      >
        <input
          ref={inputRef}
          id={id}
          name={name}
          type="file"
          accept="image/*,.pdf,application/pdf"
          required
          aria-required="true"
          aria-invalid={Boolean(error)}
          className="sr-only"
          onChange={(e) => onChange(e.target.files?.[0])}
        />
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="join-print-hide"
          onClick={() => inputRef.current?.click()}
        >
          <FileText className="h-4 w-4" aria-hidden="true" />
          <span>
            {fileName
              ? language === "en"
                ? "Change File"
                : "மாற்றவும்"
              : language === "en"
                ? "Upload Image / PDF"
                : "படம் / PDF பதிவேற்றவும்"}
          </span>
        </Button>
        {fileName ? (
          <div className="flex min-w-0 flex-1 items-center justify-between gap-2 text-xs font-medium text-foreground">
            <span className="truncate" title={fileName}>
              {fileName}
            </span>
            <button
              type="button"
              className="join-print-hide inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-destructive"
              aria-label={language === "en" ? "Remove file" : "கோப்பை நீக்கவும்"}
              onClick={onClear}
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        ) : (
          <span className="text-xs text-muted-foreground">
            {language === "en" ? "No file selected" : "கோப்பு தேர்ந்தெடுக்கப்படவில்லை"}
          </span>
        )}
      </div>
      {error && (
        <span className="mt-1 block text-xs font-medium text-destructive" role="alert">
          {error}
        </span>
      )}
    </div>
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
  error?: string | undefined;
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
  error,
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
    <label
      className={`site-form__field${wide ? " site-form__field--wide" : ""}${error ? " has-error" : ""}`}
      htmlFor={id}
    >
      <BilingualLabel ta={ta} en={en} />
      {type === "textarea" ? (
        <textarea
          id={id}
          name={name}
          rows={rows}
          placeholder={placeholder}
          required
          aria-required="true"
          aria-invalid={Boolean(error)}
          {...controlledProps}
        />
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
          required
          aria-required="true"
          aria-invalid={Boolean(error)}
          {...controlledProps}
        />
      )}
      {error && (
        <span className="field-error-text" role="alert">
          {error}
        </span>
      )}
    </label>
  );
}
