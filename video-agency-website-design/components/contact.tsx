import { SiteFooter } from "@/components/site-footer";
import { FlairWord } from "@/components/flair-word";
import { LogoMarquee } from "@/components/logo-marquee";
import { Reveal } from "@/components/reveal";
import { WorkGallery } from "@/components/work-gallery";
import { StartProjectButton } from "@/components/start-project-button";

function Instagram({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
    </svg>
  );
}

const INSTAGRAM_URL = "https://www.instagram.com/fleir";

/*
 * Réseaux sociaux : mettre `true` pour afficher le bouton Instagram sur le site,
 * `false` pour le masquer (tant qu'il n'y a rien à montrer).
 */
const SHOW_SOCIALS = false;

/*
 * Ce composant est maintenant rendu À L'INTÉRIEUR de <MorphSection> (voir page.tsx) :
 * c'est MorphSection qui le fait remonter sur la vidéo, donc plus de marge négative ici.
 * `pointer-events-auto` : le conteneur parent est transparent aux clics, on les réactive ici.
 */
export function Contact() {
  return (
    <section
      id="contact"
      aria-label="À propos et contact"
      className="fleir-home-content pointer-events-auto relative isolate flex flex-col items-center gap-20 text-center md:gap-28"
    >
      <span id="presentation" className="absolute top-0" aria-hidden="true" />
      <p
        className="about-copy mx-auto max-w-4xl px-6 text-balance font-medium tracking-tight"
        style={{
          fontSize: "clamp(1.5rem, 4.6vw, 3.25rem)",
          lineHeight: 1.15,
          opacity: "var(--about-opacity, 0)",
        }}
      >
        Fondé par deux journalistes, <span className="about-strong">Fleir</span>{" "}
        allie la rigueur du grand reportage à la puissance visuelle des contenus
        de marque. Un studio indépendant, agile, avec du <FlairWord /> pour les
        histoires qui marquent.
      </p>

      <a
        href="/nos-services"
        className="rounded-full bg-white px-7 py-4 font-semibold text-foreground hover:underline"
      >
        Découvrir nos prestations ↗
      </a>
      <WorkGallery />

      <div className="flex w-full flex-col items-center gap-8">
        <h2 className="text-xl font-medium tracking-tight text-foreground/80 md:text-2xl">
          Nos expériences
        </h2>
        <LogoMarquee />
      </div>

      <Reveal className="flex flex-col items-center gap-10 px-6">
        <StartProjectButton size="lg" />
        {SHOW_SOCIALS && (
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-foreground/15 bg-card px-7 py-3.5 text-base font-medium tracking-tight transition-all hover:scale-[1.03] hover:border-primary hover:text-primary active:scale-100"
          >
            <Instagram className="size-5" />
            Instagram
          </a>
        )}
        <p className="text-base font-medium tracking-tight text-foreground/70">
          Paris · Bordeaux
        </p>
      </Reveal>
      <SiteFooter />
    </section>
  );
}
