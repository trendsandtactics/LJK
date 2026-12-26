import { createFileRoute } from "@tanstack/react-router";

import { useLanguage } from "@/components/site-layout";
import { SocialFeedSection } from "@/components/social-feed-section";
import { SubpageHero } from "@/components/subpage-shell";
import { contentPages } from "@/data/website-content";

const page = contentPages["/activities"];

export const Route = createFileRoute("/activities")({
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
  component: ActivitiesPage,
});

function ActivitiesPage() {
  const { language } = useLanguage();

  return (
    <main className="content-page activities-page" lang={language}>
      <SubpageHero eyebrow={page.eyebrow} title={page.title} lead={page.lead} />
      <SocialFeedSection />
    </main>
  );
}
