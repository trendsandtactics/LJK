import { useEffect, useRef, useState } from "react";

function resolveHoverInteractive(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) {
    return false;
  }
  return Boolean(
    target.tagName === "BUTTON" ||
    target.tagName === "A" ||
    target.classList.contains("hover3d") ||
    target.closest("button") ||
    target.closest("a") ||
    target.closest(".hover3d"),
  );
}

/**
 * Custom animated flag-color cursor using the LJK flag palette
 * (deep blue, gold, red, and white) with hover and click feedback.
 */
export function FlagCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [hasPointer, setHasPointer] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const clickTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return;
    }

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReducedMotion(motionQuery.matches);
    syncMotion();

    motionQuery.addEventListener("change", syncMotion);
    return () => motionQuery.removeEventListener("change", syncMotion);
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      document.documentElement.classList.remove("flag-cursor-active");
      return;
    }

    const isFinePointer =
      typeof window.matchMedia === "function" && window.matchMedia("(pointer: fine)").matches;
    if (isFinePointer) {
      document.documentElement.classList.add("flag-cursor-active");
    }

    const handleMouseMove = (e: MouseEvent) => {
      setHasPointer(true);
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseDown = (e: MouseEvent) => {
      setHasPointer(true);
      setIsClicking(true);
      setPosition({ x: e.clientX, y: e.clientY });

      if (clickTimerRef.current) {
        clearTimeout(clickTimerRef.current);
      }
      clickTimerRef.current = setTimeout(() => {
        setIsClicking(false);
      }, 300);
    };

    const handleMouseUp = () => {
      setIsClicking(false);
    };

    const handleMouseOver = (e: MouseEvent) => {
      setIsHovering(resolveHoverInteractive(e.target));
    };

    const handleMouseLeave = () => {
      setHasPointer(false);
    };

    const handleTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (!touch) return;
      setHasPointer(true);
      setPosition({ x: touch.clientX, y: touch.clientY });
    };

    const handleTouchStart = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (!touch) return;
      setHasPointer(true);
      setIsClicking(true);
      setPosition({ x: touch.clientX, y: touch.clientY });
    };

    const handleTouchEnd = () => {
      setIsClicking(false);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    window.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseleave", handleMouseLeave);

    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchend", handleTouchEnd);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseleave", handleMouseLeave);

      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);

      if (clickTimerRef.current) {
        clearTimeout(clickTimerRef.current);
        clickTimerRef.current = null;
      }
      document.documentElement.classList.remove("flag-cursor-active");
    };
  }, [reducedMotion]);

  if (reducedMotion) {
    return null;
  }

  return (
    <div className="flag-cursor-root" aria-hidden="true">
      {hasPointer && (
        <>
          <div
            className={`flag-cursor-ring ${isHovering ? "hovering" : "normal"} ${isClicking ? "clicking" : ""}`}
            style={{
              left: `${position.x}px`,
              top: `${position.y}px`,
            }}
          />
          <div
            className={`flag-cursor-dot ${isHovering ? "hovering" : "normal"} ${isClicking ? "clicking" : ""}`}
            style={{
              left: `${position.x}px`,
              top: `${position.y}px`,
            }}
          />
        </>
      )}
    </div>
  );
}

export default FlagCursor;
