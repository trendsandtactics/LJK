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

  it("does not render the Leaders Who Inspire Us section on the homepage or About Us page", async () => {
    for (const routePath of ["/", "/about-us"] as const) {
      const { container: rootEl, root } = await renderRoute(routePath);
      expect(rootEl.querySelector(".leaders-section")).toBeNull();
      expect(rootEl.textContent).not.toContain("Leaders Who Inspire Us");

      await act(async () => {
        root.unmount();
      });
      rootEl.remove();
      container = null;
    }
  });

  it("renders all 5 bilingual mission goals on the homepage", async () => {
    const { container: rootEl, root } = await renderRoute("/");
    const missionGoals = contentPages["/mission-vision"].sections[2]?.listItems ?? [];
    expect(missionGoals).toHaveLength(5);

    for (const goal of missionGoals) {
      expect(rootEl.textContent).toContain(goal.en);
    }

    const tamilButton = Array.from(rootEl.querySelectorAll("button")).find(
      (btn) => btn.textContent?.trim() === "தமிழ்",
    );
    await act(async () => {
      tamilButton?.click();
    });

    expect(rootEl.textContent).toContain("எங்களது இலக்கு");
    for (const goal of missionGoals) {
      expect(rootEl.textContent).toContain(goal.ta);
    }

    await act(async () => {
      root.unmount();
    });
  });

  it("renders responsive desktop and mobile banner images with a Join the IT Wing button", async () => {
    const mobileBannerFile = path.resolve(
      process.cwd(),
      "public",
      "Ljktamilnaduhomebanner-mobile.png",
    );
    expect(fs.existsSync(mobileBannerFile)).toBe(true);

    const { container: rootEl, root } = await renderRoute("/");
    const slides = Array.from(rootEl.querySelectorAll(".home-banner__slide"));

    expect(slides).toHaveLength(1);
    for (const slide of slides) {
      expect(slide.querySelectorAll("img")).toHaveLength(1);
      const source = slide.querySelector("picture source");
      expect(source?.getAttribute("media")).toBe("(max-width: 767px)");
      expect(source?.getAttribute("srcset")).toBe("/Ljktamilnaduhomebanner-mobile.png");
      expect(slide.querySelector("picture img")?.getAttribute("src")).toBe(
        "/Ljktamilnaduhomebanner.png",
      );
    }

    const joinBtn = rootEl.querySelector(".home-banner__join-btn") as HTMLAnchorElement | null;
    expect(joinBtn).not.toBeNull();
    expect(joinBtn?.getAttribute("href")).toBe("/join-it-wing");
    expect(joinBtn?.textContent).toContain("Join the IT Wing");

    expect(rootEl.querySelector(".home-banner__controls")).toBeNull();
    expect(rootEl.querySelector(".home-quick-links")).toBeNull();
    expect(rootEl.querySelector(".home-banner__slogan")).toBeNull();
    expect(rootEl.querySelector(".home-banner__vignette")).toBeNull();
    expect(rootEl.querySelector(".home-banner__panel-wrap")).toBeNull();
    expect(rootEl.querySelector(".home-banner__content")).toBeNull();

    await act(async () => {
      root.unmount();
    });
  });

  it("renders Flag.eafb439314ecee14573d.png in the header and footer and ljk_logo.webp as favicon", async () => {
    const headerFooterLogoFile = path.resolve(
      process.cwd(),
      "public",
      "Flag.eafb439314ecee14573d.png",
    );
    const faviconFile = path.resolve(process.cwd(), "public", "ljk_logo.webp");
    expect(fs.existsSync(headerFooterLogoFile)).toBe(true);
    expect(fs.existsSync(faviconFile)).toBe(true);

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
    expect(headerLogo?.getAttribute("src")).toBe("/Flag.eafb439314ecee14573d.png");
    expect(footerLogo).not.toBeNull();
    expect(footerLogo?.getAttribute("src")).toBe("/Flag.eafb439314ecee14573d.png");

    await act(async () => {
      root.unmount();
    });
  });

  it("renders Latchiya Jananayaka Katchi first and IT Wing · Tamil Nadu below in the header", async () => {
    const { container: rootEl, root } = await renderRoute("/");
    const brandText = rootEl.querySelector(".site-header .brand__text");
    expect(brandText?.querySelector("strong")?.textContent).toBe("Latchiya Jananayaka Katchi");
    expect(brandText?.querySelector("small")?.textContent).toBe("IT Wing · Tamil Nadu");

    const tamilButton = Array.from(
      rootEl.querySelectorAll(".site-header__tools .language-toggle button"),
    ).find((button) => button.textContent?.trim() === "தமிழ்") as HTMLButtonElement | undefined;
    expect(tamilButton).toBeDefined();

    await act(async () => {
      tamilButton?.click();
    });

    expect(brandText?.querySelector("strong")?.textContent).toBe("லட்சிய ஜனநாயகக் கட்சி");
    expect(brandText?.querySelector("small")?.textContent).toBe("தகவல் தொழில்நுட்ப அணி · தமிழ்நாடு");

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

  it("renders streamlined leadership page with title banner, state leadership, and 3 promises", async () => {
    const { container: rootEl, root } = await renderRoute("/leadership");

    const h1 = rootEl.querySelector("h1");
    expect(h1?.textContent).toBe("Leadership");

    // Home breadcrumb link and removed sections must not render
    expect(rootEl.querySelector('nav[aria-label="Breadcrumb"]')).toBeNull();
    expect(rootEl.querySelector(".join-breadcrumb-bar")).toBeNull();
    expect(rootEl.querySelector(".leadership-overview")).toBeNull();
    expect(rootEl.querySelector("#leader-journey")).toBeNull();
    expect(rootEl.querySelector(".home-cta")).toBeNull();

    // State leadership appears before Promises/milestones
    const stateEl = rootEl.querySelector("#leader-secretary");
    const milestonesEl = rootEl.querySelector("#leader-milestones");
    expect(stateEl).not.toBeNull();
    expect(milestonesEl).not.toBeNull();
    expect(
      Boolean(
        stateEl &&
        milestonesEl &&
        stateEl.compareDocumentPosition(milestonesEl) & Node.DOCUMENT_POSITION_FOLLOWING,
      ),
    ).toBe(true);

    expect(rootEl.textContent).toContain("₹100 Crore");
    expect(rootEl.textContent).toContain("Canal restored");
    expect(rootEl.textContent).toContain("A model state");

    const nellaiFile = path.resolve(process.cwd(), "public", "Nellai jeeva ljk.JPG");
    const krishnaFile = path.resolve(process.cwd(), "public", "Krishna LJK.JPG");
    expect(fs.existsSync(nellaiFile)).toBe(true);
    expect(fs.existsSync(krishnaFile)).toBe(true);

    expect(rootEl.textContent).toContain("GENERAL SECRETARY");
    expect(rootEl.textContent).toContain("Nellai Jeeva (Jeeva Gurusamy)");
    expect(rootEl.textContent).toContain("லட்சிய ஜனநாயகக் கட்சி தமிழ்நாடு பொதுச்செயலாளர்.");
    expect(rootEl.textContent).toContain("National Engineering College");
    expect(rootEl.querySelector(`img[src="${encodeURI("/Nellai jeeva ljk.JPG")}"]`)).not.toBeNull();

    expect(rootEl.textContent).toContain("Krishnaaraj");
    expect(rootEl.textContent).not.toContain("Krishna LJK");
    expect(rootEl.textContent).toContain("STATE SECRETARY – IT WING");
    expect(rootEl.textContent).not.toContain("Deeds, Not Just Words");
    expect(rootEl.textContent).toContain("July 2026");
    expect(rootEl.querySelector(`img[src="${encodeURI("/Krishna LJK.JPG")}"]`)).not.toBeNull();

    await act(async () => {
      root.unmount();
    });
  });

  it("renders State & IT Wing leadership cards with studio photos on the homepage", async () => {
    const { container: rootEl, root } = await renderRoute("/");
    expect(rootEl.textContent).toContain("Nellai Jeeva (Jeeva Gurusamy)");
    expect(rootEl.textContent).toContain("Krishnaaraj");
    expect(rootEl.textContent).not.toContain("Deeds, Not Just Words");
    expect(
      rootEl.querySelector(`img[src="${encodeURI("/Nellai jeeva ljk.JPG")}"]`),
    ).not.toBeNull();
    expect(
      rootEl.querySelector(`img[src="${encodeURI("/Krishna LJK.JPG")}"]`),
    ).not.toBeNull();

    await act(async () => {
      root.unmount();
    });
  });
});
