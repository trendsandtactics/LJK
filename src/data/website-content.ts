export type Language = "en" | "ta";

export type LocalizedText = Record<Language, string>;

export type SiteRoute =
  | "/"
  | "/about-us"
  | "/ideology"
  | "/leadership"
  | "/mission-vision"
  | "/activities"
  | "/join-it-wing"
  | "/digital-connect";

export type PageKey = Exclude<SiteRoute, "/">;

export interface ContentItem {
  title: LocalizedText;
  body: LocalizedText;
  href?: string;
  linkLabel?: string;
}

export type SocialChannelId = "x" | "youtube" | "facebook" | "instagram";

export interface SocialChannel {
  id: SocialChannelId;
  name: LocalizedText;
  handle: string;
  href: string;
  description: LocalizedText;
}

export interface ContentNote {
  title: LocalizedText;
  body: LocalizedText;
}

export interface ContentSection {
  title: LocalizedText;
  paragraphs?: LocalizedText[];
  items?: ContentItem[];
  listItems?: LocalizedText[];
  actions?: { label: LocalizedText; to: SiteRoute }[];
  note?: ContentNote;
}

export type FormFieldType = "text" | "tel" | "email" | "number" | "select" | "multiselect" | "textarea";

export interface FormField {
  name: string;
  label: LocalizedText;
  type: FormFieldType;
  options?: LocalizedText[];
}

export interface SiteForm {
  title: LocalizedText;
  fields: FormField[];
  consent?: LocalizedText;
  note?: ContentNote;
  submit: LocalizedText;
}

export interface FrequentlyAskedQuestion {
  question: LocalizedText;
  answer: LocalizedText;
}

export interface LeaderProfile {
  number: string;
  image: string;
  theme: LocalizedText;
  name: LocalizedText;
  description: LocalizedText;
  quote: LocalizedText;
}

export interface LeadersSectionData {
  eyebrow: LocalizedText;
  title: LocalizedText;
  lead: LocalizedText;
  items: LeaderProfile[];
}

export interface ContentPageData {
  route: PageKey;
  title: LocalizedText;
  eyebrow: LocalizedText;
  lead: LocalizedText;
  seoTitle: LocalizedText;
  seoDescription: LocalizedText;
  sections: ContentSection[];
  leaders?: LeadersSectionData;
  form?: SiteForm;
  faqs?: FrequentlyAskedQuestion[];
}

const c = (en: string, ta: string): LocalizedText => ({ en, ta });

export const socialChannels: SocialChannel[] = [
  {
    id: "x",
    name: c("X (Twitter)", "X (Twitter)"),
    handle: "@ljkitwing_offl",
    href: "https://x.com/ljkitwing_offl",
    description: c(
      "Official statements and timely updates.",
      "அதிகாரப்பூர்வ அறிக்கைகள் மற்றும் உடனுக்குடனான செய்திகள்.",
    ),
  },
  {
    id: "youtube",
    name: c("YouTube", "YouTube"),
    handle: "LJK IT Wing",
    href: "https://www.youtube.com/channel/UCPv_o4d76xfTAxIXP34Inkg",
    description: c(
      "Videos, speeches, interviews and event coverage.",
      "காணொளிகள், உரைகள், நேர்காணல்கள் மற்றும் நிகழ்வுப் பதிவுகள்.",
    ),
  },
  {
    id: "facebook",
    name: c("Facebook", "Facebook"),
    handle: "ljkitwingoffltamilnadu",
    href: "https://www.facebook.com/ljkitwingoffltamilnadu",
    description: c(
      "Official announcements, photographs and updates.",
      "அதிகாரப்பூர்வ அறிவிப்புகள், புகைப்படங்கள் மற்றும் செய்திகள்.",
    ),
  },
  {
    id: "instagram",
    name: c("Instagram", "Instagram"),
    handle: "@ljkitwing_offl_tn",
    href: "https://www.instagram.com/ljkitwing_offl_tn/",
    description: c(
      "Visual updates, reels and event highlights.",
      "காட்சிப் பதிவுகள், ரீல்ஸ் மற்றும் நிகழ்வுகளின் சிறப்புத் தொகுப்புகள்.",
    ),
  },
];

export const navigation = [
  { to: "/" as const, label: c("Home", "முகப்பு") },
  { to: "/about-us" as const, label: c("About the IT Wing", "IT Wing பற்றி") },
  { to: "/ideology" as const, label: c("Our Ideology", "எங்கள் கொள்கை") },
  { to: "/leadership" as const, label: c("Leadership", "தலைமைத்துவம்") },
  { to: "/mission-vision" as const, label: c("Mission & Vision", "நோக்கம் மற்றும் தொலைநோக்கு") },
  { to: "/activities" as const, label: c("Our Activities", "எங்கள் செயல்பாடுகள்") },
  { to: "/join-it-wing" as const, label: c("Join the IT Wing", "IT Wing-இல் இணையுங்கள்") },
  { to: "/digital-connect" as const, label: c("Digital Connect", "டிஜிட்டல் இணைப்பு") },
];

export const leadershipProfile = {
  name: c("Jose Charles Martin (JCM)", "ஜோஸ் சார்லஸ் மார்ட்டின் (JCM)"),
  role: c(
    "Founder · Latchiya Jananayaka Katchi",
    "நிறுவனர் · லட்சிய ஜனநாயகக் கட்சி",
  ),
  portrait: "/Leader.JPG",
  officialWebsite: "https://ljkparty.com/",
  officialWebsiteLabel: c("Visit Official Website", "அதிகாரப்பூர்வ இணையதளத்தைப் பார்வையிடுங்கள்"),
  secondaryActionLabel: c("Explore Our Ideology", "எங்கள் கொள்கையை அறியுங்கள்"),
  highlights: [
    c("People-First Leadership", "மக்கள் நலத் தலைமை"),
    c("₹100 Cr Personal Pledge", "₹100 கோடி தனிநபர் உறுதி"),
    c("Puducherry Renewal", "புதுச்சேரி மறுமலர்ச்சி"),
  ],
  impactStats: [
    {
      value: c("₹100 Cr", "₹100 கோடி"),
      label: c("Pledged from Personal Earnings", "சொந்த சம்பாத்தியத்திலிருந்து உறுதி"),
    },
    {
      value: c("Lakhs+", "லட்சம்+"),
      label: c("Farmers Reached via Canal Revival", "கால்வாய் சீரமைப்பால் பயன்"),
    },
    {
      value: c("24×7", "முழுநேரம்"),
      label: c("Dedicated Public Service", "அர்ப்பணிக்கப்பட்ட மக்கள் சேவை"),
    },
  ],
  journeyEyebrow: c("His journey", "அவரது பயணம்"),
  journeyTitle: c("From enterprise to public service", "தொழில்முனைவிலிருந்து மக்கள் சேவைக்கு"),
  journeyLead: c(
    "A journey defined by self-made enterprise, personal sacrifice, and decisive action for Puducherry’s future.",
    "சுயமுயற்சித் தொழில் வெற்றி, தன்னலமற்ற தியாகம் மற்றும் புதுச்சேரியின் எதிர்காலத்திற்கான உறுதியான செயல்பாடுகளால் உருவான பயணம்.",
  ),
  journeyChapters: [
    {
      number: "01",
      title: c("From Humble Roots to Global Enterprise", "சாதாரணத் தொடக்கத்திலிருந்து உலகளாவிய சாதனை வரை"),
      body: c(
        "Starting life as an ordinary man, Jose Charles Martin built a global business empire across many nations through perseverance and vision—yet remained deeply connected to the everyday struggles and aspirations of ordinary citizens.",
        "சாதாரண மனிதராக வாழ்க்கையைத் தொடங்கிய ஜோஸ் சார்லஸ் மார்ட்டின், விடாமுயற்சியாலும் தொலைநோக்காலும் பல நாடுகளில் பரவிய உலகளாவிய வணிக சாம்ராஜ்யத்தைக் கட்டியெழுப்பினார் — எனினும் சாமானிய மக்களின் அன்றாட எதிர்பார்ப்புகளோடு எப்போதும் இணைந்திருந்தார்.",
      ),
    },
    {
      number: "02",
      title: c("Leaving Business for Full-Time Public Service", "மக்கள் சேவைக்காக வணிகத்தைத் துறந்த தியாகம்"),
      body: c(
        "He stepped away from his business empire to serve the people of Puducherry full-time and founded the Latchiya Jananayaka Katchi—determined to break the entrenched 'syndicate raj' and restore Puducherry as a respected model state on the world map.",
        "புதுச்சேரி மக்களுக்கு முழுநேர சேவை செய்வதற்காகத் தனது வணிக சாம்ராஜ்யத்தைத் துறந்த அவர், வேரூன்றிய ‘சிண்டிகேட் ஆட்சியை’ உடைத்து, புதுச்சேரியை உலக வரைபடத்தில் பெருமைமிகு முன்மாதிரி மாநிலமாக மீண்டும் நிலைநிறுத்த லட்சிய ஜனநாயகக் கட்சியை நிறுவினார்.",
      ),
    },
    {
      number: "03",
      title: c("Promises Proven Through Personal Action", "சொல்லல்ல, செயலால் நிரூபித்த வாக்குறுதிகள்"),
      body: c(
        "Before seeking office, he proved his commitment on the ground: pledging ₹100 crore from his own earnings for the people of Puducherry, and personally restoring the Narayanan Cauvery canal in Ramanathapuram to bring life-giving water to lakhs of farmers.",
        "பதவியை எதிர்பார்க்கும் முன்பே தனது உறுதிப்பாட்டைச் செயலில் காட்டினார்: புதுச்சேரி மக்களுக்காகத் தனது சொந்த சம்பாத்தியத்திலிருந்து ₹100 கோடி வழங்க உறுதியளித்தார்; மேலும் ராமநாதபுரத்தில் உள்ள நாராயணன் காவிரி கால்வாயை நேரடியாகச் சீரமைத்து லட்சக்கணக்கான விவசாயிகளுக்குத் தண்ணீர் கொண்டு சேர்த்தார்.",
      ),
    },
  ],
  quote: c(
    "I will give Puducherry a development like Singapore.",
    "புதுச்சேரிக்கு சிங்கப்பூர் போன்ற வளர்ச்சியைத் தருவேன்.",
  ),
  actionsEyebrow: c("Promises into action", "செயலில் நிறைவேற்றப்பட்ட வாக்குறுதிகள்"),
  actionsTitle: c("What he has done", "அவர் செய்த பணிகள்"),
  actionsLead: c(
    "Tangible initiatives backed by personal commitment—delivering water, welfare, and a clean political alternative.",
    "தனிநபர் அர்ப்பணிப்பால் நிறைவேற்றப்பட்ட உறுதியான பணிகள் — நீர்வளம், மக்கள் நலன் மற்றும் தூய்மையான அரசியல் மாற்றத்தை வழங்குகின்றன.",
  ),
  milestones: [
    {
      number: "01",
      tag: c("Personal Welfare Pledge", "தனிநபர் நலத்திட்ட உறுதி"),
      title: c("₹100 Crore", "₹100 கோடி"),
      description: c(
        "Pledged from his own personal earnings—not public funds—to directly uplift families, youth, and livelihoods across Puducherry.",
        "பொது நிதியிலிருந்து அல்லாமல், தனது சொந்த சம்பாத்தியத்திலிருந்து புதுச்சேரி குடும்பங்கள், இளைஞர்கள் மற்றும் வாழ்வாதாரங்களை உயர்த்த நேரடியாக உறுதியளிக்கப்பட்டது.",
      ),
    },
    {
      number: "02",
      tag: c("Irrigation Revival", "நீர்ப்பாசன மறுமலர்ச்சி"),
      title: c("Canal restored", "கால்வாய் சீரமைப்பு"),
      description: c(
        "Personally restored the Narayanan Cauvery canal in Ramanathapuram, reviving irrigation and bringing water to lakhs of farming households.",
        "ராமநாதபுரத்தில் உள்ள நாராயணன் காவிரி கால்வாயை நேரடியாகச் சீரமைத்து, லட்சக்கணக்கான விவசாயக் குடும்பங்களுக்குத் தண்ணீர் கொண்டு சேர்க்கப்பட்டது.",
      ),
    },
    {
      number: "03",
      tag: c("Clean Governance", "தூய்மையான ஆட்சி"),
      title: c("A model state", "முன்மாதிரி மாநிலம்"),
      description: c(
        "Breaking the entrenched 'syndicate raj' with transparent, people-first governance to put Puducherry back on the world map.",
        "வேரூன்றிய ‘சிண்டிகேட் ஆட்சியை’ உடைத்து, வெளிப்படையான மக்கள் நல ஆட்சியின் மூலம் புதுச்சேரியை மீண்டும் உலக வரைபடத்தில் இடம்பெறச் செய்தல்.",
      ),
    },
  ],
  managingDirector: {
    eyebrow: c("Founder & Managing Director", "நிறுவனர் & நிர்வாக இயக்குநர்"),
    designation: c(
      "FOUNDER, PRESIDENT & MANAGING DIRECTOR",
      "நிறுவனர், தலைவர் & நிர்வாக இயக்குநர்",
    ),
    name: c("Jose Charles Martin (JCM)", "ஜோஸ் சார்லஸ் மார்ட்டின் (JCM)"),
    subtitle: c(
      "Founder & President, Latchiya Jananayaka Katchi (LJK) · Member of the Legislative Assembly (MLA), Kamaraj Nagar, Puducherry",
      "நிறுவனர் & தலைவர், லட்சிய ஜனநாயகக் கட்சி (LJK) · சட்டமன்ற உறுப்பினர் (MLA), காமராஜர் நகர், புதுச்சேரி",
    ),
    portrait: "/Leader.JPG",
    paragraphs: [
      c(
        "Jose Charles Martin is a visionary leader, entrepreneur, and public servant committed to building a prosperous, people-first Puducherry. Driven by the belief that accountable governance and economic empowerment go hand in hand, he founded the Latchiya Jananayaka Katchi (LJK) on December 14, 2025, to champion grassroots development, transparent administration, and youth employment.",
        "ஜோஸ் சார்லஸ் மார்ட்டின் வளமான, மக்கள் நலன் சார்ந்த புதுச்சேரியை உருவாக்க அர்ப்பணித்துக் கொண்ட தொலைநோக்குத் தலைவரும், தொழில்முனைவோரும், மக்கள் சேவகரும் ஆவார். பொறுப்புக்கூறும் ஆட்சியும் பொருளாதார மேம்பாடும் இணைந்து செல்ல வேண்டும் என்ற நம்பிக்கையால் உந்தப்பட்டு, அடிமட்ட வளர்ச்சி, வெளிப்படையான நிர்வாகம் மற்றும் இளைஞர் வேலைவாய்ப்பை முன்னெடுக்க டிசம்பர் 14, 2025 அன்று லட்சிய ஜனநாயகக் கட்சியை (LJK) நிறுவினார்.",
      ),
      c(
        "In the 2026 Puducherry Legislative Assembly elections, he earned the trust of the people of Kamaraj Nagar, winning a decisive mandate to represent the constituency. As an MLA, his primary focus remains strengthening livelihood support for fishermen, women, and small traders, improving healthcare and education infrastructure, and safeguarding public welfare.",
        "2026 புதுச்சேரி சட்டமன்றத் தேர்தலில் காமராஜர் நகர் மக்களின் நம்பிக்கையைப் பெற்று, அந்தத் தொகுதியின் பிரதிநிதியாகத் தீர்மானகரமான வெற்றியைப் பெற்றார். சட்டமன்ற உறுப்பினராக, மீனவர்கள், பெண்கள் மற்றும் சிறு வணிகர்களின் வாழ்வாதார ஆதரவை வலுப்படுத்துதல், சுகாதாரம் மற்றும் கல்வி உட்கட்டமைப்பை மேம்படுத்துதல் மற்றும் பொது நலனைப் பாதுகாத்தல் ஆகியவை அவரது முதன்மை நோக்கங்களாக உள்ளன.",
      ),
      c(
        "Beyond public service, Jose Charles Martin brings decades of executive leadership as the Managing Director of the Martin Group and Chairman & Managing Director of the Charles Group of Companies. Under his stewardship, his ventures—including South Star Rail, India's first private tourist train operator under the 'Bharat Gaurav' initiative—have earned national recognition for innovation. A dedicated philanthropist, he actively supports school adoption programs, disaster relief, and STEM initiatives such as the Dr. APJ Abdul Kalam Satellite Launch Vehicle Mission.",
        "மக்கள் சேவைக்கு அப்பால், மார்ட்டின் குழுமத்தின் நிர்வாக இயக்குநராகவும், சார்லஸ் குழும நிறுவனங்களின் தலைவர் மற்றும் நிர்வாக இயக்குநராகவும் பல தசாப்த நிர்வாகத் தலைமை அனுபவத்தைக் கொண்டுள்ளார். அவரது வழிநடத்துதலில் ‘பாரத் கவுரவ்’ திட்டத்தின் கீழ் இந்தியாவின் முதல் தனியார் சுற்றுலா ரயில் நிறுவனமான சவுத் ஸ்டார் ரெயில் உள்ளிட்ட அவரது நிறுவனங்கள் புதுமைக்கான தேசிய அங்கீகாரத்தைப் பெற்றுள்ளன. அர்ப்பணிப்புள்ள கொடையாளியாக, பள்ளி தத்தெடுப்புத் திட்டங்கள், பேரிடர் நிவாரணம் மற்றும் டாக்டர் ஏ.பி.ஜே. அப்துல் கலாம் செயற்கைக்கோள் ஏவுகணைத் திட்டம் போன்ற STEM முயற்சிகளையும் தீவிரமாக ஆதரித்து வருகிறார்.",
      ),
      c(
        "Through LJK, Jose Charles Martin is dedicated to transforming Puducherry into a model of modern urban growth, clean living, and inclusive opportunity for every citizen.",
        "LJK மூலம், ஒவ்வொரு குடிமகனுக்கும் நவீன நகர்ப்புற வளர்ச்சி, தூய்மையான வாழ்க்கை மற்றும் அனைவரையும் உள்ளடக்கிய வாய்ப்புகளைக் கொண்ட முன்மாதிரி மாநிலமாக புதுச்சேரியை மாற்றுவதற்கு ஜோஸ் சார்லஸ் மார்ட்டின் அர்ப்பணிப்புடன் பணியாற்றி வருகிறார்.",
      ),
    ],
    pillars: [
      c("Grassroots Development", "அடிமட்ட வளர்ச்சி"),
      c("Executive Leadership", "நிர்வாகத் தலைமை"),
      c("Philanthropy & STEM", "சமூக சேவை & STEM"),
    ],
    highlights: [
      {
        label: c("Executive Role", "நிர்வாகப் பொறுப்பு"),
        value: c("MD, Martin Group · CMD, Charles Group", "MD, மார்ட்டின் குழுமம் · CMD, சார்லஸ் குழுமம்"),
      },
      {
        label: c("LJK Founded", "LJK தொடக்கம்"),
        value: c("December 14, 2025", "டிசம்பர் 14, 2025"),
      },
      {
        label: c("Constituency", "தொகுதி"),
        value: c("Kamaraj Nagar MLA, Puducherry", "காமராஜர் நகர் MLA, புதுச்சேரி"),
      },
    ],
  },
  generalSecretary: {
    eyebrow: c("State Leadership · Tamil Nadu", "மாநிலத் தலைமை · தமிழ்நாடு"),
    designation: c("GENERAL SECRETARY", "GENERAL SECRETARY · பொதுச்செயலாளர்"),
    name: c("Nellai Jeeva (Jeeva Gurusamy)", "நெல்லை ஜீவா (ஜீவா குருசாமி)"),
    subtitle: c(
      "General Secretary, Latchiya Jananayaka Katchi – Tamil Nadu (லட்சிய ஜனநாயகக் கட்சி தமிழ்நாடு பொதுச்செயலாளர்.)",
      "லட்சிய ஜனநாயகக் கட்சி தமிழ்நாடு பொதுச்செயலாளர்.",
    ),
    portrait: "/Nellai jeeva ljk.JPG",
    description: c(
      "Nellai Jeeva (Jeeva Gurusamy) serves as the Tamil Nadu State General Secretary of the Latchiya Jananayaka Katchi (LJK). Appointed in May 2026 by LJK Founder-President and Kamaraj Nagar MLA Thiru. Jose Charles Martin, he leads the party’s statewide organizational expansion, administrative coordination, and grassroots mobilization across Tamil Nadu.",
      "நெல்லை ஜீவா (ஜீவா குருசாமி) லட்சிய ஜனநாயகக் கட்சியின் (LJK) தமிழ்நாடு மாநிலப் பொதுச்செயலாளராகப் பணியாற்றி வருகிறார். LJK நிறுவனத் தலைவரும் காமராஜர் நகர் சட்டமன்ற உறுப்பினருமான திரு. ஜோஸ் சார்லஸ் மார்ட்டின் அவர்களால் மே 2026-இல் நியமிக்கப்பட்ட இவர், தமிழ்நாடு முழுவதும் கட்சியின் மாநில அமைப்பு விரிவாக்கம், நிர்வாக ஒருங்கிணைப்பு மற்றும் அடிமட்ட மக்கள் திரட்டலை வழிநடத்தி வருகிறார்.",
    ),
    paragraphs: [
      c(
        "Nellai Jeeva (Jeeva Gurusamy) serves as the Tamil Nadu State General Secretary of the Latchiya Jananayaka Katchi (LJK). Appointed in May 2026 by LJK Founder-President and Kamaraj Nagar MLA Thiru. Jose Charles Martin, he leads the party's statewide organizational expansion, administrative coordination, and grassroots mobilization across Tamil Nadu.",
        "நெல்லை ஜீவா (ஜீவா குருசாமி) லட்சிய ஜனநாயகக் கட்சியின் (LJK) தமிழ்நாடு மாநிலப் பொதுச்செயலாளராகப் பணியாற்றி வருகிறார். LJK நிறுவனத் தலைவரும் காமராஜர் நகர் சட்டமன்ற உறுப்பினருமான திரு. ஜோஸ் சார்லஸ் மார்ட்டின் அவர்களால் மே 2026-இல் நியமிக்கப்பட்ட இவர், தமிழ்நாடு முழுவதும் கட்சியின் மாநில அமைப்பு விரிவாக்கம், நிர்வாக ஒருங்கிணைப்பு மற்றும் அடிமட்ட மக்கள் திரட்டலை வழிநடத்தி வருகிறார்.",
      ),
      c(
        "Hailing from Tirunelveli, Nellai Jeeva holds a Bachelor of Engineering (B.E.) degree from National Engineering College and brings extensive experience in public life, infrastructure contracting, and social service. Prior to assuming state leadership in LJK, he served as Deputy General Secretary in the Indhiya Jananayaga Katchi (IJK), building deep political and community networks across southern and central Tamil Nadu.",
        "திருநெல்வேலியைச் சேர்ந்த நெல்லை ஜீவா, நேஷனல் இன்ஜினியரிங் கல்லூரியில் பொறியியல் இளங்கலை (B.E.) பட்டம் பெற்றவர். பொதுவாழ்க்கை, உட்கட்டமைப்புத் தொழில் மற்றும் சமூக சேவை ஆகியவற்றில் ஆழ்ந்த அனுபவம் கொண்ட இவர், LJK-இல் மாநிலப் பொறுப்பேற்கும் முன்பு இந்திய ஜனநாயகக் கட்சியின் (IJK) துணைப் பொதுச்செயலாளராகப் பணியாற்றி, தென் மற்றும் மத்திய தமிழ்நாடு முழுவதும் வலுவான அரசியல் மற்றும் சமூகத் தொடர்புகளை உருவாக்கியுள்ளார்.",
      ),
    ],
    pillars: [
      c("Statewide Organization", "மாநில அமைப்பு வலுப்படுத்தல்"),
      c("Administrative Coordination", "நிர்வாக ஒருங்கிணைப்பு"),
      c("Grassroots Mobilization", "அடிமட்ட மக்கள் திரட்டல்"),
    ],
    highlights: [
      {
        label: c("Position", "பொறுப்பு"),
        value: c("General Secretary", "பொதுச்செயலாளர்"),
      },
      {
        label: c("Appointed", "நியமனம்"),
        value: c("May 2026", "மே 2026"),
      },
      {
        label: c("Hometown", "சொந்த ஊர்"),
        value: c("Tirunelveli", "திருநெல்வேலி"),
      },
    ],
  },
  itWingSecretary: {
    eyebrow: c("IT Wing Leadership · Tamil Nadu", "தகவல் தொழில்நுட்ப அணித் தலைமை · தமிழ்நாடு"),
    designation: c("STATE SECRETARY – IT WING", "மாநிலச் செயலாளர் · தகவல் தொழில்நுட்ப அணி"),
    name: c("Krishnaaraj", "கிருஷ்ணராஜ்"),
    subtitle: c(
      "State Secretary – IT Wing, Latchiya Jananayaka Katchi (LJK) | Tamil Nadu",
      "மாநிலச் செயலாளர் – தகவல் தொழில்நுட்ப அணி, லட்சிய ஜனநாயகக் கட்சி (LJK) | தமிழ்நாடு",
    ),
    portrait: "/Krishna LJK.JPG",
    paragraphs: [
      c(
        "Krishnaaraj serves as the State Secretary of the Information Technology (IT) Wing for the Latchiya Jananayaka Katchi (LJK) in Tamil Nadu. Based in Chennai, he plays a central role in building the party's digital infrastructure, grassroots communication networks, and youth outreach across the state.",
        "கிருஷ்ணராஜ் தமிழ்நாடு லட்சிய ஜனநாயகக் கட்சியின் (LJK) தகவல் தொழில்நுட்ப அணியின் (IT Wing) மாநிலச் செயலாளராகப் பணியாற்றி வருகிறார். சென்னையை மையமாகக் கொண்டு செயல்படும் இவர், மாநிலம் முழுவதும் கட்சியின் டிஜிட்டல் கட்டமைப்பு, அடிமட்டத் தகவல் தொடர்பு வலைப்பின்னல்கள் மற்றும் இளைஞர் தொடர்புப் பணிகளை வலுப்படுத்துவதில் முக்கியப் பங்கு வகிக்கிறார்.",
      ),
      c(
        "Appointed in July 2026 by LJK Founder-President and Kamaraj Nagar MLA Thiru. Jose Charles Martin, under the guidance of Tamil Nadu State General Secretary Thiru. Nellai Jeeva, Krishnaaraj leads efforts to connect citizens directly with the party's people-first vision of transparent governance, social welfare, and modern development.",
        "தமிழ்நாடு மாநிலப் பொதுச்செயலாளர் திரு. நெல்லை ஜீவா அவர்களின் வழிகாட்டுதலுடன், LJK நிறுவனத் தலைவரும் காமராஜர் நகர் சட்டமன்ற உறுப்பினருமான திரு. ஜோஸ் சார்லஸ் மார்ட்டின் அவர்களால் ஜூலை 2026-இல் நியமிக்கப்பட்ட கிருஷ்ணராஜ், வெளிப்படையான ஆட்சி, சமூக நலன் மற்றும் நவீன வளர்ச்சி ஆகிய கட்சியின் மக்கள் நலத் தொலைநோக்குடன் குடிமக்களை நேரடியாக இணைக்கும் பணிகளை வழிநடத்தி வருகிறார்.",
      ),
    ],
    pillars: [
      c("Digital Infrastructure", "டிஜிட்டல் கட்டமைப்பு"),
      c("Grassroots Communication", "அடிமட்டத் தகவல் தொடர்பு"),
      c("Youth Outreach", "இளைஞர் தொடர்பு"),
    ],
    highlights: [
      {
        label: c("Position", "பொறுப்பு"),
        value: c("State Secretary – IT Wing", "மாநிலச் செயலாளர் – IT Wing"),
      },
      {
        label: c("Appointed", "நியமனம்"),
        value: c("July 2026", "ஜூலை 2026"),
      },
      {
        label: c("Base", "மையம்"),
        value: c("Chennai, Tamil Nadu", "சென்னை, தமிழ்நாடு"),
      },
    ],
  },
  closingEyebrow: c("Join the Movement", "இயக்கத்துடன் இணையுங்கள்"),
  closingTitle: c(
    "A Vision for a Modern, Prosperous Puducherry.",
    "நவீன, வளமான புதுச்சேரிக்கான தொலைநோக்கு.",
  ),
  closingBody: c(
    "Discover the principles guiding the Latchiya Jananayaka Katchi, explore our mission, and connect with our official digital channels.",
    "லட்சிய ஜனநாயகக் கட்சியை வழிநடத்தும் கொள்கைகளையும் நோக்கங்களையும் அறிந்துகொண்டு, எங்களின் அதிகாரப்பூர்வ டிஜிட்டல் தளங்களுடன் இணையுங்கள்.",
  ),
};

export const homeCopy = {
  seoTitle: c(
    "LJK IT Wing – Latchiya Jananayaka Katchi Tamil Nadu",
    "LJK தகவல் தொழில்நுட்ப அணி – லட்சிய ஜனநாயகக் கட்சி",
  ),
  seoDescription: c(
    "Explore the LJK IT Wing, its purpose, leadership, activities, digital updates and ways to connect through official channels.",
    "LJK தகவல் தொழில்நுட்ப அணியின் நோக்கம், தலைமைத்துவம், செயல்பாடுகள், டிஜிட்டல் செய்திகள் மற்றும் அதிகாரப்பூர்வத் தொடர்பு வழிகளை அறிந்துகொள்ளுங்கள்.",
  ),
  heroTitle: c("Welcome to the LJK IT Wing.", "லட்சிய ஜனநாயகக் கட்சியின் தகவல் தொழில்நுட்ப அணிக்கு உங்களை வரவேற்கிறோம்."),
  heroBody: c(
    "The Information Technology Wing supports the party’s digital communication and online information activities. This website is a central place to learn about the IT Wing, explore its structure and activities, connect through official channels and find out how to submit an enquiry or register interest.",
    "கட்சியின் டிஜிட்டல் தகவல் தொடர்பு மற்றும் இணையவழித் தகவல் செயல்பாடுகளுக்கு தகவல் தொழில்நுட்ப அணி துணை நிற்கிறது. IT Wing பற்றியும் அதன் அமைப்பு மற்றும் செயல்பாடுகள் பற்றியும் அறியவும், அதிகாரப்பூர்வத் தளங்கள் வழியாக இணையவும், விசாரணைகளை அனுப்பவும், இணைவதற்கான விருப்பத்தைப் பதிவு செய்யவும் இந்த இணையதளம் உதவும்.",
  ),
  introTitle: c(
    "Connecting People, Ideas and Information Through Technology.",
    "தொழில்நுட்பத்தின் மூலம் மக்கள், சிந்தனைகள் மற்றும் தகவல்களை இணைப்போம்.",
  ),
  introBody: c(
    "Explore the LJK IT Wing and discover how digital tools support communication, information sharing and organisational coordination.",
    "தகவல் தொடர்பு, தகவல் பகிர்வு மற்றும் அமைப்பு ஒருங்கிணைப்புக்கு டிஜிட்டல் கருவிகள் எவ்வாறு துணைபுரிகின்றன என்பதை LJK தகவல் தொழில்நுட்ப அணியின் மூலம் அறிந்துகொள்ளுங்கள்.",
  ),
  quickLinksTitle: c("Quick Links", "விரைவு இணைப்புகள்"),
  quickLinks: [
    { to: "/about-us" as const, label: c("About the IT Wing", "IT Wing பற்றி") },
    { to: "/ideology" as const, label: c("Our Ideology", "எங்கள் கொள்கை") },
    { to: "/leadership" as const, label: c("Leadership", "தலைமைத்துவம்") },
    { to: "/activities" as const, label: c("Our Activities", "எங்கள் செயல்பாடுகள்") },
    { to: "/join-it-wing" as const, label: c("Join the IT Wing", "IT Wing-இல் இணையுங்கள்") },
    { to: "/digital-connect" as const, label: c("Digital Connect", "டிஜிட்டல் இணைப்பு") },
  ],
  ctaBody: c(
    "Learn more about the LJK IT Wing, explore the website and use the official digital channels for updates. If you are interested in contributing skills or experience, visit the Join the IT Wing page.",
    "LJK தகவல் தொழில்நுட்ப அணியைப் பற்றி மேலும் அறிந்துகொள்ளுங்கள். இணையதளத்தின் பல்வேறு பக்கங்களைப் பார்வையிட்டு, அதிகாரப்பூர்வத் தளங்கள் வழியாகத் தொடர்பில் இருங்கள். உங்கள் திறன்கள் அல்லது அனுபவத்தின் மூலம் பங்களிக்க விரும்பினால், IT Wing-இல் இணையுங்கள் பக்கத்தைப் பார்வையிடுங்கள்.",
  ),
  actions: [
    { to: "/about-us" as const, label: c("Explore the IT Wing", "IT Wing பற்றி அறிய") },
    { to: "/join-it-wing" as const, label: c("Join the IT Wing", "IT Wing-இல் இணைய") },
  ],
};

export const contentPages: Record<PageKey, ContentPageData> = {
  "/about-us": {
    route: "/about-us",
    title: c("About LJK IT Wing", "LJK தகவல் தொழில்நுட்ப அணி பற்றி"),
    eyebrow: c("About the IT Wing", "IT Wing பற்றி"),
    lead: c(
      "The LJK IT Wing is the party’s technology and digital communication unit. It supports the organisation’s online presence, digital information sharing and technology-related coordination. The IT Wing brings together people with relevant interests and skills to assist approved digital and communication activities.",
      "LJK தகவல் தொழில்நுட்ப அணி என்பது கட்சியின் தொழில்நுட்பம் மற்றும் டிஜிட்டல் தகவல் தொடர்புப் பிரிவாகும். கட்சியின் இணையவழி இருப்பு, டிஜிட்டல் தகவல் பகிர்வு மற்றும் தொழில்நுட்பம் சார்ந்த ஒருங்கிணைப்புக்கு இந்த அணி துணைபுரிகிறது. அங்கீகரிக்கப்பட்ட டிஜிட்டல் மற்றும் தகவல் தொடர்புச் செயல்பாடுகளுக்கு உதவும் வகையில் ஆர்வமும் திறன்களும் கொண்டவர்களை ஒருங்கிணைப்பதே இதன் நோக்கமாகும்.",
    ),
    seoTitle: c("About LJK IT Wing – Our Role and Digital Work", "LJK IT Wing பற்றி – எங்கள் பங்கு மற்றும் டிஜிட்டல் பணிகள்"),
    seoDescription: c(
      "Learn about the LJK IT Wing, its role in digital communication, technology support, content coordination and online information activities.",
      "LJK தகவல் தொழில்நுட்ப அணியின் பங்கு, டிஜிட்டல் தகவல் தொடர்பு, தொழில்நுட்ப உதவி மற்றும் உள்ளடக்க ஒருங்கிணைப்பு குறித்து அறிந்துகொள்ளுங்கள்.",
    ),
    sections: [
      {
        title: c("What We Do", "எங்கள் செயல்பாடுகள்"),
        paragraphs: [
          c(
            "The IT Wing works across digital communication, content coordination, technology support and online information management. Its work is guided by the party’s approved policies and communication standards.",
            "டிஜிட்டல் தகவல் தொடர்பு, உள்ளடக்க ஒருங்கிணைப்பு, தொழில்நுட்ப உதவி மற்றும் இணையவழித் தகவல் மேலாண்மை ஆகிய துறைகளில் IT Wing செயல்படுகிறது. கட்சியால் அங்கீகரிக்கப்பட்ட கொள்கைகள் மற்றும் தகவல் தொடர்பு வழிமுறைகளின் அடிப்படையில் இதன் பணிகள் மேற்கொள்ளப்படுகின்றன.",
          ),
        ],
      },
      {
        title: c("Our Key Activities", "எங்கள் முக்கிய செயல்பாடுகள்"),
        items: [
          {
            title: c("Digital Communication", "டிஜிட்டல் தகவல் தொடர்பு"),
            body: c("Supporting the preparation and coordination of digital information.", "டிஜிட்டல் தகவல்களைத் தயாரித்தல் மற்றும் ஒருங்கிணைத்தல்."),
          },
          {
            title: c("Content & Media Support", "உள்ளடக்கம் மற்றும் ஊடக உதவி"),
            body: c("Coordinating approved graphics, videos, photographs and written content.", "அங்கீகரிக்கப்பட்ட கிராஃபிக்ஸ், காணொளிகள், புகைப்படங்கள் மற்றும் எழுத்து உள்ளடக்கங்களை ஒருங்கிணைத்தல்."),
          },
          {
            title: c("Technology Support", "தொழில்நுட்ப உதவி"),
            body: c("Assisting with website, digital tools and technology-related requirements.", "இணையதளம், டிஜிட்டல் கருவிகள் மற்றும் தொழில்நுட்பத் தேவைகளுக்கு உதவுதல்."),
          },
          {
            title: c("Digital Coordination", "டிஜிட்டல் ஒருங்கிணைப்பு"),
            body: c("Supporting communication between authorised teams and organisational units.", "அங்கீகரிக்கப்பட்ட குழுக்கள் மற்றும் அமைப்புப் பிரிவுகளுக்கிடையிலான தகவல் தொடர்புக்கு உதவுதல்."),
          },
        ],
      },
      {
        title: c("Closing", "நிறைவு"),
        paragraphs: [
          c(
            "The LJK IT Wing aims to use technology responsibly, communicate information clearly and support the party’s authorised digital activities.",
            "தொழில்நுட்பத்தைப் பொறுப்புடன் பயன்படுத்தி, தகவல்களைத் தெளிவாகப் பகிர்ந்து, கட்சியின் அங்கீகரிக்கப்பட்ட டிஜிட்டல் செயல்பாடுகளுக்கு ஆதரவளிப்பதே LJK தகவல் தொழில்நுட்ப அணியின் நோக்கமாகும்.",
          ),
        ],
        actions: [
          { label: c("Explore Our Activities", "எங்கள் செயல்பாடுகளைப் பார்வையிடுங்கள்"), to: "/activities" },
          { label: c("Join the IT Wing", "IT Wing-இல் இணையுங்கள்"), to: "/join-it-wing" },
        ],
      },
    ],
    leaders: {
      eyebrow: c("Guiding Inspiration", "வழிகாட்டும் உத்வேகம்"),
      title: c("Leaders Who Inspire Us", "நமக்கு வழிகாட்டும் தலைவர்கள்"),
      lead: c(
        "Our vision and values draw strength from the courage, political integrity, social justice, and selfless service of these great leaders.",
        "வீரம், அரசியல் தூய்மை, சமூக நீதி மற்றும் தன்னலமற்ற சேவையால் வரலாறு படைத்த மாமனிதர்களின் சிந்தனைகளும் தியாகங்களும் எங்கள் பயணத்திற்கு வலு சேர்க்கின்றன.",
      ),
      items: [
        {
          number: "01",
          image: "/veeramangai-kuyili.png",
          theme: c("Courage and Sacrifice", "வீரமும் தியாகமும்"),
          name: c("Veeramangai Kuyili", "வீரமங்கை குயிலி"),
          description: c(
            "Commander of Velu Nachiyar’s women’s army, the Udaiyal Padai. She became a human torch to destroy the British ammunition depot, sacrificing her life for freedom.",
            "வேலு நாச்சியாரின் பெண் படையான உடையாள் படையின் தளபதி; பிரிட்டிஷ் ஆயுதக் கிடங்கை அழிக்கத் தன்னையே தீப்பந்தமாக மாற்றிய முதல் இந்திய வீராங்கனை.",
          ),
          quote: c(
            "“The flame she ignited for freedom continues to illuminate this movement today.”",
            "“அவள் மூட்டிய சுதந்திரத் தீ இன்று இந்த இயக்கத்திற்கு ஒளியூட்டுகிறது.”",
          ),
        },
        {
          number: "02",
          image: "/perunthalaivar-k-kamaraj.png",
          theme: c("Political Integrity", "அரசியல் தூய்மை"),
          name: c("Perunthalaivar K. Kamaraj", "பெருந்தலைவர் காமராஜர்"),
          description: c(
            "A symbol of honesty, simplicity, and selfless service. As Chief Minister, he opened thousands of schools and introduced the Midday Meal Scheme. He passed away without accumulating personal wealth.",
            "நேர்மை, எளிமை, தன்னலமற்ற சேவையின் அடையாளம். முதலமைச்சராக ஆயிரக்கணக்கான பள்ளிகளைத் திறந்து மதிய உணவுத் திட்டத்தைக் கொண்டுவந்தார்; சொத்தே இல்லாமல் மறைந்தார்.",
          ),
          quote: c(
            "“Power must reach the hands of ordinary people.”",
            "“அதிகாரம் சாமானிய மக்களின் கைகளுக்குச் செல்ல வேண்டும்.”",
          ),
        },
        {
          number: "03",
          image: "/chinthanai-sirpi-singaravelar.png",
          theme: c("Workers’ Rights", "தொழிலாளர் உரிமை"),
          name: c("Chinthanai Sirpi Singaravelar", "சிந்தனைச் சிற்பி சிங்காரவேலர்"),
          description: c(
            "A pioneering voice for the working class and the person who organised India's first May Day celebration. A rationalist who fought for fair wages and workers' rights.",
            "உழைக்கும் வர்க்கத்திற்காக முதல் குரல் எழுப்பியவர்; இந்தியாவின் முதல் மே தினத்தைக் கொண்டாடியவர். நியாயமான ஊதியத்திற்காகப் போராடிய பகுத்தறிவாளர்.",
          ),
          quote: c(
            "“There should be no place for poverty in the lives of working people.”",
            "“உழைக்கும் மக்களின் வாழ்வில் வறுமை என்ற சொல்லே இருக்கக் கூடாது.”",
          ),
        },
        {
          number: "04",
          image: "/Dr. A.P.J. Abdul Kalam.png",
          theme: c("Dreams of the Youth", "இளைஞர் கனவுகள்"),
          name: c("Dr. A.P.J. Abdul Kalam", "டாக்டர் ஏ.பி.ஜே. அப்துல் கலாம்"),
          description: c(
            "Born into a humble family of boat owners, he rose to become one of India's greatest scientists and the President of India. He remained an embodiment of simplicity until his final days.",
            "படகோட்டியின் மகனாகப் பிறந்து நாட்டின் தலைசிறந்த விஞ்ஞானியாகவும் முதல் குடிமகனாகவும் உயர்ந்தவர்; இறுதிவரை எளிமையின் வடிவமாக வாழ்ந்தவர்.",
          ),
          quote: c(
            "“Dream, dream, dream. Dreams transform into thoughts, and thoughts result in action.”",
            "“கனவு காணுங்கள் — அந்தக் கனவுகள் உங்களை உறங்க விடாமல் செய்ய வேண்டும்.”",
          ),
        },
        {
          number: "05",
          image: "/Netaji Subhas Chandra Bose.png",
          theme: c("Unshakable Courage", "அசைக்க முடியாத துணிச்சல்"),
          name: c("Netaji Subhas Chandra Bose", "நேதாஜி சுபாஷ் சந்திரபோஸ்"),
          description: c(
            "Built the Indian National Army (INA) and led an armed struggle against British imperialism. He empowered women to join the armed forces and popularised the slogan ‘Jai Hind’.",
            "இந்திய தேசிய ராணுவத்தைக் கட்டமைத்து ஏகாதிபத்தியத்திற்கு எதிராக ஆயுதப் போராட்டம் நடத்தியவர்; பெண்களுக்கும் துப்பாக்கி கொடுத்தவர். ‘ஜெய் ஹிந்த்’ முழக்கத்தின் தந்தை.",
          ),
          quote: c(
            "“Give me blood, and I shall give you freedom.”",
            "“எனக்கு ரத்தத்தைக் கொடுங்கள், நான் உங்களுக்குச் சுதந்திரத்தைத் தருகிறேன்.”",
          ),
        },
        {
          number: "06",
          image: "/Pasumpon Muthuramalinga Thevar.png",
          theme: c("Courage and Sacrifice", "வீரமும் தியாகமும்"),
          name: c("Pasumpon Muthuramalinga Thevar", "பசும்பொன் முத்துராமலிங்கத் தேவர்"),
          description: c(
            "A prominent leader from South India and an associate of Netaji Subhas Chandra Bose. He supported the INA and mobilised people in Tamil Nadu. He was also known for his contributions to social causes and his simple way of life.",
            "நேதாஜியின் தென்னக தளபதி; INA-விற்குத் தமிழகப் படையைத் திரட்டியவர். தன் நிலங்களை ஒடுக்கப்பட்டோருக்கு வழங்கி, துறவியைப் போல் வாழ்ந்தவர்.",
          ),
          quote: c(
            "“Patriotism should not remain merely in words; it must flow through our veins as blood.”",
            "“தேசப்பற்று வார்த்தைகளில் அல்ல, நரம்புகளில் ஓடும் ரத்தமாக இருக்க வேண்டும்.”",
          ),
        },
        {
          number: "07",
          image: "/Rettamalai Srinivasan.png",
          theme: c("Social Justice", "சமூக நீதி"),
          name: c("Rettamalai Srinivasan", "ரெட்டைமலை சீனிவாசன்"),
          description: c(
            "A lifelong fighter against untouchability and caste discrimination. He represented the oppressed communities at the Round Table Conferences alongside Mahatma Gandhi and Dr. B.R. Ambedkar.",
            "தீண்டாமைக்கு எதிராக வாழ்நாள் முழுவதும் போராடியவர்; வட்டமேசை மாநாட்டில் காந்தி, அம்பேத்கருடன் இணைந்து ஒடுக்கப்பட்டோரின் குரலாக உலக அரங்கில் முழங்கியவர்.",
          ),
          quote: c(
            "“A person's birth should not determine their worth; their work should determine their merit.”",
            "“ஒரு மனிதனின் பிறப்பு அல்ல, அவனது உழைப்பே அவன் தகுதியைத் தீர்மானிக்க வேண்டும்.”",
          ),
        },
        {
          number: "08",
          image: "/Freedom Fighter Anjalai Ammal.png",
          theme: c("Women's Courage", "பெண் வீரம்"),
          name: c("Freedom Fighter Anjalai Ammal", "வீராங்கனை அஞ்சலை அம்மாள்"),
          description: c(
            "Known as the ‘Jhansi Rani of South India’ by Mahatma Gandhi. She sold her family property to support the freedom struggle and faced imprisonment along with her family.",
            "காந்தியால் ‘தென்னாட்டு ஜான்சி ராணி’ என்று அழைக்கப்பட்டவர். சுதந்திரப் போராட்டத்திற்காக குடும்பச் சொத்தை விற்று, குடும்பத்துடன் சிறை சென்றவர்.",
          ),
          quote: c(
            "“History is written with the blood and sweat of ordinary women.”",
            "“வரலாறு சாமானியப் பெண்களின் ரத்தத்தாலும் வியர்வையாலும் எழுதப்படுகிறது.”",
          ),
        },
        {
          number: "09",
          image: "/Freedom Fighter V. Subbiah.png",
          theme: c("The Powerful Voice of Puducherry", "புதுச்சேரியின் சிம்மக்குரல்"),
          name: c("Freedom Fighter V. Subbiah", "தியாகி வ. சுப்பையா"),
          description: c(
            "Led Puducherry's workers against French colonial rule and played a significant role in securing the eight-hour workday in the region. He also served twice as Leader of the Opposition.",
            "பிரெஞ்சு ஆட்சிக்கு எதிராகப் புதுச்சேரி தொழிலாளர்களை வழிநடத்தி, ஆசியாவின் முதல் எட்டு மணி நேர வேலைச் சட்டத்தை வென்றவர். இரண்டு முறை எதிர்க்கட்சித் தலைவர்.",
          ),
          quote: c(
            "“The hands of workers are the hands that shape and rule the world.”",
            "“உழைப்பவர் கைகளே உலகத்தை ஆளும்.”",
          ),
        },
      ],
    },
  },

  "/ideology": {
    route: "/ideology",
    title: c("Our Ideology", "எங்கள் கொள்கை"),
    eyebrow: c("Principles & Purpose", "கொள்கைகள் மற்றும் நோக்கம்"),
    lead: c(
      "The LJK IT Wing operates in alignment with the principles and official positions adopted by Latchiya Jananayaka Katchi.",
      "லட்சிய ஜனநாயகக் கட்சி ஏற்றுக்கொண்ட கொள்கைகள் மற்றும் அதிகாரப்பூர்வ நிலைப்பாடுகளுக்கு ஏற்ப LJK தகவல் தொழில்நுட்ப அணி செயல்படுகிறது.",
    ),
    seoTitle: c("LJK Ideology – Official Principles and Values", "LJK கொள்கை – அதிகாரப்பூர்வக் கோட்பாடுகள்"),
    seoDescription: c(
      "Read about the principles and official positions of Latchiya Jananayaka Katchi and the responsible digital communication approach of its IT Wing.",
      "லட்சிய ஜனநாயகக் கட்சியின் அங்கீகரிக்கப்பட்ட கொள்கைகள் மற்றும் அதன் தகவல் தொழில்நுட்ப அணியின் பொறுப்பான டிஜிட்டல் தகவல் தொடர்பு அணுகுமுறையை அறிந்துகொள்ளுங்கள்.",
    ),
    sections: [
      {
        title: c("Digital Communication Principles", "டிஜிட்டல் தகவல் தொடர்புக் கொள்கைகள்"),
        paragraphs: [
          c(
            "Our digital communication should be accurate, responsible, respectful and transparent. Information shared through official channels should be checked, clearly presented and consistent with approved party communication.",
            "எங்களின் டிஜிட்டல் தகவல் தொடர்பு துல்லியமானதாகவும், பொறுப்பானதாகவும், மரியாதையுடனும் வெளிப்படைத்தன்மையுடனும் இருக்க வேண்டும். அதிகாரப்பூர்வத் தளங்கள் வழியாகப் பகிரப்படும் தகவல்கள் சரிபார்க்கப்பட்டு, தெளிவாக வழங்கப்பட்டு, கட்சியின் அங்கீகரிக்கப்பட்ட தகவல் தொடர்பு நடைமுறைகளுடன் ஒத்திருக்க வேண்டும்.",
          ),
        ],
      },
      {
        title: c("Core Principles", "முக்கியக் கொள்கைகள்"),
        items: [
          { title: c("Accuracy", "துல்லியம்"), body: c("Share verified information and correct errors promptly.", "சரிபார்க்கப்பட்ட தகவல்களைப் பகிர்ந்து, தவறுகள் இருந்தால் விரைவாகத் திருத்துதல்.") },
          { title: c("Responsibility", "பொறுப்புணர்வு"), body: c("Use digital platforms thoughtfully and lawfully.", "டிஜிட்டல் தளங்களைச் சிந்தனையுடனும் சட்டத்திற்குட்பட்டும் பயன்படுத்துதல்.") },
          { title: c("Respect", "மரியாதை"), body: c("Maintain respectful communication and protect individual privacy.", "மரியாதையான தகவல் தொடர்பைப் பேணுதல் மற்றும் தனிநபர் தனியுரிமையைப் பாதுகாத்தல்.") },
          { title: c("Transparency", "வெளிப்படைத்தன்மை"), body: c("Clearly distinguish official announcements from opinions or third-party material.", "அதிகாரப்பூர்வ அறிவிப்புகள், தனிப்பட்ட கருத்துகள் மற்றும் மூன்றாம் தரப்பு உள்ளடக்கங்களைத் தெளிவாக வேறுபடுத்துதல்.") },
        ],
      },
    ],
  },

  "/leadership": {
    route: "/leadership",
    title: c("Leadership", "தலைமைத்துவம்"),
    eyebrow: c("Leadership · Founder & Visionary", "தலைமைத்துவம் · நிறுவனர் மற்றும் தொலைநோக்காளர்"),
    lead: c(
      "Jose Charles Martin — founder of the Latchiya Jananayaka Katchi, an ordinary citizen who built a global enterprise and chose full-time public service for a prosperous Puducherry.",
      "ஜோஸ் சார்லஸ் மார்ட்டின் — லட்சிய ஜனநாயகக் கட்சியின் நிறுவனர்; உலகளாவிய தொழில் சாதனையைப் படைத்து, வளமான புதுச்சேரிக்காக முழுநேர மக்கள் சேவையைத் தேர்ந்தெடுத்த மக்கள் நலத் தலைவர்.",
    ),
    seoTitle: c(
      "Jose Charles Martin (JCM) – LJK Leadership",
      "ஜோஸ் சார்லஸ் மார்ட்டின் (JCM) – LJK தலைமைத்துவம்",
    ),
    seoDescription: c(
      "Meet Jose Charles Martin (JCM), founder of Latchiya Jananayaka Katchi, his journey from enterprise to public service, and his promises turned into action for Puducherry.",
      "லட்சிய ஜனநாயகக் கட்சியின் நிறுவனர் ஜோஸ் சார்லஸ் மார்ட்டின் (JCM) அவர்களின் பயணத்தையும், புதுச்சேரிக்காக அவர் செய்த பணிகளையும் அறிந்துகொள்ளுங்கள்.",
    ),
    sections: [],
  },

  "/mission-vision": {
    route: "/mission-vision",
    title: c("Mission & Vision", "நோக்கம் மற்றும் தொலைநோக்கு"),
    eyebrow: c("Our Mission", "எங்கள் நோக்கம்"),
    lead: c(
      "To support the party’s authorised digital communication through responsible use of technology, clear information sharing and coordinated digital operations.",
      "தொழில்நுட்பத்தைப் பொறுப்புடன் பயன்படுத்துதல், தகவல்களைத் தெளிவாகப் பகிர்தல் மற்றும் ஒருங்கிணைந்த டிஜிட்டல் செயல்பாடுகள் மூலம் கட்சியின் அங்கீகரிக்கப்பட்ட டிஜிட்டல் தகவல் தொடர்புக்கு ஆதரவளித்தல்.",
    ),
    seoTitle: c("LJK IT Wing Mission and Vision", "LJK IT Wing நோக்கம் மற்றும் தொலைநோக்கு"),
    seoDescription: c(
      "Discover the proposed mission and vision of the LJK IT Wing, focused on responsible technology, clear communication and coordinated digital support.",
      "பொறுப்பான தொழில்நுட்பப் பயன்பாடு, தெளிவான தகவல் தொடர்பு மற்றும் ஒருங்கிணைந்த டிஜிட்டல் ஆதரவை மையமாகக் கொண்ட LJK IT Wing நோக்கம் மற்றும் தொலைநோக்கை அறிந்துகொள்ளுங்கள்.",
    ),
    sections: [
      {
        title: c("Our Vision", "எங்கள் தொலைநோக்கு"),
        paragraphs: [
          c(
            "To build a well-coordinated and capable IT Wing that uses digital tools effectively, maintains reliable communication practices and supports the organisation’s approved information needs.",
            "டிஜிட்டல் கருவிகளைச் சிறப்பாகப் பயன்படுத்தி, நம்பகமான தகவல் தொடர்பு நடைமுறைகளைப் பேணி, அமைப்பின் அங்கீகரிக்கப்பட்ட தகவல் தேவைகளுக்கு ஆதரவளிக்கும் திறமையான மற்றும் ஒருங்கிணைந்த தகவல் தொழில்நுட்ப அணியை உருவாக்குதல்.",
          ),
        ],
      },
      {
        title: c("Our Commitment", "எங்கள் உறுதிப்பாடு"),
        paragraphs: [
          c(
            "We aim to encourage responsible technology use, continuous learning, teamwork, accurate communication and effective coordination across the IT Wing.",
            "பொறுப்பான தொழில்நுட்பப் பயன்பாடு, தொடர்ச்சியான கற்றல், குழுப்பணி, துல்லியமான தகவல் தொடர்பு மற்றும் IT Wing முழுவதும் சிறந்த ஒருங்கிணைப்பு ஆகியவற்றை ஊக்குவிப்பதே எங்களின் நோக்கமாகும்.",
          ),
        ],
      },
      {
        title: c("Our Mission", "எங்களது இலக்கு"),
        listItems: [
          c(
            "Strengthening the digital infrastructure using modern technologies.",
            "நவீன தொழில்நுட்பங்களைப் பயன்படுத்தி டிஜிட்டல் கட்டமைப்பை வலுப்படுத்துதல்.",
          ),
          c(
            "Sharing the party’s official information accurately.",
            "கட்சியின் அதிகாரப்பூர்வ தகவல்களைத் துல்லியமாகப் பகிர்தல்.",
          ),
          c(
            "Coordinating office-bearers at all levels through technology.",
            "அனைத்து நிலை நிர்வாகிகளையும் தொழில்நுட்ப ரீதியாக ஒருங்கிணைத்தல்.",
          ),
          c(
            "Advancing constructive initiatives by harnessing the technical talents of youth.",
            "இளைஞர்களின் தொழில்நுட்பத் திறமைகளைப் பயன்படுத்தி ஆக்கப்பூர்வமான செயல்பாடுகளை முன்னெடுத்தல்.",
          ),
          c(
            "Building responsible and transparent digital communication.",
            "பொறுப்பான மற்றும் வெளிப்படையான டிஜிட்டல் தகவல் தொடர்பை உருவாக்குதல்.",
          ),
        ],
      },
    ],
  },

  "/activities": {
    route: "/activities",
    title: c("Our Activities", "எங்கள் செயல்பாடுகள்"),
    eyebrow: c("What We Do", "எங்கள் செயல்பாடுகள்"),
    lead: c(
      "The LJK IT Wing’s activities may include digital communication support, content coordination, technology assistance, media documentation and approved online information initiatives.",
      "LJK தகவல் தொழில்நுட்ப அணியின் செயல்பாடுகளில் டிஜிட்டல் தகவல் தொடர்பு உதவி, உள்ளடக்க ஒருங்கிணைப்பு, தொழில்நுட்ப ஆதரவு, ஊடக ஆவணப்படுத்தல் மற்றும் அங்கீகரிக்கப்பட்ட இணையவழித் தகவல் முயற்சிகள் இடம்பெறலாம்.",
    ),
    seoTitle: c("LJK IT Wing Activities – Digital Work and Updates", "LJK IT Wing செயல்பாடுகள் – டிஜிட்டல் பணிகள் மற்றும் செய்திகள்"),
    seoDescription: c(
      "Explore verified activities and updates from the LJK IT Wing, including digital content, media support, technology and communication initiatives.",
      "டிஜிட்டல் உள்ளடக்கம், ஊடக உதவி, தொழில்நுட்பம் மற்றும் தகவல் தொடர்பு முயற்சிகள் உள்ளிட்ட LJK IT Wing-இன் சரிபார்க்கப்பட்ட செயல்பாடுகள் மற்றும் செய்திகளை அறிந்துகொள்ளுங்கள்.",
    ),
    sections: [
      {
        title: c("Digital Content & Design", "டிஜிட்டல் உள்ளடக்கம் மற்றும் வடிவமைப்பு"),
        paragraphs: [c("Coordinating approved digital posters, graphics and information materials.", "அங்கீகரிக்கப்பட்ட டிஜிட்டல் போஸ்டர்கள், கிராஃபிக்ஸ் மற்றும் தகவல் உள்ளடக்கங்களை ஒருங்கிணைத்தல்.")],
      },
      {
        title: c("Video & Media Support", "காணொளி மற்றும் ஊடக உதவி"),
        paragraphs: [c("Supporting the production and organisation of approved video and media materials.", "அங்கீகரிக்கப்பட்ட காணொளி மற்றும் ஊடக உள்ளடக்கங்களின் தயாரிப்பு மற்றும் ஒருங்கிணைப்புக்கு உதவுதல்.")],
      },
      {
        title: c("Website & Technology", "இணையதளம் மற்றும் தொழில்நுட்பம்"),
        paragraphs: [c("Assisting with website updates, digital tools and technical coordination.", "இணையதளப் புதுப்பிப்புகள், டிஜிட்டல் கருவிகள் மற்றும் தொழில்நுட்ப ஒருங்கிணைப்புக்கு உதவுதல்.")],
      },
      {
        title: c("Digital Information Coordination", "டிஜிட்டல் தகவல் ஒருங்கிணைப்பு"),
        paragraphs: [c("Helping organise and share verified information through authorised channels.", "அங்கீகரிக்கப்பட்ட தளங்கள் வழியாகச் சரிபார்க்கப்பட்ட தகவல்களை ஒழுங்குபடுத்திப் பகிர உதவுதல்.")],
      },
      {
        title: c("Activity Updates", "செயல்பாட்டுச் செய்திகள்"),
        paragraphs: [
          c(
            "Visit this page regularly for verified activity reports, event photographs, videos and announcements. Each update should include an accurate date, caption and relevant context.",
            "சரிபார்க்கப்பட்ட செயல்பாட்டு அறிக்கைகள், நிகழ்வுப் புகைப்படங்கள், காணொளிகள் மற்றும் அறிவிப்புகளுக்காக இந்தப் பக்கத்தைத் தொடர்ந்து பார்வையிடுங்கள். ஒவ்வொரு பதிவிலும் சரியான தேதி, விளக்கம் மற்றும் தேவையான பின்னணி விவரங்கள் இடம்பெற வேண்டும்.",
          ),
        ],
      },
    ],
  },

  "/join-it-wing": {
    route: "/join-it-wing",
    title: c("Join the IT Wing", "IT Wing-இல் இணையுங்கள்"),
    eyebrow: c("Join the LJK IT Wing", "LJK தகவல் தொழில்நுட்ப அணியில் இணையுங்கள்"),
    lead: c(
      "Be part of the LJK IT Wing. If you have an interest or skills in technology, digital media, design, content, photography, video or online communication, you can submit your details for the team’s consideration.",
      "LJK தகவல் தொழில்நுட்ப அணியில் இணையுங்கள். தொழில்நுட்பம், டிஜிட்டல் ஊடகம், வடிவமைப்பு, உள்ளடக்க உருவாக்கம், புகைப்படம், காணொளி அல்லது இணையவழித் தகவல் தொடர்பில் ஆர்வமோ திறன்களோ இருந்தால், குழுவின் பரிசீலனைக்காக உங்கள் விவரங்களைச் சமர்ப்பிக்கலாம்.",
    ),
    seoTitle: c("Join LJK IT Wing – Registration and Participation", "LJK IT Wing-இல் இணையுங்கள் – பதிவு மற்றும் பங்கேற்பு"),
    seoDescription: c(
      "Submit your interest in joining the LJK IT Wing and share your skills in technology, digital media, design, content and communication.",
      "LJK தகவல் தொழில்நுட்ப அணியில் இணைய உங்கள் விருப்பத்தைப் பதிவு செய்து, தொழில்நுட்பம், டிஜிட்டல் ஊடகம், வடிவமைப்பு, உள்ளடக்கம் மற்றும் தகவல் தொடர்புத் திறன்களைப் பகிருங்கள்.",
    ),
    sections: [
      {
        title: c("How to Register", "எவ்வாறு பதிவு செய்வது"),
        paragraphs: [
          c(
            "Share your interests, skills and experience through the registration form. The authorised team will review submissions and follow the party-approved process for any further communication.",
            "பதிவுப் படிவத்தின் மூலம் உங்கள் ஆர்வங்கள், திறன்கள் மற்றும் அனுபவங்களைப் பகிருங்கள். அங்கீகரிக்கப்பட்ட குழு விண்ணப்பங்களைப் பரிசீலித்து, அடுத்தகட்டத் தகவல் தொடர்புக்கு கட்சியால் அங்கீகரிக்கப்பட்ட நடைமுறையைப் பின்பற்றும்.",
          ),
        ],
      },
      {
        title: c("Areas of Interest", "ஆர்வமுள்ள துறைகள்"),
        paragraphs: [
          c(
            "Graphic Design, Video Editing, Photography, Content Writing, Social Media, Website Development, Technology, Digital Marketing and Other.",
            "ஆர்வமுள்ள துறைகள்: கிராஃபிக் வடிவமைப்பு, காணொளி எடிட்டிங், புகைப்படம், உள்ளடக்க எழுத்து, சமூக ஊடகம், இணையதள மேம்பாடு, தொழில்நுட்பம், டிஜிட்டல் மார்க்கெட்டிங் மற்றும் பிற.",
          ),
        ],
      },
    ],
    form: {
      title: c("Suggested Registration Form Fields", "பதிவுப் படிவ விவரங்கள்"),
      fields: [
        { name: "fullName", label: c("Full Name", "முழுப் பெயர்"), type: "text" },
        { name: "mobileNumber", label: c("Mobile Number", "கைபேசி எண்"), type: "tel" },
        { name: "emailAddress", label: c("Email Address", "மின்னஞ்சல் முகவரி"), type: "email" },
        { name: "district", label: c("District", "மாவட்டம்"), type: "select" },
        { name: "constituency", label: c("Constituency", "தொகுதி"), type: "text" },
        { name: "age", label: c("Age", "வயது"), type: "number" },
        { name: "education", label: c("Educational Qualification", "கல்வித் தகுதி"), type: "text" },
        { name: "profession", label: c("Profession", "தொழில்"), type: "text" },
        {
          name: "interest",
          label: c("Area of Interest", "ஆர்வமுள்ள துறை"),
          type: "multiselect",
          options: [
            c("Graphic Design", "கிராஃபிக் வடிவமைப்பு"),
            c("Video Editing", "காணொளி எடிட்டிங்"),
            c("Photography", "புகைப்படம்"),
            c("Content Writing", "உள்ளடக்க எழுத்து"),
            c("Social Media", "சமூக ஊடகம்"),
            c("Website Development", "இணையதள மேம்பாடு"),
            c("Technology", "தொழில்நுட்பம்"),
            c("Digital Marketing", "டிஜிட்டல் மார்க்கெட்டிங்"),
            c("Other", "பிற"),
          ],
        },
        { name: "skills", label: c("Skills and Experience", "திறன்கள் மற்றும் அனுபவம்"), type: "textarea" },
        { name: "introduction", label: c("Brief Introduction", "சுய அறிமுகம்"), type: "textarea" },
      ],
      consent: c(
        "By submitting the form, applicants acknowledge that the information provided may be reviewed by authorised personnel for the purpose described in the registration form.",
        "படிவத்தைச் சமர்ப்பிப்பதன் மூலம், அதில் வழங்கப்பட்ட தகவல்கள் பதிவுப் படிவத்தில் குறிப்பிடப்பட்ட நோக்கத்திற்காக அங்கீகரிக்கப்பட்ட நபர்களால் பரிசீலிக்கப்படலாம் என்பதை விண்ணப்பதாரர்கள் ஏற்றுக்கொள்கிறார்கள்.",
      ),
      note: {
        title: c("IMPORTANT", "முக்கியம்"),
        body: c(
          "LJK must approve eligibility criteria, age requirements, consent language, data retention and the registration review/selection process before launch.",
          "தகுதி நிபந்தனைகள், வயது வரம்பு, ஒப்புதல் வாசகம், தரவு சேமிப்பு காலம் மற்றும் பதிவு பரிசீலனை/தேர்வு நடைமுறைக்கு LJK ஒப்புதல் அளிக்க வேண்டும்.",
        ),
      },
      submit: c("Submit Registration", "பதிவைச் சமர்ப்பிக்கவும்"),
    },
  },

  "/digital-connect": {
    route: "/digital-connect",
    title: c("Digital Connect", "டிஜிட்டல் இணைப்பு"),
    eyebrow: c("Stay Connected. Stay Informed. Stay Updated.", "தொடர்பில் இருங்கள்! தகவல்களை அறிந்துகொள்ளுங்கள்! புதுப்பிப்புகளைப் பெறுங்கள்!"),
    lead: c(
      "Stay connected with Latchiya Jananayaka Katchi through our official digital platforms. Follow our channels to access party announcements, organisational updates, events, activities and official information.",
      "லட்சிய ஜனநாயகக் கட்சியின் அதிகாரப்பூர்வ டிஜிட்டல் தளங்கள் வாயிலாக எங்களுடன் இணைந்திருங்கள். கட்சியின் அறிவிப்புகள், அமைப்பு சார்ந்த செய்திகள், நிகழ்வுகள், செயல்பாடுகள் மற்றும் அதிகாரப்பூர்வத் தகவல்களைப் பெற எங்களின் டிஜிட்டல் தளங்களைப் பின்தொடருங்கள்.",
    ),
    seoTitle: c("LJK Digital Connect – Official Social Media & Updates", "LJK டிஜிட்டல் இணைப்பு – அதிகாரப்பூர்வ சமூக ஊடகங்கள்"),
    seoDescription: c(
      "Connect with Latchiya Jananayaka Katchi through official digital platforms. Access party announcements, social media updates, videos and publications.",
      "லட்சிய ஜனநாயகக் கட்சியின் அதிகாரப்பூர்வ டிஜிட்டல் தளங்கள் வாயிலாக இணைந்து, கட்சியின் அறிவிப்புகள், சமூக ஊடகச் செய்திகள், காணொளிகள் மற்றும் வெளியீடுகளைப் பெறுங்கள்.",
    ),
    sections: [
      {
        title: c("Follow Us on Social Media", "சமூக ஊடகங்களில் பின்தொடருங்கள்"),
        items: [
          ...socialChannels.map((channel) => ({
            title: channel.name,
            body: channel.description,
            href: channel.href,
            linkLabel: channel.handle,
          })),
          {
            title: c("WhatsApp", "WhatsApp"),
            body: c(
              "Official updates through authorised WhatsApp channels.",
              "அங்கீகரிக்கப்பட்ட வாட்ஸ்அப் தளங்கள் வாயிலான அதிகாரப்பூர்வத் தகவல்கள்.",
            ),
          },
        ],
      },
      {
        title: c("Explore Our Official Website", "எங்கள் அதிகாரப்பூர்வ இணையதளத்தைப் பார்வையிடுங்கள்"),
        paragraphs: [
          c(
            "Visit the official Latchiya Jananayaka Katchi website to learn more about the party, its leadership, organisational structure, principles and activities.",
            "லட்சிய ஜனநாயகக் கட்சியின் கொள்கைகள், தலைமைத்துவம், அமைப்பு கட்டமைப்பு மற்றும் செயல்பாடுகள் குறித்து விரிவாக அறிந்துகொள்ள கட்சியின் அதிகாரப்பூர்வ இணையதளத்தைப் பார்வையிடுங்கள்.",
          ),
        ],
        items: [{ title: c("Visit Official Website", "அதிகாரப்பூர்வ இணையதளத்தைப் பார்வையிடுங்கள்"), body: c("https://ljkparty.com/", "https://ljkparty.com/") }],
      },
      {
        title: c("Latest Updates", "சமீபத்திய செய்திகள்"),
        paragraphs: [
          c(
            "Explore the latest announcements, programmes, public events and digital updates shared through our official communication channels.",
            "எங்களின் அதிகாரப்பூர்வத் தகவல் தொடர்புத் தளங்கள் வாயிலாக வெளியிடப்படும் சமீபத்திய அறிவிப்புகள், நிகழ்ச்சிகள், பொதுநிகழ்வுகள் மற்றும் டிஜிட்டல் செய்திகளை அறிந்துகொள்ளுங்கள்.",
          ),
        ],
        listItems: [
          c("Party Announcements", "கட்சியின் அறிவிப்புகள்"),
          c("Press Releases", "பத்திரிகைச் செய்திகள்"),
          c("Events & Programmes", "நிகழ்வுகள் மற்றும் நிகழ்ச்சிகள்"),
          c("IT Wing Updates", "தகவல் தொழில்நுட்ப அணியின் செய்திகள்"),
          c("Media Coverage", "ஊடகச் செய்திகள்"),
        ],
      },
      {
        title: c("Media & Publications", "ஊடகம் மற்றும் வெளியீடுகள்"),
        paragraphs: [
          c(
            "Access official photographs, videos, publications and media resources documenting the party’s activities and initiatives.",
            "கட்சியின் செயல்பாடுகள் மற்றும் முன்னெடுப்புகளை ஆவணப்படுத்தும் அதிகாரப்பூர்வப் புகைப்படங்கள், காணொளிகள், வெளியீடுகள் மற்றும் ஊடகத் தகவல்களைப் பார்வையிடுங்கள்.",
          ),
        ],
        listItems: [
          c("Photo Gallery", "புகைப்படத் தொகுப்பு"),
          c("Video Gallery", "காணொளித் தொகுப்பு"),
          c("Press Releases", "பத்திரிகைச் செய்திகள்"),
          c("Digital Publications", "டிஜிட்டல் வெளியீடுகள்"),
          c("Event Highlights", "நிகழ்வுகளின் சிறப்புத் தொகுப்புகள்"),
        ],
      },
      {
        title: c("Contact & Connect", "தொடர்புகொள்ளுங்கள்"),
        paragraphs: [
          c(
            "For official information, organisational enquiries and IT Wing-related communication, connect with us through our authorised channels.",
            "அதிகாரப்பூர்வத் தகவல்கள், அமைப்பு சார்ந்த விசாரணைகள் மற்றும் தகவல் தொழில்நுட்ப அணி தொடர்பான விவரங்களுக்கு எங்களின் அங்கீகரிக்கப்பட்ட தளங்கள் வாயிலாக எங்களை அணுகுங்கள்.",
          ),
        ],
      },
    ],
  },
};