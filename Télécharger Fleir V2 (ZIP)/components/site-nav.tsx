'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
const items = [['/', 'Accueil'], ['/nos-services', 'Nos services'], ['/le-studio', 'Le studio'], ['/contact', 'Contact']] as const
export function SiteNav() {
  const path = usePathname()
  return <nav aria-label="Navigation principale" className="relative z-50 mx-auto flex w-full max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-3 px-4 py-5 text-sm font-medium md:justify-end md:gap-9 md:px-8">
    {items.map(([href,label]) => <Link key={href} href={href} aria-current={path === href ? 'page' : undefined} className={`rounded-sm transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-primary ${path === href ? 'text-primary' : 'text-foreground/75'}`}>{label}</Link>)}
  </nav>
}
