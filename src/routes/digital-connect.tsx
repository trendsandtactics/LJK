import { createFileRoute } from "@tanstack/react-router";

import { ContentPage } from "@/components/content-page";
import { contentPages } from "@/data/website-content";

const page = contentPages["/digital-connect"];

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
  component: () => <ContentPage pageKey="/digital-connect" />,
});