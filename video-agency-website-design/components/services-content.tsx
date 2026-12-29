import Link from "next/link";
const services = [
  {
    n: "01",
    title: "Films & reportages",
    tag: "Donner du sens à vos histoires.",
    paragraphs: [
      "Un projet, une innovation, un savoir-faire ou un sujet complexe mérite d'être raconté avec justesse.",
      "Grâce à notre expérience journalistique, nous savons identifier les enjeux, trouver le bon angle et rendre accessibles les sujets les plus techniques.",
      "Des films qui informent, expliquent et captivent, sans perdre de vue votre message.",
    ],
    items: [
      "Films institutionnels et films de marque",
      "Reportages d'entreprise",
      "Documentaires",
      "Films pédagogiques et de vulgarisation",
      "Présentations de projets et d'innovations",
    ],
  },
  {
    n: "02",
    title: "Portraits & interviews",
    tag: "Faire émerger la parole.",
    paragraphs: [
      "Une bonne interview ne se résume pas à poser une caméra devant quelqu'un.",
      "Notre métier de journaliste nous a appris à préparer les bonnes questions, instaurer la confiance, écouter et faire ressortir l'essentiel.",
      "Fleir met ces compétences au service de témoignages sincères, de portraits incarnés et de prises de parole qui marquent.",
    ],
    items: [
      "Portraits de collaborateurs et de dirigeants",
      "Interviews et témoignages clients",
      "Parcours professionnels et histoires humaines",
    ],
  },
  {
    n: "03",
    title: "Événements & conférences",
    tag: "Faire vivre les échanges.",
    paragraphs: [
      "Une conférence, un colloque ou un événement professionnel ne se limite pas à sa captation.",
      "Fleir comprend les enjeux, identifie les temps forts et restitue les messages essentiels.",
      "Nous pouvons également vous accompagner dans la préparation éditoriale de vos conférences : définition des thématiques, construction des échanges, préparation des intervenants et animation de tables rondes.",
    ],
    items: [
      "Captations de conférences et de tables rondes",
      "Aftermovies et films événementiels",
      "Couverture de séminaires et de colloques",
      "Préparation éditoriale de conférences",
      "Animation et modération de débats",
      "Synthèses vidéo des interventions",
    ],
  },
];
const servicePhotos = [
  {
    src: "https://images.pexels.com/photos/8041225/pexels-photo-8041225.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Caméra au premier plan pendant un tournage, scène éclairée en arrière-plan",
  },
  {
    src: "https://images.pexels.com/photos/34518758/pexels-photo-34518758.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Caméra professionnelle au premier plan pendant une interview",
  },
  {
    src: "https://images.unsplash.com/photo-1558008258-3256797b43f3?auto=format&fit=crop&w=1200&q=80",
    alt: "Public dans une salle de conférence éclairée en bleu",
  },
] as const;
const steps = [
  [
    "01",
    "Conception",
    "Nous échangeons sur vos objectifs, explorons votre sujet et construisons un récit adapté à votre public.",
  ],
  [
    "02",
    "Production",
    "Nous préparons et réalisons le tournage : interviews, images, lumière et prise de son.",
  ],
  [
    "03",
    "Postproduction",
    "Nous donnons forme à votre film : montage, étalonnage, habillage graphique et travail sonore.",
  ],
  [
    "04",
    "Livraison",
    "Nous finalisons votre production et livrons les différentes versions adaptées à vos besoins.",
  ],
];
export function ServicesContent() {
  return (
    <div className="mx-auto max-w-7xl px-6 pb-24">
      <header className="max-w-4xl pt-6 pb-12 md:pt-10 md:pb-16">
        <p className="mb-5 text-sm uppercase tracking-[.25em] text-primary">
          Nos services
        </p>
        <h1 className="text-5xl font-semibold tracking-tight md:text-7xl">
          Des idées aux images
        </h1>
        <p className="mt-7 max-w-2xl text-xl text-muted-foreground">
          De la réflexion à la réalisation, nous mettons notre savoir-faire
          journalistique et audiovisuel au service de vos histoires.
        </p>
      </header>
      <div className="grid gap-5 lg:grid-cols-3">
        {services.map((s, index) => (
          <article
            key={s.n}
            className="flex flex-col rounded-2xl border border-foreground/10 bg-white p-7 md:p-9"
          >
            <div className="relative mb-7 aspect-video w-full overflow-hidden rounded-xl bg-foreground/5">
              <img
                src={servicePhotos[index].src}
                alt={servicePhotos[index].alt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
            <span className="text-sm font-semibold text-primary">{s.n}</span>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight">
              {s.title}
            </h2>
            <h3 className="mt-4 text-lg font-medium">{s.tag}</h3>
            <div className="mt-5 space-y-4 text-sm leading-7 text-muted-foreground">
              {s.paragraphs.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
            <div className="mt-8 border-t border-foreground/10 pt-6">
              <p className="mb-4 text-sm font-semibold">Nos prestations</p>
              <ul className="space-y-2 text-sm leading-6">
                {s.items.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="text-primary">↗</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
      <section className="my-20 rounded-2xl bg-[#17191b] p-8 text-white md:p-14">
        <h2 className="text-3xl font-semibold md:text-5xl">
          Une histoire, plusieurs formats.
        </h2>
        <p className="mt-6 max-w-3xl leading-7 text-white/70">
          Un film ne vit pas sur un seul écran. Nous adaptons nos productions à
          vos supports de diffusion : versions courtes, formats verticaux,
          extraits d’interviews, teasers et capsules pour les réseaux sociaux.
          Un même tournage peut ainsi donner naissance à plusieurs contenus,
          pensés pour différents publics.
        </p>
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {[
            ["16:9", "Film principal"],
            ["9:16", "Formats verticaux"],
            ["1:1", "Publications sociales"],
          ].map(([ratio, label]) => (
            <div key={ratio} className="rounded-xl border border-white/20 p-5">
              <strong className="text-3xl text-primary">{ratio}</strong>
              <p className="mt-2 text-sm text-white/70">{label}</p>
            </div>
          ))}
        </div>
      </section>
      <section>
        <h2 className="text-3xl font-semibold tracking-tight md:text-5xl">
          De la première idée au dernier plan.
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-4">
          {steps.map(([n, title, description]) => (
            <div key={n} className="border-t border-foreground/20 pt-5">
              <span className="text-primary">{n}</span>
              <h3 className="mt-4 text-xl font-semibold">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                {description}
              </p>
            </div>
          ))}
        </div>
      </section>
      <div className="mt-24 text-center">
        <Link
          href="/contact"
          className="inline-flex rounded-full bg-primary px-8 py-4 font-semibold text-primary-foreground"
        >
          Vous avez une histoire à raconter ? Parlons-en. ↗
        </Link>
      </div>
    </div>
  );
}
