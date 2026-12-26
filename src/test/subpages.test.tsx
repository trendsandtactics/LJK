import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createMemoryHistory, createRouter, RouterProvider } from "@tanstack/react-router";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { contentPages, type PageKey } from "@/data/website-content";
import { routeTree } from "@/routeTree.gen";

const subpages: PageKey[] = [
  "/about-us",
  "/ideology",
  "/leadership",
  "/mission-vision",
  "/activities",
  "/join-it-wing",
  "/digital-connect",
];

describe("Subpages bilingual rendering and accessibility", () => {
  let container: HTMLDivElement | null = null;

  beforeEach(() => {
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
  });

  afterEach(() => {
    container?.remove();
    container = null;
  });

  async function renderSubpage(routePath: PageKey) {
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

  it.each(subpages)(
    "renders %s with clean title-and-content banner, accessible menu toggle, and Tamil switching",
    async (routePath) => {
      const { container: rootEl, root } = await renderSubpage(routePath);
      const page = contentPages[routePath];

      const h1 = rootEl.querySelector("h1");
      expect(h1).not.toBeNull();
      expect(h1?.textContent?.trim().length).toBeGreaterThan(0);

      const banner = rootEl.querySelector("main > header");
      expect(banner).not.toBeNull();
      expect(banner?.querySelectorAll("a")).toHaveLength(0);
      expect(banner?.querySelector(".subpage-hero__aside")).toBeNull();
      expect(banner?.querySelector(".subpage-hero__highlights")).toBeNull();
      expect(banner?.querySelector(".subpage-hero__actions")).toBeNull();

      const menuBtn = rootEl.querySelector(".mobile-menu-toggle");
      expect(menuBtn?.getAttribute("aria-controls")).toBe("main-nav");
      expect(rootEl.querySelector("#main-nav")).not.toBeNull();
      expect(rootEl.querySelector("#main-nav .site-nav__language .language-toggle")).not.toBeNull();
      expect(rootEl.querySelector(".site-header__tools .language-toggle")).not.toBeNull();

      if (routePath !== "/leadership") {
        expect(rootEl.textContent).toContain(page.title.en);
      }

      const tamilBtn = Array.from(rootEl.querySelectorAll("button")).find(
        (btn) => btn.textContent?.trim() === "தமிழ்",
      );
      expect(tamilBtn).toBeDefined();

      await act(async () => {
        tamilBtn?.click();
      });

      expect(rootEl.querySelector("main")?.getAttribute("lang")).toBe("ta");
      if (routePath !== "/leadership") {
        expect(rootEl.textContent).toContain(page.title.ta);
      }

      await act(async () => {
        root.unmount();
      });
    },
  );

  it("renders Self Profile Form directly on /join-it-wing without breadcrumb, office-use box, or extra sections", async () => {
    const { container: rootEl, root } = await renderSubpage("/join-it-wing");

    // Home breadcrumb link, intro guide, areas card, CTA, progress jump bar, and office-use box removed
    expect(rootEl.querySelector('nav[aria-label="Breadcrumb"]')).toBeNull();
    expect(rootEl.querySelector(".join-breadcrumb-bar")).toBeNull();
    expect(rootEl.querySelector(".join-guide-card")).toBeNull();
    expect(rootEl.querySelector(".join-areas-card")).toBeNull();
    expect(rootEl.querySelector(".subpage-cta")).toBeNull();
    expect(rootEl.querySelector(".profile-progress-bar")).toBeNull();
    expect(rootEl.querySelector(".office-use-box")).toBeNull();

    expect(rootEl.textContent).toContain("சுய விவரப் படிவம்");
    expect(rootEl.textContent).toContain("SELF PROFILE FORM");
    expect(rootEl.textContent).toContain("LAKSHIYA JANANAYAKA KATCHI – TAMIL NADU IT WING");
    expect(rootEl.textContent).toContain("Applicant Photograph");
    expect(rootEl.textContent).toContain("PERSONAL DETAILS");
    expect(rootEl.textContent).toContain("PARTY & ORGANISATIONAL DETAILS");
    expect(rootEl.textContent).toContain("ADDRESS DETAILS");
    expect(rootEl.textContent).toContain("SOCIAL MEDIA DETAILS");
    expect(rootEl.textContent).toContain("SKILLS & CONTRIBUTION");
    expect(rootEl.textContent).toContain("DECLARATION");
    expect(rootEl.textContent).not.toContain("FOR OFFICE USE ONLY");
    expect(rootEl.textContent).not.toContain("Authorised Signature");

    const requiredIds = [
      "applicantPhoto",
      "fullName",
      "fatherOrHusbandName",
      "gender",
      "age",
      "dateOfBirth",
      "education",
      "profession",
      "mobileNumber",
      "whatsappNumber",
      "emailAddress",
      "positionApplying",
      "currentPosition",
      "district",
      "unionTownArea",
      "constituency",
      "zoneWard",
      "politicalExperience",
      "itWingExperience",
      "residentialAddress",
      "addressArea",
      "addressCity",
      "addressDistrict",
      "pinCode",
      "socialInstagram",
      "socialFacebook",
      "socialX",
      "socialYoutube",
      "socialOther",
      "contribution",
      "declarationDate",
      "declarationPlace",
      "applicantSignature",
    ];
    for (const id of requiredIds) {
      expect(rootEl.querySelector(`#${id}`), `Missing field #${id}`).not.toBeNull();
    }

    const checkbox = rootEl.querySelector(
      'input[type="checkbox"][name="interest"][value="Graphic Design"]',
    ) as HTMLInputElement | null;
    expect(checkbox).not.toBeNull();

    await act(async () => {
      checkbox?.click();
    });

    expect(checkbox?.checked).toBe(true);
    expect(rootEl.textContent).toContain("1 selected");

    const otherCheckbox = rootEl.querySelector(
      'input[type="checkbox"][name="interest"][value="Other"]',
    ) as HTMLInputElement | null;
    expect(otherCheckbox).not.toBeNull();

    await act(async () => {
      otherCheckbox?.click();
    });

    expect(rootEl.querySelector("#otherSkill")).not.toBeNull();

    await act(async () => {
      root.unmount();
    });
  });

  it("renders all official social links and ljkparty.com on /digital-connect", async () => {
    const { container: rootEl, root } = await renderSubpage("/digital-connect");

    expect(rootEl.querySelectorAll(".channel-card")).toHaveLength(5);
    expect(rootEl.querySelector('a[href="https://ljkparty.com/"]')).not.toBeNull();
    expect(rootEl.querySelector('a[href="https://x.com/ljkitwing_offl"]')).not.toBeNull();
    expect(
      rootEl.querySelector('a[href="https://www.instagram.com/ljkitwing_offl_tn/"]'),
    ).not.toBeNull();

    const copyBtn = rootEl.querySelector(".channel-copy-btn") as HTMLButtonElement | null;
    expect(copyBtn).not.toBeNull();

    await act(async () => {
      copyBtn?.click();
    });

    expect(copyBtn?.textContent).toContain("Copied");

    await act(async () => {
      root.unmount();
    });
  });

  it("renders all 5 bilingual mission goals on /mission-vision", async () => {
    const { container: rootEl, root } = await renderSubpage("/mission-vision");
    const missionGoals = contentPages["/mission-vision"].sections[2]?.listItems ?? [];
    expect(missionGoals).toHaveLength(5);

    for (const goal of missionGoals) {
      expect(rootEl.textContent).toContain(goal.en);
    }

    const tamilBtn = Array.from(rootEl.querySelectorAll("button")).find(
      (btn) => btn.textContent?.trim() === "தமிழ்",
    );
    await act(async () => {
      tamilBtn?.click();
    });

    expect(rootEl.textContent).toContain("எங்களது இலக்கு");
    for (const goal of missionGoals) {
      expect(rootEl.textContent).toContain(goal.ta);
    }

    await act(async () => {
      root.unmount();
    });
  });
});
