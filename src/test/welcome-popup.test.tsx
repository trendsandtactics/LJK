import fs from "node:fs";
import path from "node:path";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createMemoryHistory, createRouter, RouterProvider } from "@tanstack/react-router";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

describe("Welcome popup", () => {
  let container: HTMLDivElement | null = null;

  beforeEach(() => {
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
    document.body.style.overflow = "";
  });

  afterEach(() => {
    container?.remove();
    container = null;
    document.body.style.overflow = "";
  });

  async function renderApp(initialPath = "/") {
    const queryClient = new QueryClient();
    const router = createRouter({
      routeTree,
      history: createMemoryHistory({ initialEntries: [initialPath] }),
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

    return { container, root, router };
  }

  it("references existing mobile and desktop poster assets in public/", () => {
    const mobileFile = path.resolve(
      process.cwd(),
      "public",
      "Triumphant Portrait with Tamil Quote.png",
    );
    const desktopFile = path.resolve(
      process.cwd(),
      "public",
      "Tamil Visionary Leadership Poster.png",
    );

    expect(fs.existsSync(mobileFile)).toBe(true);
    expect(fs.existsSync(desktopFile)).toBe(true);
  });

  it("shows responsive popup images on entry and closes when Open App is clicked", async () => {
    const { container: rootEl, root, router } = await renderApp("/");

    const dialog = rootEl.querySelector('.welcome-popup[role="dialog"][aria-modal="true"]');
    expect(dialog).not.toBeNull();
    expect(document.body.style.overflow).toBe("hidden");

    const source = dialog?.querySelector("picture source");
    expect(source?.getAttribute("media")).toBe("(max-width: 767px)");
    expect(source?.getAttribute("srcset")).toBe(
      encodeURI("/Triumphant Portrait with Tamil Quote.png"),
    );

    const img = dialog?.querySelector("picture img");
    expect(img?.getAttribute("src")).toBe(encodeURI("/Tamil Visionary Leadership Poster.png"));

    const openBtn = dialog?.querySelector(".welcome-popup__cta") as HTMLButtonElement | null;
    expect(openBtn).not.toBeNull();
    expect(openBtn?.textContent).toContain("Open App");

    await act(async () => {
      openBtn?.click();
    });

    expect(rootEl.querySelector(".welcome-popup")).toBeNull();
    expect(document.body.style.overflow).toBe("");

    await act(async () => {
      await router.navigate({ to: "/about-us" });
    });

    expect(rootEl.querySelector(".welcome-popup")).toBeNull();

    await act(async () => {
      root.unmount();
    });
  });

  it("closes when Escape is pressed or the close button is clicked", async () => {
    const first = await renderApp("/");
    expect(first.container.querySelector(".welcome-popup")).not.toBeNull();

    await act(async () => {
      window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    });

    expect(first.container.querySelector(".welcome-popup")).toBeNull();
    await act(async () => {
      first.root.unmount();
    });
    first.container.remove();
    container = null;

    const second = await renderApp("/about-us");
    const closeBtn = second.container.querySelector(
      ".welcome-popup__close",
    ) as HTMLButtonElement | null;
    expect(closeBtn).not.toBeNull();

    await act(async () => {
      closeBtn?.click();
    });

    expect(second.container.querySelector(".welcome-popup")).toBeNull();
    await act(async () => {
      second.root.unmount();
    });
  });
});
