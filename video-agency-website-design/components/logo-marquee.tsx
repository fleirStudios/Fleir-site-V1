type Client = {
  name: string;
  src?: string;
  ratio?: number;
  className?: string;
};

const clients: Client[] = [
  {
    name: "France 2",
    src: "/logos/france-2.svg",
    ratio: 171.97917 / 32.504448,
    className: "h-7 md:h-9",
  },
  {
    name: "TF1",
    src: "/logos/tf1.svg",
    ratio: 408.9 / 149.25,
    className: "h-9 md:h-12",
  },
  {
    name: "YouTube",
    src: "/logos/youtube.svg",
    ratio: 512 / 116,
    className: "h-7 md:h-9",
  },
  {
    name: "La 1ère",
    src: "/logos/la-1ere.svg",
    ratio: 712 / 596,
    className: "h-10 md:h-14",
  },
  {
    name: "France 3",
    src: "/logos/france-3.svg",
    ratio: 171.97917 / 32.407509,
    className: "h-7 md:h-9",
  },
  {
    name: "CANAL+",
    src: "/logos/canal-plus.svg",
    ratio: 312.80124 / 78.459503,
    className: "h-8 md:h-11",
  },
  { name: "Grand Angle" },
];

function LogoList({ hidden }: { hidden?: boolean }) {
  return (
    <ul
      className={`flex flex-none items-center justify-around min-w-screen ${hidden ? "motion-reduce:hidden" : ""}`}
      aria-hidden={hidden}
    >
      {clients.map((client) => (
        <li
          key={client.name}
          className="flex flex-none items-center px-6 md:px-14"
        >
          {client.src ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={client.src}
              alt={hidden ? "" : client.name}
              className={`w-auto max-w-none ${client.className}`}
              style={{ aspectRatio: client.ratio }}
              draggable={false}
            />
          ) : (
            <span className="whitespace-nowrap text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
              {client.name}
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

export function LogoMarquee() {
  return (
    <div className="group w-full overflow-hidden py-4 motion-reduce:overflow-x-auto">
      <div className="flex w-max opacity-65 grayscale animate-[marquee_38s_linear_infinite] group-hover:[animation-play-state:paused] motion-reduce:animate-none">
        <LogoList />
        <LogoList hidden />
      </div>
    </div>
  );
}
