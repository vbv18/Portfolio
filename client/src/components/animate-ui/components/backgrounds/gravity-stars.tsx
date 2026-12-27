/**
 * Gravity Stars background, adapted from Animate UI
 * https://animate-ui.com/docs/components/backgrounds/gravity-stars
 *
 * Changes from the registry version:
 * - listens on `window`, so it reacts while sitting behind the page content
 * - links nearby stars, and a click sends a ripple through them
 * - draws glows as a second circle, not `shadowBlur`, which is slow per frame
 * - runs at the same speed on any refresh rate
 * - draws one still frame when paused or when reduced motion is requested
 */
import { useEffect, useRef, type ComponentProps } from "react";
import { cn } from "@/lib/utils";

type GravityStarsProps = {
  /** Upper limit; smaller screens get fewer stars. */
  starsCount?: number;
  starsSize?: number;
  movementSpeed?: number;
  mouseInfluence?: number;
  gravityStrength?: number;
  linkDistance?: number;
  /** Two CSS colors, used for the stars in turn. */
  colors: readonly [string, string];
  paused?: boolean;
} & ComponentProps<"div">;

type Star = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  tone: 0 | 1;
  glow: number;
};

type Ripple = { x: number; y: number; age: number };

const MAX_SPEED = 6;
const RIPPLE_RADIUS = 260;
const RIPPLE_MS = 700;
const AREA_PER_STAR = 15_000;
const INTERACTIVE = "a, button, input, textarea, label, [role='dialog']";

/** Speed (px per frame) a click adds to a star `distance` px away. */
function rippleForce(distance: number): number {
  // Squared, so nearby stars pop outward while distant ones barely stir.
  const closeness = Math.max(0, 1 - distance / RIPPLE_RADIUS);
  return 5 * closeness ** 2;
}

function createStar(w: number, h: number, size: number, speed: number): Star {
  const angle = Math.random() * Math.PI * 2;
  const v = speed * (0.5 + Math.random() * 0.5);
  return {
    x: Math.random() * w,
    y: Math.random() * h,
    vx: Math.cos(angle) * v,
    vy: Math.sin(angle) * v,
    size: Math.random() * size + 1,
    tone: Math.random() < 0.35 ? 1 : 0,
    glow: 0,
  };
}

export function GravityStarsBackground({
  starsCount = 90,
  starsSize = 1.6,
  movementSpeed = 0.3,
  mouseInfluence = 180,
  gravityStrength = 0.04,
  linkDistance = 120,
  colors,
  paused = false,
  className,
  ...props
}: GravityStarsProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const starsRef = useRef<Star[]>([]);
  const [primary, secondary] = colors;

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const stars = starsRef.current;
    const tones = [primary, secondary];
    const ripples: Ripple[] = [];
    let pointer: { x: number; y: number } | null = null;
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;
    let dim = 1;

    // Stars stay bright behind the hero and fade back behind denser text.
    const targetDim = () => (window.scrollY < height * 0.6 ? 1 : 0.5);

    const update = (step: number) => {
      for (const s of stars) {
        let pull = 0;
        if (pointer) {
          const dx = pointer.x - s.x;
          const dy = pointer.y - s.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 0 && dist < mouseInfluence) {
            pull = 1 - dist / mouseInfluence;
            s.vx += (dx / dist) * pull * gravityStrength * step;
            s.vy += (dy / dist) * pull * gravityStrength * step;
          }
        }
        s.glow += (pull - s.glow) * Math.min(1, 0.12 * step);

        // Ease back to cruising speed after a pull or a ripple.
        const speed = Math.hypot(s.vx, s.vy);
        if (speed > movementSpeed) {
          const next = Math.min(MAX_SPEED, speed) * 0.97 ** step;
          s.vx *= next / speed;
          s.vy *= next / speed;
        }

        s.x = (s.x + s.vx * step + width) % width;
        s.y = (s.y + s.vy * step + height) % height;
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.lineWidth = 1;

      for (let i = 0; i < stars.length; i++) {
        const a = stars[i];
        for (let j = i + 1; j < stars.length; j++) {
          const b = stars[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist > linkDistance) continue;
          const near = Math.max(a.glow, b.glow);
          ctx.globalAlpha =
            (1 - dist / linkDistance) * (0.14 + near * 0.5) * dim;
          ctx.strokeStyle = tones[a.tone];
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      for (const s of stars) {
        ctx.fillStyle = tones[s.tone];
        ctx.globalAlpha = (0.08 + s.glow * 0.16) * dim;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * (3 + s.glow * 2), 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = (0.5 + s.glow * 0.5) * dim;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
      }

      for (const r of ripples) {
        const progress = r.age / RIPPLE_MS;
        ctx.globalAlpha = (1 - progress) * 0.4 * dim;
        ctx.strokeStyle = tones[1];
        ctx.beginPath();
        ctx.arc(r.x, r.y, RIPPLE_RADIUS * progress, 0, Math.PI * 2);
        ctx.stroke();
      }
    };

    const resize = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;
      // Keep the pattern in place when only the size changes.
      for (const s of stars) {
        if (width) s.x *= w / width;
        if (height) s.y *= h / height;
        s.x %= w;
        s.y %= h;
      }
      width = w;
      height = h;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(starsCount, Math.round((w * h) / AREA_PER_STAR));
      stars.length = Math.min(stars.length, count);
      while (stars.length < count) {
        stars.push(createStar(w, h, starsSize, movementSpeed));
      }
      draw();
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    if (paused) dim = 0.6;
    resize();

    if (paused) return () => observer.disconnect();

    const tick = (now: number) => {
      const elapsed = last ? Math.min(now - last, 50) : 16.7;
      last = now;
      for (const r of ripples) r.age += elapsed;
      while (ripples.length && ripples[0].age >= RIPPLE_MS) ripples.shift();
      dim += (targetDim() - dim) * 0.06;
      update(elapsed / 16.7);
      draw();
      frame = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      pointer = { x: e.clientX, y: e.clientY };
    };
    const onLeave = () => {
      pointer = null;
    };
    const onTouchEnd = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") pointer = null;
    };
    const onClick = (e: MouseEvent) => {
      // Keyboard "clicks" have no position; controls keep their own feedback.
      if (e.detail === 0) return;
      if (e.target instanceof Element && e.target.closest(INTERACTIVE)) return;
      ripples.push({ x: e.clientX, y: e.clientY, age: 0 });
      for (const s of stars) {
        const dx = s.x - e.clientX;
        const dy = s.y - e.clientY;
        const dist = Math.hypot(dx, dy) || 1;
        const force = rippleForce(dist);
        s.vx += (dx / dist) * force;
        s.vy += (dy / dist) * force;
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerup", onTouchEnd);
    window.addEventListener("pointercancel", onTouchEnd);
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("click", onClick);
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onTouchEnd);
      window.removeEventListener("pointercancel", onTouchEnd);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("click", onClick);
    };
  }, [
    primary,
    secondary,
    paused,
    starsCount,
    starsSize,
    movementSpeed,
    mouseInfluence,
    gravityStrength,
    linkDistance,
  ]);

  return (
    <div
      data-slot="gravity-stars-background"
      aria-hidden="true"
      className={cn("overflow-hidden", className)}
      {...props}
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
