import {
  ArrowUpRight,
  HandHeart,
  Scale,
  Users,
} from "lucide-react";

import { Link } from "@tanstack/react-router";
import { useLanguage } from "@/components/site-layout";

export interface AboutSectionProps {
  leaderImage?: string;
  flagImage?: string;
  backgroundImage?: string;
}

const coreValues = [
  {
    icon: Users,
    en: "People's Welfare",
    ta: "மக்கள் நலன்",
    number: "01",
  },
  {
    icon: Scale,
    en: "Social Justice",
    ta: "சமூக நீதி",
    number: "02",
  },
  {
    icon: HandHeart,
    en: "Public Welfare Governance",
    ta: "பொதுநல நிர்வாகம்",
    number: "03",
  },
] as const;

export function AboutSection({
  leaderImage = "/Leader.JPG",
  flagImage = "/Flag.eafb439314ecee14573d.png",
  backgroundImage = "/about-us-bg.png",
}: AboutSectionProps) {
  const { language } = useLanguage();
  const isTamil = language === "ta";

  return (
    <section
      id="about-ljk"
      aria-labelledby="about-heading"
      className="relative isolate overflow-hidden border-b border-slate-200/70 bg-white py-14 sm:py-20 lg:py-28"
    >
      {/* Pure white background with transparent heritage artwork */}
      <img
        src={backgroundImage}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-55 sm:opacity-80 lg:object-bottom lg:opacity-95"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/75 via-white/55 to-white/75 lg:bg-gradient-to-r lg:from-white/10 lg:via-white/35 lg:to-white/55"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="grid items-center gap-10 sm:gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 xl:gap-20">
          {/* LEFT IMAGE SECTION */}
          <div className="relative mx-auto w-full max-w-[440px] px-2 sm:max-w-[500px] sm:px-0 lg:max-w-[560px]">
            {/* Offset navy backing card */}
            <div
              aria-hidden="true"
              className="absolute -left-1 top-6 h-[86%] w-[96%] rounded-[26px] bg-gradient-to-br from-[#15366d] to-[#0a1d3d] shadow-xl sm:-left-4 sm:top-8 sm:w-full sm:rounded-[30px] lg:-left-5 lg:top-10"
            />

            <div className="relative overflow-hidden rounded-[24px] bg-[#0d2348] shadow-[0_24px_60px_-12px_rgba(15,35,75,0.28)] ring-1 ring-slate-900/5 sm:rounded-[28px]">
              <img
                src={leaderImage}
                alt={
                  isTamil
                    ? "லட்சிய ஜனநாயக கட்சி தலைவர்"
                    : "LJK Tamil Nadu Leader"
                }
                loading="lazy"
                decoding="async"
                className="h-[380px] w-full object-cover object-[50%_14%] sm:h-[500px] md:h-[560px] lg:h-[640px]"
              />

              {/* Bottom gradient overlay */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#071b3b]/90 via-[#071b3b]/20 to-transparent"
              />

              {/* LJK identity badge */}
              <div className="absolute inset-x-0 bottom-0 flex items-center gap-3.5 p-5 sm:gap-4 sm:p-7">
                <div className="flex h-12 w-14 shrink-0 items-center justify-center rounded-lg bg-white p-1.5 shadow-md ring-1 ring-white/40 sm:h-14 sm:w-16">
                  <img
                    src={flagImage}
                    alt={isTamil ? "LJK அதிகாரப்பூர்வ கொடி" : "LJK Official Flag"}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain"
                  />
                </div>

                <div className="text-white">
                  <p className="text-xl font-black leading-tight tracking-wider sm:text-2xl">
                    LJK
                  </p>
                  <p className="text-[11px] font-semibold tracking-[3px] text-white/85 sm:text-xs">
                    {isTamil ? "தமிழ்நாடு" : "TAMIL NADU"}
                  </p>
                </div>
              </div>
            </div>

            {/* Yellow corner accent */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-3 -right-1 -z-10 h-16 w-16 rounded-br-[24px] border-b-[5px] border-r-[5px] border-yellow-400 sm:-bottom-4 sm:-right-4 sm:h-20 sm:w-20 sm:rounded-br-[28px] lg:h-24 lg:w-24"
            />
          </div>

          {/* RIGHT CONTENT SECTION */}
          <div className="relative">
            {/* Eyebrow */}
            <div className="mb-4 flex items-center gap-3 sm:mb-6">
              <span aria-hidden="true" className="h-[3px] w-8 bg-red-600 sm:w-12" />
              <span className="text-[11px] font-bold uppercase tracking-[3.5px] text-blue-950 sm:text-xs sm:tracking-[4px]">
                {isTamil ? "LJK பற்றி" : "ABOUT LJK"}
              </span>
              <span aria-hidden="true" className="h-[3px] w-8 bg-red-600 sm:w-12" />
            </div>

            {/* Heading */}
            <h2
              id="about-heading"
              className="text-3xl font-black leading-[1.18] tracking-tight text-[#10234b] sm:text-5xl lg:text-[58px]"
            >
              {isTamil ? (
                <>
                  எங்களைப் <span className="text-red-600">பற்றி</span>
                </>
              ) : (
                <>
                  About <span className="text-red-600">Us</span>
                </>
              )}
            </h2>

            {/* Subtitle */}
            <p className="mt-3 text-base font-semibold text-slate-600 sm:mt-4 sm:text-xl">
              {isTamil
                ? "சிறந்த தமிழ்நாட்டிற்கான தொலைநோக்குப் பார்வை"
                : "A Vision for a Better Tamil Nadu"}
            </p>

            {/* Yellow accent bar */}
            <div aria-hidden="true" className="my-5 h-1 w-16 rounded-full bg-yellow-400 sm:my-7 sm:w-20" />

            {/* Main description */}
            <div className="max-w-[650px] space-y-4 sm:space-y-5">
              <p className="text-[15px] font-medium leading-[1.85] text-slate-800 sm:text-[17px] sm:leading-[1.9]">
                {isTamil
                  ? "லட்சிய ஜனநாயக கட்சி (LJK) என்பது மக்களின் நலன், சமூக நீதி மற்றும் பொதுநல நிர்வாகத்தை மையமாகக் கொண்டு செயல்படும் மக்கள் இயக்கமாகும்."
                  : "Latchiya Jananayaka Katchi (LJK) is a people's movement centered on public welfare, social justice, and accountable governance."}
              </p>

              <p className="text-sm leading-[1.9] text-slate-600 sm:text-base sm:leading-[2]">
                {isTamil
                  ? "தமிழகத்தின் முன்னேற்றம், சமத்துவம் மற்றும் அனைவருக்குமான வளர்ச்சியை நோக்கமாகக் கொண்டு மக்கள் நலன் சார்ந்த செயல்பாடுகளை முன்னெடுப்பதே எங்கள் நோக்கம்."
                  : "Our mission is to advance people-first initiatives focused on Tamil Nadu's progress, equality, and inclusive growth for all."}
              </p>
            </div>

            {/* CORE VALUES */}
            <div className="mt-7 grid grid-cols-1 gap-3.5 sm:mt-9 sm:grid-cols-3 sm:gap-4">
              {coreValues.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.number}
                    className="group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white/95 p-4 shadow-[0_8px_24px_-14px_rgba(16,35,75,0.18)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-yellow-400 hover:bg-white hover:shadow-[0_18px_36px_-14px_rgba(16,35,75,0.22)] sm:p-5"
                  >
                    <div className="mb-3.5 flex items-center justify-between sm:mb-5">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#10234b] text-yellow-400 shadow-sm transition-all duration-300 group-hover:bg-yellow-400 group-hover:text-[#10234b] sm:h-12 sm:w-12">
                        <Icon className="h-5 w-5 sm:h-[22px] sm:w-[22px]" strokeWidth={1.9} aria-hidden="true" />
                      </div>

                      <span className="text-xs font-bold tracking-wider text-slate-300 transition-colors group-hover:text-yellow-500">
                        {item.number}
                      </span>
                    </div>

                    <h3 className="text-[15px] font-bold leading-snug text-[#10234b] sm:text-base">
                      {isTamil ? item.ta : item.en}
                    </h3>

                    <p className="mt-1 text-xs font-medium text-slate-500">
                      {isTamil ? item.en : item.ta}
                    </p>

                    <div
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 h-1 w-0 bg-yellow-400 transition-all duration-300 group-hover:w-full"
                    />
                  </div>
                );
              })}
            </div>

            {/* CTA */}
            <div className="mt-8 sm:mt-9">
              <Link
                to="/about-us"
                className="group inline-flex w-full items-center justify-center gap-3.5 rounded-full bg-red-700 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-red-900/20 transition-all duration-300 hover:bg-[#10234b] sm:w-auto sm:gap-4 sm:px-8 sm:py-4"
              >
                <span>
                  {isTamil ? "எங்கள் தொலைநோக்கை அறிக" : "Discover Our Vision"}
                </span>

                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:translate-x-1">
                  <ArrowUpRight className="h-[18px] w-[18px]" aria-hidden="true" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
