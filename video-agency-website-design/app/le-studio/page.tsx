import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { StudioContent } from "@/components/studio-content";
const info = {
  title: "Le studio | Fleir",
  description:
    "Découvrez le studio Fleir et son approche journalistique de la production audiovisuelle.",
};
export default function Page() {
  return (
    <>
      <SiteNav />
      <main>
        <StudioContent />
      </main>
      <SiteFooter />
    </>
  );
}

export const metadata = {
  ...info,
  alternates: { canonical: "/le-studio" },
  openGraph: {
    ...info,
    url: "/le-studio",
    locale: "fr_FR",
    siteName: "Fleir",
    images: ["/og-image.png"],
  },
  twitter: { ...info, card: "summary_large_image", images: ["/og-image.png"] },
};
