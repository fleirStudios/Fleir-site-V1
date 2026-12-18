'use client'

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { Hero } from '@/components/hero'
import { MorphDevice } from '@/components/morph-device'

type Phase = 'waiting' | 'phone' | 'laptop' | 'tv' | 'expand' | 'full'
const sequence: { at: number; phase: Phase }[] = [
  { at: 0, phase: 'phone' },
  { at: 850, phase: 'laptop' },
  { at: 1750, phase: 'tv' },
  { at: 2800, phase: 'expand' },
  { at: 3600, phase: 'full' },
]

export function MorphSection({ children }: { children?: ReactNode }) {
  const [phase, setPhase] = useState<Phase>('waiting')
  const [reducedMotion, setReducedMotion] = useState(false)
  const animationRef = useRef<HTMLDivElement>(null)
  const deviceRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const startedRef = useRef(false)
  const [showEndTitle, setShowEndTitle] = useState(true)

  useEffect(() => {
    const root = document.documentElement
    const oldOpacity = root.style.getPropertyValue('--about-opacity')
    const oldVideo = root.style.getPropertyValue('--about-video')
    root.style.setProperty('--about-opacity', '1')
    root.style.setProperty('--about-video', '0')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setReducedMotion(reduced)
    const timers: ReturnType<typeof setTimeout>[] = []
    const start = () => {
      if (startedRef.current) return
      startedRef.current = true
      if (reduced) {
        const node = deviceRef.current
        node?.style.setProperty('--zoom-factor', '6')
        setPhase('full')
        return
      }
      for (const step of sequence) {
        timers.push(setTimeout(() => {
          if (step.phase === 'expand') {
            const node = deviceRef.current
            const screen = node?.querySelector('[data-fleir-screen]') as HTMLElement | null
            if (screen && node) {
              const box = screen.getBoundingClientRect()
              const scale = Math.max(window.innerWidth / Math.max(1, box.width), window.innerHeight / Math.max(1, box.height)) * 1.08
              node.style.setProperty('--zoom-factor', String(Math.max(0, scale - 1)))
            }
          }
          setPhase(step.phase)
        }, step.at))
      }
    }
    const panel = animationRef.current
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting && entry.intersectionRatio >= 0.2)) {
        start()
        observer.disconnect()
      }
    }, { threshold: [0, 0.2, 0.5] })
    if (panel) observer.observe(panel)
    const onScroll = () => {
      if (!contentRef.current) return
      setShowEndTitle(contentRef.current.getBoundingClientRect().top > window.innerHeight * 0.6)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      timers.forEach(clearTimeout)
      root.style.setProperty('--about-opacity', oldOpacity)
      root.style.setProperty('--about-video', oldVideo)
    }
  }, [])

  const isExpanded = phase === 'expand' || phase === 'full'
  const deviceIndex = phase === 'laptop' ? 1 : phase === 'tv' || isExpanded ? 2 : 0
  const scrollTo = (node: HTMLElement | null) => node?.scrollIntoView({ behavior: reducedMotion ? 'instant' : 'smooth', block: 'start' })
  const arrow = (action: () => void, light = false) => (
    <button type="button" onClick={action} aria-label="Faire défiler vers la section suivante" className={`fleir-scroll-cue absolute bottom-[max(5.5rem,12svh)] left-1/2 z-30 flex size-11 -translate-x-1/2 items-center justify-center rounded-full hover:text-primary focus-visible:outline-2 focus-visible:outline-primary ${light ? 'text-white' : 'text-foreground/75'}`}>
      <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v17m-7-7 7 7 7-7" /></svg>
    </button>
  )

  return (
    <section aria-label="Fleir et nos formats" className="relative">
      {/* Premier écran : l'identité reste visible sans limite de temps. */}
      <div className="relative flex h-svh min-h-[480px] items-center overflow-hidden bg-background px-6 md:px-12 lg:px-20">
        <Hero />
        <p className="pointer-events-none absolute right-6 top-8 text-sm font-medium tracking-tight text-muted-foreground md:right-12">Paris · Bordeaux</p>
        <p className="pointer-events-none absolute left-1/2 top-8 -translate-x-1/2 whitespace-nowrap text-sm font-medium tracking-tight text-muted-foreground">Production audiovisuelle</p>
        {arrow(() => scrollTo(animationRef.current))}
      </div>

      {/* Sticky stage: one video remains behind the introduction and gallery. */}
      <div className="relative isolate">
      <div ref={animationRef} id="animation-fleir" className="sticky top-0 h-svh min-h-[480px] overflow-hidden bg-background">
        <div ref={deviceRef} className="pointer-events-none absolute inset-0 flex items-center justify-center" style={{ '--expand': isExpanded ? 1 : 0, '--video-opacity': 1, '--dim': 0, '--headline': 0 } as CSSProperties}>
          <MorphDevice activeIndex={deviceIndex} expanding={isExpanded} />
        </div>
        <div className={`pointer-events-none absolute inset-0 z-20 flex items-center justify-center transition-opacity duration-500 ${phase === 'full' && showEndTitle ? 'opacity-100' : 'opacity-0'}`} aria-hidden={phase !== 'full'}>
          <p className="px-6 text-center text-[clamp(2.5rem,7vw,7rem)] font-semibold tracking-tight text-white drop-shadow-xl">Voir plus grand</p>
        </div>
        {showEndTitle && arrow(() => scrollTo(contentRef.current), isExpanded)}
      </div>

      {/* The transparent content overlaps the sticky stage; its gradient gradually
          covers the moving image instead of cutting it off at the next section. */}
      <div className="pointer-events-none relative z-20 -mt-[100svh]">
        <div aria-hidden="true" className="h-svh" />
        <div ref={contentRef} className="pointer-events-auto relative isolate">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-background/75 via-background/90 to-background" />
          {children}
        </div>
      </div>
      </div>
    </section>
  )
}
