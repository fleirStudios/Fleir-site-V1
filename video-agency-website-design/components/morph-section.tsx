"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { Hero } from "./hero";
import { MorphDevice } from "./morph-device";

function ramp(x: number, a: number, b: number) {
  const u = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return u * u * (3 - 2 * u);
}
export function MorphSection({ children }: { children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const toStage = () => track.current?.scrollIntoView();
  useEffect(() => {
    const el = stage.current!,
      rail = track.current!,
      copy = content.current!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0,
      last = "",
      start: number | null = null,
      skipAt: number | null = null;
    // Time controls the sequence. Scrolling past it always gives priority to the copy.
    const draw = (now: number) => {
      raf = 0;
      const w = el.clientWidth,
        h = el.clientHeight;
      const distance = copy.offsetTop - h;
      const y = -rail.getBoundingClientRect().top;
      if (y < -h * 0.98 && !document.hidden) {
        start = null;
        skipAt = null;
      }
      if (y >= -h * 0.32 && start === null && !document.hidden) start = now;
      // Freeze the current device and ease it to full screen when the visitor moves on.
      if (skipAt === null && y >= distance - 0.21 * h) skipAt = now;
      const elapsed = start === null ? 0 : Math.max(0, (skipAt ?? now) - start);
      const p = Math.min(1, elapsed / 4200);
      const skip = reduce.matches
        ? 1
        : skipAt === null
          ? 0
          : ramp(now - skipAt, 0, 480);
      if (start !== null && p < 1 && skip < 1 && !document.hidden && y > -h)
        raf = requestAnimationFrame(draw);
      const fade = ramp(y - distance, -0.08 * h, 0.4 * h);
      const edge = ramp(-y, 0, 0.42 * h);
      const depth = Math.max(0, Math.min(1, -y / (0.32 * h)));
      const lift = ramp(y - distance, 1.05 * h, 2.1 * h);
      el.inert = fade > 0.1;
      const key = [w, h, p, skip, fade, edge, depth, lift].join("/");
      if (key === last) return;
      last = key;
      const a = ramp(p, 0.12, 0.31),
        b = ramp(p, 0.41, 0.61);
      const expansion = ramp(p, 0.73, 1);
      const c = expansion + (1 - expansion) * skip;
      el.style.setProperty("--edge", String(edge));
      el.style.setProperty("--edge-depth", String(depth));
      const phone = Math.min(w * 0.57, h * 0.305);
      const laptop = Math.min(w * 0.76, h * 0.8);
      const tv = Math.min(w * 0.89, h * 1.03);
      const mix = (x: number, l: number, t: number, end: number) =>
        (x + (l - x) * a + (t - l) * b) * (1 - c) + end * c;
      const vars: Record<string, number> = {
        "screen-w": mix(phone, laptop, tv, w),
        "screen-h": mix(phone * 1.84, laptop * 0.59, (tv * 9) / 16, h),
        rim: mix(7, 8, 5, 0),
        round: mix(phone * 0.16, 14, 6, 0),
        "type-size": mix(
          Math.min(w * 0.081, h * 0.068),
          Math.min(w * 0.084, h * 0.073),
          Math.min(w * 0.086, h * 0.075),
          Math.min(w * 0.09, h * 0.117),
        ),
      };
      for (const [name, value] of Object.entries(vars))
        el.style.setProperty("--" + name, value + "px");
      el.style.setProperty("--center", 55 - 5 * c + "%");
      el.style.setProperty("--caption", 15 + 35 * c + "%");
      el.style.setProperty(
        "--notch",
        String((1 - ramp(a, 0, 0.4)) * (1 - ramp(c, 0, 0.3))),
      );
      el.style.setProperty(
        "--deck",
        String(
          ramp(a, 0.42, 1) * ((1 - ramp(b, 0, 0.64)) * (1 - ramp(c, 0, 0.3))),
        ),
      );
      el.style.setProperty(
        "--stand",
        String(ramp(b, 0.4, 1) * (1 - ramp(c, 0, 0.45))),
      );
      el.style.setProperty(
        "--shade",
        String((0.38 * ramp(c, 0.04, 0.46) + 0.27 * fade) * (1 - 0.8 * lift)),
      );
      el.style.setProperty(
        "--title-alpha",
        String((1 - fade) * (1 - ramp(c, 0.02, 0.23) + ramp(c, 0.26, 0.66))),
      );
      el.style.setProperty("--ink", c > 0.24 ? "white" : "var(--foreground)");
      el.style.setProperty("--progress", String(p + (1 - p) * skip));
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };
    const observer = new ResizeObserver(schedule);
    observer.observe(el);
    observer.observe(rail);
    window.addEventListener("scroll", schedule, { passive: true });
    reduce.addEventListener("change", schedule);
    document.addEventListener("visibilitychange", schedule);
    schedule();
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", schedule);
      window.removeEventListener("scroll", schedule);
      reduce.removeEventListener("change", schedule);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <section className="relative" aria-label="Fleir et nos formats">
      <div className="intro relative flex items-center bg-background px-6 md:px-12 lg:px-20">
        <div className="w-full min-w-0">
          <Hero />
        </div>
        <p className="pointer-events-none absolute right-6 top-12 text-sm font-medium tracking-tight text-muted-foreground md:right-12 md:top-8">
          Paris · Bordeaux
        </p>
        <p className="pointer-events-none absolute left-1/2 top-5 -translate-x-1/2 whitespace-nowrap text-sm font-medium tracking-tight text-muted-foreground md:top-8">
          Production audiovisuelle
        </p>
        <button
          type="button"
          onClick={toStage}
          aria-label="Découvrir l'animation"
          className="fleir-scroll-cue absolute bottom-[max(1.5rem,5svh)] left-1/2 z-30 flex size-11 -translate-x-1/2 items-center justify-center rounded-full text-foreground/75 hover:text-primary focus-visible:outline-2 focus-visible:outline-primary"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            width="22"
            height="22"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 3v17m-7-7 7 7 7-7" />
          </svg>
        </button>
      </div>
      <div ref={track} className="cinema-track relative isolate">
        <div
          ref={stage}
          className="cinema-stage sticky top-0 overflow-hidden bg-background"
        >
          <MorphDevice />
          <h2 className="cinema-title">
            Être visible, partout<span className="text-primary">.</span>
          </h2>
          <button
            className="cinema-skip"
            type="button"
            aria-label="Passer l’animation et lire la présentation"
            onClick={() => {
              content.current?.scrollIntoView({ block: "start" });
              content.current?.focus({ preventScroll: true });
            }}
          >
            <svg
              viewBox="0 0 48 48"
              width="48"
              height="48"
              fill="none"
              stroke="currentColor"
              aria-hidden="true"
            >
              <circle cx="24" cy="24" r="22" opacity=".24" />
              <circle
                cx="24"
                cy="24"
                r="22"
                pathLength="1"
                strokeDasharray="1"
                strokeDashoffset="calc(1 - var(--progress,0))"
                stroke="var(--primary)"
                strokeWidth="2"
                transform="rotate(-90 24 24)"
              />
              <path
                d="M24 15v18m-7-7 7 7 7-7"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
        <div aria-hidden="true" className="cinema-run" />
        <div
          ref={content}
          tabIndex={-1}
          className="relative outline-none scroll-mt-[22svh]"
        >
          {children}
        </div>
      </div>
    </section>
  );
}
