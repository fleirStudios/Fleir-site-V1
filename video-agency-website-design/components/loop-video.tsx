"use client";
import { useEffect, useRef } from "react";
export function LoopVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    let visible = false;
    function update() {
      if (!visible || document.hidden || reduced.matches) video.pause();
      else if (video.paused) video.play().catch(() => {});
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(video);
    window.addEventListener("pageshow", update);
    window.addEventListener("touchend", update, { passive: true });
    document.addEventListener("visibilitychange", update);
    reduced.addEventListener("change", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("pageshow", update);
      window.removeEventListener("touchend", update);
      document.removeEventListener("visibilitychange", update);
      reduced.removeEventListener("change", update);
    };
  }, []);
  return (
    <video
      ref={ref}
      className="absolute inset-0 size-full object-cover"
      poster="/videos/poster.webp"
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
    >
      <source src="/videos/boucle-fleir.mp4" type="video/mp4" />
      <source src="/videos/boucle-fleir.webm" type="video/webm" />
    </video>
  );
}
