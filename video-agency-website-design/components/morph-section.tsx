'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Hero } from '@/components/hero'
import { MorphDevice } from '@/components/morph-device'

// Four seconds from the first appearance to the full-bleed video.
// The visitor can scroll immediately; the animation never locks the page.
type Phase = 'hero' | 'phone' | 'laptop' | 'tv' | 'expand' | 'full'
const sequence: { at: number; phase: Phase }[] = [
  { at: 450, phase: 'phone' },
  { at: 1250, phase: 'laptop' },
  { at: 2150, phase: 'tv' },
  { at: 3200, phase: 'expand' },
  { at: 4000, phase: 'full' },
]

export function MorphSection({ children }: { children?: ReactNode }) {
  const [phase, setPhase] = useState<Phase>('hero')
  const [reduceMotion, setReduceMotion] = useState(false)
  const deviceRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = document.documentElement
    const previousAbout = root.style.getPropertyValue('--about-opacity')
    const previousVideo = root.style.getPropertyValue('--about-video')
    root.style.setProperty('--about-opacity', '1')
    root.style.setProperty('--about-video', '0')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setReduceMotion(reduced)
    if (reduced) {
      if (deviceRef.current) deviceRef.current.style.setProperty('--zoom-factor', '6')
      setPhase('full')
    }
    const timers: ReturnType<typeof setTimeout>[] = []
    if (!reduced) {
      for (const { at, phase: next } of sequence) {
        timers.push(setTimeout(() => {
          if (next === 'expand') {
            // Measure the actual TV screen before scaling it to cover the viewport.
            const screen = deviceRef.current?.querySelector('[data-fleir-screen]') as HTMLElement | null
            if (screen && deviceRef.current) {
              const box = screen.getBoundingClientRect()
              const scale = Math.max(window.innerWidth / Math.max(box.width, 1), window.innerHeight / Math.max(box.height, 1)) * 1.08
              deviceRef.current.style.setProperty('--zoom-factor', String(Math.max(0, scale - 1)))
            }
          }
          setPhase(next)
        }, at))
      }
    }
    return () => {
      timers.forEach(clearTimeout)
      root.style.setProperty('--about-opacity', previousAbout)
      root.style.setProperty('--about-video', previousVideo)
    }
  }, [])

  const isExpanded = phase === 'expand' || phase === 'full'
  const deviceIndex = phase === 'hero' || phase === 'phone' ? 0 : phase === 'laptop' ? 1 : 2
  const showDevice = phase !== 'hero'
  const goToPresentation = () => contentRef.current?.scrollIntoView({ behavior: reduceMotion ? 'instant' : 'smooth', block: 'start' })

  return (
    <section aria-label="Fleir : du téléphone au grand écran" className="relative">
      <div className="relative h-svh min-h-[480px] overflow-hidden bg-background">
        <div className={`pointer-events-none absolute inset-0 z-10 flex items-center px-6 transition-opacity duration-300 md:px-12 lg:px-20 ${phase === 'hero' ? 'opacity-100' : 'opacity-0'}`} aria-hidden={phase !== 'hero'}>
          <div className={phase === 'hero' ? 'pointer-events-auto' : 'pointer-events-none'}><Hero /></div>
        </div>

        {/* One persistent MorphDevice contains exactly one LoopVideo element. */}
        <div ref={deviceRef} className={`pointer-events-none absolute inset-0 z-10 flex items-center justify-center transition-opacity duration-300 ${showDevice ? 'opacity-100' : 'opacity-0'}`} style={{ '--expand': isExpanded ? 1 : 0, '--video-opacity': 1, '--dim': 0, '--headline': 0 } as React.CSSProperties} aria-hidden={!showDevice}>
          <MorphDevice activeIndex={deviceIndex} expanding={isExpanded} />
        </div>

        <div className={`pointer-events-none absolute inset-0 z-20 flex items-center justify-center transition-opacity duration-500 ${phase === 'full' ? 'opacity-100' : 'opacity-0'}`} aria-hidden={phase !== 'full'}>
          <p className="px-6 text-center text-[clamp(2.5rem,7vw,7rem)] font-semibold tracking-tight text-white drop-shadow-xl">Voir plus grand</p>
        </div>

        <p className={`pointer-events-none absolute right-6 top-8 z-20 text-sm font-medium tracking-tight text-muted-foreground transition-opacity duration-300 md:right-12 ${phase === 'hero' ? 'opacity-100' : 'opacity-0'}`}>Paris · Bordeaux</p>
        <p className={`pointer-events-none absolute left-1/2 top-8 z-20 -translate-x-1/2 whitespace-nowrap text-sm font-medium tracking-tight text-muted-foreground transition-opacity duration-300 ${phase === 'hero' ? 'opacity-100' : 'opacity-0'}`}>Production audiovisuelle</p>

        <button type="button" onClick={goToPresentation} aria-label="Passer l'animation et aller à la présentation" className={`fleir-scroll-cue absolute bottom-[max(5.5rem,12svh)] left-1/2 z-30 flex size-11 -translate-x-1/2 items-center justify-center rounded-full transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-primary ${isExpanded ? 'text-white' : 'text-foreground/75'}`}>
          <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v17m-7-7 7 7 7-7" /></svg>
        </button>
      </div>
      <div ref={contentRef} id="presentation" className="relative scroll-mt-0 bg-background">{children}</div>
    </section>
  )
}
