import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { ServicesContent } from "@/components/services-content";
const info = {
  title: "Nos services | Fleir",
  description:
    "Films, reportages, interviews et événements : de l’écriture à la livraison.",
};
export default function Page() {
  return (
    <>
      <SiteNav />
      <main>
        <ServicesContent />
      </main>
      <SiteFooter />
    </>
  );
}

export const metadata = {
  ...info,
  alternates: { canonical: "/nos-services" },
  openGraph: {
    ...info,
    url: "/nos-services",
    locale: "fr_FR",
    siteName: "Fleir",
    images: ["/og-image.png"],
  },
  twitter: { ...info, card: "summary_large_image", images: ["/og-image.png"] },
};
