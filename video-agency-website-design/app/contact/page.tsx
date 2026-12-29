import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { CallbackForm } from "@/components/contact-dialog";
const info = {
  title: "Contact | Fleir",
  description: "Parlons de votre projet audiovisuel.",
};
export default function Page() {
  return (
    <>
      <SiteNav />
      <main className="mx-auto max-w-4xl px-6 pb-8 md:pb-10">
        <header className="py-16 text-center md:py-24">
          <p className="mb-5 text-sm uppercase tracking-[.25em] text-primary">
            Contact
          </p>
          <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">
            Et si on racontait votre histoire ?
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            Un projet, une idée, une question ? Parlons-en.
          </p>
        </header>
        <div className="overflow-hidden rounded-2xl border border-foreground/10 bg-white shadow-sm">
          <CallbackForm />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

export const metadata = {
  ...info,
  alternates: { canonical: "/contact" },
  openGraph: {
    ...info,
    url: "/contact",
    locale: "fr_FR",
    siteName: "Fleir",
    images: ["/og-image.png"],
  },
  twitter: { ...info, card: "summary_large_image", images: ["/og-image.png"] },
};
