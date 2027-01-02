import Link from "next/link";
export function SiteFooter() {
  return (
    <footer className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 border-t border-foreground/10 px-6 py-8 text-sm text-muted-foreground">
      <span>© Fleir · Paris · Bordeaux</span>
      <Link href="/contact" className="hover:text-primary">
        Parlons de votre projet ↗
      </Link>
    </footer>
  );
}
