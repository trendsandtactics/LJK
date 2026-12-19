import { useEffect, useRef, useState } from "react";

const FLAG_IMAGE_URL = "/Flag.eafb439314ecee14573d.png";
const MAX_TRAILS = 32;
const MAX_PARTICLES = 40;

interface Particle {
  x: number;
  y: number;
  size: number;
  opacity: number;
  angle: number;
  speed: number;
  rotation: number;
  rotationSpeed: number;
}

interface FlagTrail {
  x: number;
  y: number;
  opacity: number;
  scale: number;
  rotation: number;
  rotationSpeed: number;
  swayFactor: number;
  swayOffset: number;
}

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
 * Custom animated flag cursor with interactive hover scaling, click particle
 * bursts, and swaying floating flag trails using Flag.eafb439314ecee14573d.png.
 */
export function FlagCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [hasPointer, setHasPointer] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [trails, setTrails] = useState<FlagTrail[]>([]);
  const [reducedMotion, setReducedMotion] = useState(false);

  const lastPositionRef = useRef({ x: 0, y: 0 });
  const trailTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const clickTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mouseSpeedRef = useRef({ x: 0, y: 0 });
  const timeRef = useRef(0);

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

  const addTrail = (x: number, y: number, isBackground = false) => {
    const newTrail: FlagTrail = {
      x,
      y,
      opacity: isBackground ? 0.22 : 0.72,
      scale: isBackground ? 0.3 + Math.random() * 0.3 : 0.5 + Math.random() * 0.4,
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 4,
      swayFactor: 0.5 + Math.random() * 1.5,
      swayOffset: Math.random() * Math.PI * 2,
    };

    setTrails((prev) => [...prev.slice(-(MAX_TRAILS - 1)), newTrail]);
  };

  const createBurstParticles = (x: number, y: number) => {
    const newParticles: Particle[] = [];
    for (let i = 0; i < 8; i++) {
      newParticles.push({
        x,
        y,
        size: Math.random() * 18 + 12,
        opacity: 0.92,
        angle: ((Math.PI * 2) / 8) * i + Math.random() * 0.5,
        speed: 2 + Math.random() * 3,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.2,
      });
    }

    setParticles((prev) => [...prev.slice(-(MAX_PARTICLES - 8)), ...newParticles]);
  };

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
      mouseSpeedRef.current = {
        x: e.clientX - lastPositionRef.current.x,
        y: e.clientY - lastPositionRef.current.y,
      };

      lastPositionRef.current = { x: e.clientX, y: e.clientY };
      setHasPointer(true);
      setPosition({ x: e.clientX, y: e.clientY });

      const speed = Math.hypot(mouseSpeedRef.current.x, mouseSpeedRef.current.y);
      if (speed > 5 && Math.random() > 0.7) {
        addTrail(e.clientX, e.clientY);
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      setHasPointer(true);
      setIsClicking(true);
      setPosition({ x: e.clientX, y: e.clientY });
      createBurstParticles(e.clientX, e.clientY);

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

      mouseSpeedRef.current = {
        x: touch.clientX - lastPositionRef.current.x,
        y: touch.clientY - lastPositionRef.current.y,
      };

      lastPositionRef.current = { x: touch.clientX, y: touch.clientY };
      setHasPointer(true);
      setPosition({ x: touch.clientX, y: touch.clientY });

      const speed = Math.hypot(mouseSpeedRef.current.x, mouseSpeedRef.current.y);
      if (speed > 5 && Math.random() > 0.7) {
        addTrail(touch.clientX, touch.clientY);
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (!touch) return;
      setHasPointer(true);
      setIsClicking(true);
      createBurstParticles(touch.clientX, touch.clientY);
      lastPositionRef.current = { x: touch.clientX, y: touch.clientY };
      setPosition({ x: touch.clientX, y: touch.clientY });
    };

    const handleTouchEnd = () => {
      setIsClicking(false);
    };

    if (trailTimerRef.current === null) {
      trailTimerRef.current = setInterval(() => {
        if (Math.random() > 0.85) {
          addTrail(Math.random() * window.innerWidth, Math.random() * window.innerHeight, true);
        }
      }, 1200);
    }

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

      if (trailTimerRef.current) {
        clearInterval(trailTimerRef.current);
        trailTimerRef.current = null;
      }
      if (clickTimerRef.current) {
        clearTimeout(clickTimerRef.current);
        clickTimerRef.current = null;
      }
      document.documentElement.classList.remove("flag-cursor-active");
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (particles.length === 0) return;

    const animationId = requestAnimationFrame(() => {
      setParticles((prevParticles) =>
        prevParticles
          .map((particle) => ({
            ...particle,
            x: particle.x + Math.cos(particle.angle) * particle.speed,
            y: particle.y + Math.sin(particle.angle) * particle.speed,
            opacity: particle.opacity - 0.015,
            size: particle.size - 0.15,
            rotation: particle.rotation + particle.rotationSpeed,
            speed: particle.speed * 0.98,
          }))
          .filter((particle) => particle.opacity > 0 && particle.size > 0),
      );
    });

    return () => cancelAnimationFrame(animationId);
  }, [particles]);

  useEffect(() => {
    if (trails.length === 0) return;

    const animationId = requestAnimationFrame(() => {
      timeRef.current += 0.01;

      setTrails((prevTrails) =>
        prevTrails
          .map((trail) => {
            const sway = Math.sin(timeRef.current * trail.swayFactor + trail.swayOffset) * 0.7;

            return {
              ...trail,
              x: trail.x + sway,
              y: trail.y - 0.7,
              opacity: trail.opacity - 0.008,
              rotation: trail.rotation + trail.rotationSpeed,
            };
          })
          .filter((trail) => trail.opacity > 0),
      );
    });

    return () => cancelAnimationFrame(animationId);
  }, [trails]);

  if (reducedMotion) {
    return null;
  }

  return (
    <div className="flag-cursor-root" aria-hidden="true">
      {hasPointer && (
        <div
          className={`flag-cursor-dot ${isHovering ? "hovering" : "normal"} ${isClicking ? "clicking" : ""}`}
          style={{
            left: `${position.x}px`,
            top: `${position.y}px`,
            backgroundImage: `url('${FLAG_IMAGE_URL}')`,
          }}
        />
      )}

      {particles.map((particle, index) => (
        <div
          key={`particle-${index}`}
          className="flag-cursor-particle"
          style={{
            left: `${particle.x}px`,
            top: `${particle.y}px`,
            width: `${particle.size * 1.3}px`,
            height: `${particle.size * 1.3}px`,
            opacity: particle.opacity,
            backgroundImage: `url('${FLAG_IMAGE_URL}')`,
            transform: `translate(-50%, -50%) rotate(${particle.rotation}rad)`,
          }}
        />
      ))}

      {trails.map((trail, index) => (
        <div
          key={`trail-${index}`}
          className="flag-cursor-trail"
          style={{
            left: `${trail.x}px`,
            top: `${trail.y}px`,
            width: `${32 * trail.scale}px`,
            height: `${32 * trail.scale}px`,
            opacity: trail.opacity,
            backgroundImage: `url('${FLAG_IMAGE_URL}')`,
            transform: `translate(-50%, -50%) rotate(${trail.rotation}deg)`,
          }}
        />
      ))}
    </div>
  );
}

export default FlagCursor;
