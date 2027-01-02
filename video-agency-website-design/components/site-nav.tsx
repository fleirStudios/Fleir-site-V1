"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  ["/", "Accueil"],
  ["/nos-services", "Nos services"],
  ["/le-studio", "Le studio"],
  ["/contact", "Contact"],
] as const;

export function SiteNav() {
  const path = usePathname();
  const [showTop, setShowTop] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let previous = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const current = window.scrollY;
      setShowTop(current > window.innerHeight);
      const delta = current - previous;
      // Always show the menu at the top. Reveal it on any deliberate upward scroll.
      if (current < 64) setVisible(true);
      else if (delta < -3) setVisible(true);
      else if (delta > 5 && current > 120) setVisible(false);
      previous = current;
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      {/* Keep the original layout height when the menu becomes fixed. */}
      <div aria-hidden="true" className="nav-space" />
      <nav
        aria-label="Navigation principale"
        className={`focus-within:translate-y-0 fixed inset-x-0 top-0 z-[100] border-b border-foreground/10 bg-background/95 shadow-sm backdrop-blur-md transition-transform duration-200 ${visible ? "translate-y-0" : "-translate-y-full"}`}
      >
        <div className="nav-links mx-auto flex min-h-[76px] w-full max-w-7xl flex-wrap items-center justify-center gap-x-2 gap-y-1 px-2 py-2 sm:min-h-[72px] sm:justify-end sm:gap-5 sm:px-6 md:gap-8">
          {items.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              aria-current={path === href ? "page" : undefined}
              className={`inline-flex min-h-11 items-center justify-center rounded-lg px-1.5 py-2 text-[13px] min-[400px]:text-[15px] font-semibold leading-tight transition-colors hover:bg-foreground/5 hover:text-primary focus-visible:outline-2 focus-visible:outline-primary sm:px-4 sm:text-base ${path === href ? "text-foreground underline decoration-primary decoration-[3px] underline-offset-[6px]" : "text-foreground/80"}`}
            >
              {label}
            </Link>
          ))}
        </div>
      </nav>
      {showTop && (
        <button
          type="button"
          aria-label="Retour en haut de page"
          className="back-top fixed z-40 grid size-11 place-items-center rounded-full bg-white text-foreground shadow-lg ring-1 ring-black/10 hover:text-primary"
          onClick={() => {
            window.scrollTo({
              top: 0,
              behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
                .matches
                ? "instant"
                : "smooth",
            });
          }}
        >
          <ArrowUp size={20} aria-hidden="true" />
        </button>
      )}
    </>
  );
}
