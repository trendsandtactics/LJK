import fs from "node:fs";
import path from "node:path";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createMemoryHistory, createRouter, RouterProvider } from "@tanstack/react-router";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { contentPages } from "@/data/website-content";
import { Route as RootRoute } from "@/routes/__root";
import { routeTree } from "@/routeTree.gen";

describe("Guiding leaders showcase and hero banner", () => {
  let container: HTMLDivElement | null = null;

  beforeEach(() => {
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
  });

  afterEach(() => {
    container?.remove();
    container = null;
  });

  async function renderRoute(routePath: "/" | "/about-us" | "/leadership") {
    const queryClient = new QueryClient();
    const router = createRouter({
      routeTree,
      history: createMemoryHistory({ initialEntries: [routePath] }),
      context: { queryClient },
    });

    await act(async () => {
      await router.load();
    });

    container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);

    await act(async () => {
      root.render(
        <QueryClientProvider client={queryClient}>
          <RouterProvider router={router} />
        </QueryClientProvider>,
      );
    });

    return { container, root };
  }

  it("references existing image assets in public/ for all 9 leaders", () => {
    const leaders = contentPages["/about-us"].leaders?.items ?? [];
    expect(leaders).toHaveLength(9);

    for (const leader of leaders) {
      const relativePath = leader.image.replace(/^\//, "");
      const filePath = path.resolve(process.cwd(), "public", relativePath);
      expect(fs.existsSync(filePath), `Missing image asset: ${filePath}`).toBe(true);
    }
  });

  it.each(["/", "/about-us"] as const)(
    "renders all 9 leaders in English and switches to Tamil on %s",
    async (routePath) => {
      const { container: rootEl, root } = await renderRoute(routePath);

      const leaders = contentPages["/about-us"].leaders?.items ?? [];
      expect(rootEl.textContent).toContain("Leaders Who Inspire Us");

      for (const leader of leaders) {
        expect(rootEl.textContent).toContain(leader.number);
        expect(rootEl.textContent).toContain(leader.name.en);
        expect(rootEl.textContent).toContain(leader.theme.en);
        expect(rootEl.textContent).toContain(leader.description.en);
        expect(rootEl.textContent).toContain(leader.quote.en);

        const img = rootEl.querySelector(`img[alt="${leader.name.en}"]`);
        expect(img).not.toBeNull();
        expect(img?.getAttribute("src")).toBe(encodeURI(leader.image));
      }

      const tamilButton = Array.from(rootEl.querySelectorAll("button")).find(
        (btn) => btn.textContent?.trim() === "தமிழ்",
      );
      expect(tamilButton).toBeDefined();

      await act(async () => {
        tamilButton?.click();
      });

      expect(rootEl.textContent).toContain("நமக்கு வழிகாட்டும் தலைவர்கள்");

      for (const leader of leaders) {
        expect(rootEl.textContent).toContain(leader.name.ta);
        expect(rootEl.textContent).toContain(leader.theme.ta);
        expect(rootEl.textContent).toContain(leader.description.ta);
        expect(rootEl.textContent).toContain(leader.quote.ta);

        const img = rootEl.querySelector(`img[alt="${leader.name.ta}"]`);
        expect(img).not.toBeNull();
        expect(img?.getAttribute("src")).toBe(encodeURI(leader.image));
      }

      await act(async () => {
        root.unmount();
      });
    },
  );

  it("renders a single image per slide, the left-side slogan, and no bottom slide bar in the homepage hero banner", async () => {
    const { container: rootEl, root } = await renderRoute("/");
    const slides = Array.from(rootEl.querySelectorAll(".home-banner__slide"));

    expect(slides).toHaveLength(3);
    for (const slide of slides) {
      expect(slide.querySelectorAll("img")).toHaveLength(1);
    }

    expect(rootEl.querySelector(".home-banner__controls")).toBeNull();
    expect(rootEl.querySelector(".home-quick-links")).toBeNull();
    const sloganLines = Array.from(rootEl.querySelectorAll(".home-banner__slogan-line")).map(
      (el) => el.textContent,
    );
    expect(sloganLines).toEqual(["சொல்!", "அல்ல!!", "செயல்!!!"]);

    await act(async () => {
      root.unmount();
    });
  });

  it("renders ljk_logo.webp in the header, footer, and favicon", async () => {
    const logoFile = path.resolve(process.cwd(), "public", "ljk_logo.webp");
    expect(fs.existsSync(logoFile)).toBe(true);

    const head = await RootRoute.options.head?.({} as never);
    const favicon = head?.links?.find((link) => link?.rel === "icon");
    expect(favicon).toMatchObject({
      rel: "icon",
      href: "/ljk_logo.webp",
      type: "image/webp",
    });

    const { container: rootEl, root } = await renderRoute("/");
    const headerLogo = rootEl.querySelector(".site-header .brand__mark img");
    const footerLogo = rootEl.querySelector(".site-footer .site-footer__mark img");

    expect(headerLogo).not.toBeNull();
    expect(headerLogo?.getAttribute("src")).toBe("/ljk_logo.webp");
    expect(footerLogo).not.toBeNull();
    expect(footerLogo?.getAttribute("src")).toBe("/ljk_logo.webp");

    await act(async () => {
      root.unmount();
    });
  });

  it("excludes Digital Connect, Join the IT Wing, and Contact Us from the header menu", async () => {
    const { container: rootEl, root } = await renderRoute("/");
    const headerHrefs = Array.from(rootEl.querySelectorAll(".site-header .site-nav a")).map(
      (link) => link.getAttribute("href"),
    );

    expect(headerHrefs).not.toContain("/digital-connect");
    expect(headerHrefs).not.toContain("/join-it-wing");
    expect(headerHrefs).not.toContain("/contact-us");
    expect(headerHrefs).toContain("/");

    await act(async () => {
      root.unmount();
    });
  });

  it("renders all 4 official social media handles on the homepage and footer", async () => {
    const expectedHrefs = [
      "https://x.com/ljkitwing_offl",
      "https://www.youtube.com/channel/UCPv_o4d76xfTAxIXP34Inkg",
      "https://www.facebook.com/ljkitwingoffltamilnadu",
      "https://www.instagram.com/ljkitwing_offl_tn/",
    ];

    const { container: rootEl, root } = await renderRoute("/");
    const ctaHrefs = Array.from(rootEl.querySelectorAll(".home-cta__socials a")).map((a) =>
      a.getAttribute("href"),
    );
    const footerHrefs = Array.from(rootEl.querySelectorAll(".site-footer__socials a")).map((a) =>
      a.getAttribute("href"),
    );

    for (const href of expectedHrefs) {
      expect(ctaHrefs).toContain(href);
      expect(footerHrefs).toContain(href);
    }

    await act(async () => {
      root.unmount();
    });
  });

  it("renders Jose Charles Martin leadership page with Leader.JPG, quote, and 3 milestones", async () => {
    const portraitFile = path.resolve(process.cwd(), "public", "Leader.JPG");
    expect(fs.existsSync(portraitFile)).toBe(true);

    const { container: rootEl, root } = await renderRoute("/leadership");

    expect(rootEl.textContent).toContain("Jose Charles Martin (JCM)");
    expect(rootEl.textContent).toContain("From enterprise to public service");
    expect(rootEl.textContent).toContain("From Humble Roots to Global Enterprise");
    expect(rootEl.textContent).toContain("Leaving Business for Full-Time Public Service");
    expect(rootEl.textContent).toContain("Promises Proven Through Personal Action");
    expect(rootEl.textContent).toContain("I will give Puducherry a development like Singapore.");
    expect(rootEl.textContent).toContain("₹100 Crore");
    expect(rootEl.textContent).toContain("Canal restored");
    expect(rootEl.textContent).toContain("A model state");

    const portraitImg = rootEl.querySelector('.leadership-portrait img[src="/Leader.JPG"]');
    expect(portraitImg).not.toBeNull();

    const officialLink = rootEl.querySelector('a[href="https://ljkparty.com/"]');
    expect(officialLink).not.toBeNull();
    expect(officialLink?.getAttribute("target")).toBe("_blank");

    const secretaryImgFile = path.resolve(process.cwd(), "public", "nellai-jeeva.png");
    expect(fs.existsSync(secretaryImgFile)).toBe(true);

    expect(rootEl.textContent).toContain("GENERAL SECRETARY");
    expect(rootEl.textContent).toContain("நெல்லை ஜீவா");
    expect(rootEl.textContent).toContain("லட்சிய ஜனநாயகக் கட்சி தமிழ்நாடு பொதுச்செயலாளர்.");
    expect(rootEl.textContent).toContain("Statewide Organization");
    const secretaryImg = rootEl.querySelector('img[src="/nellai-jeeva.png"]');
    expect(secretaryImg).not.toBeNull();

    await act(async () => {
      root.unmount();
    });
  });
});
