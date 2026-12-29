"use client";

import { useState } from "react";

const works = [
  {
    id: "1bJU_FM8NgqESphShYzVAN2EnXBsq7Tij",
    provider: "drive",
    title: "L'érosion du littoral atlantique",
    label: "TF1 · Reportage",
    description:
      "Un reportage diffusé aux JT de 13h et de 20h de TF1, suivis par des millions de téléspectateurs.",
    portfolio: "https://ginkio.com/thomas-chollet-lunot",
  },
  {
    id: "sYF0Ss9ADZ8",
    provider: "youtube",
    title: "La crise requin à La Réunion",
    label: "Documentaire · Enquête",
    description:
      "Une enquête de terrain qui dépasse les 700 000 vues sur YouTube.",
    portfolio: "https://linktr.ee/Arnaud.cdk",
  },
  {
    id: "bcfF03_Bc6Y",
    provider: "youtube",
    title: "Marc Márquez, décryptage MotoGP",
    label: "CANAL+ · Sport",
    description:
      "Dans les coulisses du MotoGP, un décryptage réalisé pour CANAL+.",
    portfolio: "https://ginkio.com/thomas-chollet-lunot",
  },
  {
    id: "-GYNymaEjcE",
    provider: "youtube",
    title: "Festival international de journalisme",
    label: "Événementiel · Showreel",
    description: "L'énergie d'un festival, capturée dans un film événementiel.",
    portfolio: "https://linktr.ee/Arnaud.cdk",
  },
] as const;

export function WorkGallery() {
  const [playing, setPlaying] = useState<string | null>(null);
  return (
    <section
      id="realisations"
      aria-labelledby="realisations-title"
      className="pointer-events-auto relative mx-auto w-full max-w-7xl px-5 py-20 md:px-10 md:py-28"
    >
      <div className="mx-auto mb-10 max-w-3xl rounded-2xl bg-background/90 px-6 py-8 text-center shadow-sm backdrop-blur-sm md:mb-14">
        <h2
          id="realisations-title"
          className="text-4xl font-semibold tracking-tight text-foreground md:text-6xl"
        >
          Notre regard en images
        </h2>
        <p className="mt-5 text-lg font-medium text-muted-foreground">
          Avant Fleir, nous racontions déjà des histoires.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 md:gap-8">
        {works.map((work) => {
          const isPlaying = playing === work.id;
          return (
            <article
              key={work.id}
              className="min-w-0 overflow-hidden rounded-2xl border border-white/20 bg-white shadow-[0_20px_60px_-25px_rgba(0,0,0,.45)]"
            >
              <div className="relative aspect-video overflow-hidden bg-[#161719]">
                {isPlaying ? (
                  <iframe
                    className="absolute inset-0 h-full w-full"
                    src={
                      work.provider === "drive"
                        ? `https://drive.google.com/file/d/${work.id}/preview`
                        : `https://www.youtube-nocookie.com/embed/${work.id}?autoplay=1&rel=0`
                    }
                    title={`Lire : ${work.title}`}
                    allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setPlaying(work.id)}
                    aria-label={`Lire la vidéo : ${work.title}`}
                    className="group absolute inset-0 flex h-full w-full items-center justify-center overflow-hidden focus-visible:outline-4 focus-visible:outline-primary"
                  >
                    {/* YouTube thumbnail: use the video's own visual rather than a fabricated still. */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {work.provider === "youtube" ? (
                      <img
                        src={`https://i.ytimg.com/vi/${work.id}/hqdefault.jpg`}
                        alt=""
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <img
                        src="/realisations/tf1_littoral_miniature.jpg"
                        alt=""
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    )}
                    <span className="absolute inset-0 bg-black/20 transition-colors group-hover:bg-black/35" />
                    <span
                      aria-hidden="true"
                      className="relative flex size-16 items-center justify-center rounded-full bg-primary text-2xl text-primary-foreground shadow-xl transition-transform group-hover:scale-110 md:size-20"
                    >
                      ▶
                    </span>
                  </button>
                )}
              </div>
              <div className="flex min-h-56 flex-col p-6 md:p-8">
                <p className="text-xs font-semibold uppercase tracking-[.18em] text-primary">
                  {work.label}
                </p>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight">
                  {work.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground md:text-base">
                  {work.description}
                </p>
                <a
                  href={work.portfolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-foreground/20 px-5 py-3 text-sm font-semibold transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-primary"
                >
                  Voir d'autres réalisations <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
