import fs from "node:fs";
import path from "node:path";

import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { FlagCursor } from "@/components/flag-cursor";

function mockMatchMedia({
  finePointer,
  reducedMotion,
}: {
  finePointer: boolean;
  reducedMotion: boolean;
}) {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: (query: string) => ({
      matches:
        query === "(pointer: fine)"
          ? finePointer
          : query === "(prefers-reduced-motion: reduce)"
            ? reducedMotion
            : false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }),
  });
}

describe("FlagCursor", () => {
  let container: HTMLDivElement | null = null;

  beforeEach(() => {
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
    container?.remove();
    container = null;
    document.documentElement.classList.remove("flag-cursor-active");
  });

  it("references an existing Flag.eafb439314ecee14573d.png asset in public/", () => {
    const assetPath = path.resolve(process.cwd(), "public", "Flag.eafb439314ecee14573d.png");
    expect(fs.existsSync(assetPath)).toBe(true);
  });

  it("renders animated flag-color cursor dot and ring without an image", async () => {
    mockMatchMedia({ finePointer: true, reducedMotion: false });

    container = document.createElement("div");
    const mountNode = document.createElement("div");
    const link = document.createElement("a");
    link.href = "#test";
    link.textContent = "Join";
    const paragraph = document.createElement("p");
    paragraph.textContent = "Text";
    container.append(link, paragraph, mountNode);
    document.body.appendChild(container);

    const root = createRoot(mountNode);
    await act(async () => {
      root.render(<FlagCursor />);
    });

    expect(document.documentElement.classList.contains("flag-cursor-active")).toBe(true);
    expect(container.querySelector(".flag-cursor-root")).not.toBeNull();

    await act(async () => {
      link.dispatchEvent(
        new MouseEvent("mousemove", { bubbles: true, clientX: 120, clientY: 180 }),
      );
      link.dispatchEvent(new MouseEvent("mouseover", { bubbles: true }));
    });

    const dot = container.querySelector(".flag-cursor-dot") as HTMLDivElement | null;
    const ring = container.querySelector(".flag-cursor-ring") as HTMLDivElement | null;
    expect(dot).not.toBeNull();
    expect(ring).not.toBeNull();
    expect(dot?.style.left).toBe("120px");
    expect(dot?.style.top).toBe("180px");
    expect(ring?.style.left).toBe("120px");
    expect(ring?.style.top).toBe("180px");
    expect(dot?.style.backgroundImage).toBe("");
    expect(ring?.style.backgroundImage).toBe("");
    expect(dot?.classList.contains("hovering")).toBe(true);
    expect(ring?.classList.contains("hovering")).toBe(true);
    expect(container.querySelectorAll(".flag-cursor-trail")).toHaveLength(0);
    expect(container.querySelectorAll(".flag-cursor-dot")).toHaveLength(1);
    expect(container.querySelectorAll(".flag-cursor-ring")).toHaveLength(1);

    await act(async () => {
      paragraph.dispatchEvent(new MouseEvent("mouseover", { bubbles: true }));
    });
    expect(dot?.classList.contains("normal")).toBe(true);
    expect(dot?.classList.contains("hovering")).toBe(false);
    expect(ring?.classList.contains("normal")).toBe(true);
    expect(ring?.classList.contains("hovering")).toBe(false);

    await act(async () => {
      link.dispatchEvent(
        new MouseEvent("mousedown", { bubbles: true, clientX: 150, clientY: 210 }),
      );
    });

    expect(dot?.classList.contains("clicking")).toBe(true);
    expect(ring?.classList.contains("clicking")).toBe(true);
    expect(container.querySelectorAll(".flag-cursor-particle")).toHaveLength(0);
    expect(container.querySelectorAll(".flag-cursor-trail")).toHaveLength(0);

    await act(async () => {
      vi.advanceTimersByTime(320);
    });
    expect(dot?.classList.contains("clicking")).toBe(false);
    expect(ring?.classList.contains("clicking")).toBe(false);

    await act(async () => {
      root.unmount();
    });
    expect(document.documentElement.classList.contains("flag-cursor-active")).toBe(false);
  });

  it("stays disabled when prefers-reduced-motion is enabled", async () => {
    mockMatchMedia({ finePointer: true, reducedMotion: true });
    container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);

    await act(async () => {
      root.render(<FlagCursor />);
    });

    expect(container.querySelector(".flag-cursor-root")).toBeNull();
    expect(document.documentElement.classList.contains("flag-cursor-active")).toBe(false);

    await act(async () => {
      root.unmount();
    });
  });
});
