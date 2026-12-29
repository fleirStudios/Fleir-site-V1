const people = [
  {
    name: "Thomas Chollet-Lunot",
    role: "Journaliste · Reporter · Réalisateur",
    url: "https://ginkio.com/thomas-chollet-lunot",
    image: "/studio/thomas.webp",
    bio: "Reporter télé, devant et derrière la caméra pour France Télévisions, TF1 et CANAL+. D'abord juriste, puis formé à l'Institut de journalisme Bordeaux Aquitaine (IJBA), j'ai réalisé plusieurs centaines de reportages pour la télévision française. Habitué au rythme de l'actualité, je sais gérer la pression et m'adapter à toutes les conditions de tournage, même les plus difficiles.",
  },
  {
    name: "Arnaud Connen de Kerillis",
    role: "Journaliste · Documentariste · Réalisateur",
    url: "https://linktr.ee/Arnaud.cdk",
    image: "/studio/arnaud.webp",
    bio: "Formé à l'Institut de journalisme Bordeaux Aquitaine (IJBA), j'ai travaillé plusieurs années pour France Télévisions avant de me tourner vers le documentaire sur YouTube. Ma chaîne cumule aujourd'hui plus d'un million de vues. J'y ai développé une solide expertise en montage et en motion design.",
  },
];
export function StudioContent() {
  return (
    <div className="mx-auto max-w-7xl px-6 pb-24">
      <header className="pt-6 pb-12 md:pt-10 md:pb-16">
        <p className="mb-5 text-sm uppercase tracking-[.25em] text-primary">
          Le studio
        </p>
        <h1 className="max-w-4xl text-5xl font-semibold tracking-tight md:text-7xl">
          Deux journalistes, une envie de raconter
        </h1>
      </header>
      <section className="mb-20 md:mb-24">
        <h2 className="mb-10 text-3xl font-semibold md:text-5xl">
          Les visages de Fleir
        </h2>
        <div className="grid gap-6 lg:grid-cols-2">
          {people.map((person) => (
            <article
              key={person.name}
              className="flex flex-col gap-5 rounded-2xl bg-white p-5 sm:flex-row sm:items-start md:gap-6 md:p-6"
            >
              <div className="mx-auto aspect-[3/4] w-44 shrink-0 overflow-hidden rounded-xl bg-[#dedee2] sm:mx-0 sm:w-48 lg:w-44 xl:w-52">
                <img
                  src={person.image}
                  alt={`Portrait de ${person.name}`}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="min-w-0 flex-1 py-2">
                <h3 className="text-2xl font-semibold tracking-tight">
                  {person.name}
                </h3>
                <p className="mt-2 text-primary">{person.role}</p>
                <p className="mt-5 leading-7 text-muted-foreground">
                  {person.bio}
                </p>
                <a
                  href={person.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex max-w-full rounded-full bg-primary px-7 py-3 font-semibold text-primary-foreground"
                >
                  ▶ Voir ses réalisations
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="mb-24 overflow-hidden rounded-2xl bg-[#17191b] p-10 text-white md:p-20">
        <p className="text-sm uppercase tracking-[.25em] text-primary">
          Notre histoire
        </p>
        <div className="mt-7 max-w-3xl space-y-5 text-base leading-8 text-white/80 md:text-lg">
          <p>
            Après des années à raconter des histoires pour la télévision et
            internet, nous voulons davantage de liberté dans notre processus de
            création.
          </p>
          <p>
            Au fil de nos reportages auprès d'associations et d'entreprises, une
            phrase revenait : « on n'a jamais réussi à expliquer notre métier
            aussi simplement».
          </p>
          <p>
            On a senti que les productions audiovisuelles classiques ne
            répondent pas forcément aux besoins précis d'organisations. Saisir
            le but du projet, assimiler les informations, synthétiser pour
            obtenir un message clair, compris de tous. En tant que journalistes,
            c’est notre mission chaque jour.
          </p>
        </div>
      </section>
    </div>
  );
}
