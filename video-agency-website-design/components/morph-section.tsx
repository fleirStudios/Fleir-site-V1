'use client'

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { Hero } from '@/components/hero'
import { MorphDevice } from '@/components/morph-device'

type Phase = 'idle' | 'phone' | 'laptop' | 'tv' | 'expanding' | 'full'
const SEQUENCE: { at: number; phase: Phase }[] = [
  { at: 0, phase: 'phone' },
  { at: 950, phase: 'laptop' },
  { at: 2050, phase: 'tv' },
  { at: 3250, phase: 'expanding' },
  { at: 4000, phase: 'full' },
]

export function MorphSection({ children }: { children?: ReactNode }) {
  const heroRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const deviceRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([])
  const phaseRef = useRef<Phase>('idle')
  const startedRef = useRef(false)
  const lastSnapRef = useRef(0)
  const [phase, setPhase] = useState<Phase>('idle')
  const [reduced, setReduced] = useState(false)
  const [showTitle, setShowTitle] = useState(true)
  const [fast, setFast] = useState(false)
  const skipInProgressRef = useRef(false)
  const skipDeviceIndexRef = useRef<number | null>(null)
  const rafRef = useRef<number[]>([])
  const skipScrollTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const changePhase = (next: Phase) => { phaseRef.current = next; setPhase(next) }
  const clearTimers = () => { timersRef.current.forEach(clearTimeout); timersRef.current = [] }

  // Measure the *actual* TV screen; scale that same video surface to fill the viewport.
  const prepareExpansion = () => {
    const node = deviceRef.current
    const screen = node?.querySelector('[data-fleir-screen]') as HTMLElement | null
    if (!node || !screen) return
    const rect = screen.getBoundingClientRect()
    const factor = Math.max(
      (2 * Math.max(rect.left + rect.width / 2, window.innerWidth - rect.left - rect.width / 2)) / Math.max(1, rect.width),
      (2 * Math.max(rect.top + rect.height / 2, window.innerHeight - rect.top - rect.height / 2)) / Math.max(1, rect.height),
    ) * 1.08
    node.style.setProperty('--zoom-factor', String(Math.max(0, factor - 1)))
  }

  const start = () => {
    if (startedRef.current) return
    startedRef.current = true
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      changePhase('full')
      requestAnimationFrame(prepareExpansion)
      return
    }
    SEQUENCE.forEach(({ at, phase: next }) => {
      timersRef.current.push(setTimeout(() => {
        if (next === 'expanding') prepareExpansion()
        changePhase(next)
      }, at))
    })
  }

  const skip = () => {
    if (!startedRef.current || phaseRef.current === 'full' || skipInProgressRef.current) return
    skipInProgressRef.current = true
    clearTimers()
    // Keep the device that is actually on screen. Expanding after first
    // switching to TV caused two competing transitions and visual jumps.
    skipDeviceIndexRef.current = phaseRef.current === 'laptop' ? 1 : phaseRef.current === 'tv' ? 2 : 0
    setFast(true)
    prepareExpansion()
    changePhase('expanding')
    timersRef.current.push(setTimeout(() => changePhase('full'), 400))
  }

  const toStage = () => {
    stageRef.current?.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth', block: 'start' })
    lastSnapRef.current = Date.now()
    start()
  }
  const toContent = () => {
    if (phaseRef.current !== 'full') {
      skip()
      if (skipScrollTimerRef.current) clearTimeout(skipScrollTimerRef.current)
      skipScrollTimerRef.current = setTimeout(() => contentRef.current?.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth', block: 'start' }), 440)
    } else {
      contentRef.current?.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth', block: 'start' })
    }
  }

  useEffect(() => {
    const root = document.documentElement
    const previousOpacity = root.style.getPropertyValue('--about-opacity')
    const previousVideo = root.style.getPropertyValue('--about-video')
    root.style.setProperty('--about-opacity', '1')
    root.style.setProperty('--about-video', '1')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setReduced(reduce)

    const stage = stageRef.current
    const observer = new IntersectionObserver(entries => {
      if (entries.some(e => e.isIntersecting && e.intersectionRatio >= .55)) {
        start()
        observer.disconnect()
      }
    }, { threshold: [.1, .55, .85] })
    if (stage) observer.observe(stage)

    // One gesture enters the animation; the next gesture may skip it.
    // No scroll lock: once the sequence is complete, native scrolling resumes.
    const onWheel = (event: WheelEvent) => {
      if (event.deltaY <= 0 || event.ctrlKey) return
      const hero = heroRef.current?.getBoundingClientRect()
      const panel = stageRef.current?.getBoundingClientRect()
      if (!hero || !panel) return
      if (hero.top > -40 && hero.bottom > window.innerHeight * .5) {
        event.preventDefault()
        if (Date.now() - lastSnapRef.current > 800) toStage()
        return
      }
      if (panel.top < window.innerHeight * .3 && panel.bottom > window.innerHeight * .65 && phaseRef.current !== 'full') {
        event.preventDefault()
        if (Date.now() - lastSnapRef.current < 650 || skipInProgressRef.current) return
        lastSnapRef.current = Date.now()
        skip()
        // The quick expansion is visible before advancing to the content.
        if (skipScrollTimerRef.current) clearTimeout(skipScrollTimerRef.current)
        skipScrollTimerRef.current = setTimeout(() => contentRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 440)
      }
    }
    window.addEventListener('wheel', onWheel, { passive: false })

    let touchY: number | null = null
    const onTouchStart = (event: TouchEvent) => { touchY = event.touches[0]?.clientY ?? null }
    const onTouchEnd = (event: TouchEvent) => {
      if (touchY === null) return
      const delta = touchY - (event.changedTouches[0]?.clientY ?? touchY)
      touchY = null
      if (delta < 45) return
      const hero = heroRef.current?.getBoundingClientRect()
      const panel = stageRef.current?.getBoundingClientRect()
      if (hero && hero.bottom > window.innerHeight * .5 && hero.top > -window.innerHeight * .3) toStage()
      else if (panel && panel.top < window.innerHeight * .35 && panel.bottom > window.innerHeight * .6 && phaseRef.current !== 'full') {
        skip()
      }
    }
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchend', onTouchEnd, { passive: true })

    let frame = 0
    const updateScroll = () => {
      frame = 0
      const content = contentRef.current?.getBoundingClientRect()
      if (!content) return
      const visible = content.top > window.innerHeight * .68
      // Keep the introduction white regardless of the scrolling position.
      root.style.setProperty('--about-video', '1')
      setShowTitle(current => current === visible ? current : visible)
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(updateScroll) }
    window.addEventListener('scroll', onScroll, { passive: true })
    updateScroll()

    return () => {
      observer.disconnect()
      clearTimers()
      if (skipScrollTimerRef.current) clearTimeout(skipScrollTimerRef.current)
      rafRef.current.forEach(cancelAnimationFrame)
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchend', onTouchEnd)
      window.removeEventListener('scroll', onScroll)
      if (frame) cancelAnimationFrame(frame)
      root.style.setProperty('--about-opacity', previousOpacity)
      root.style.setProperty('--about-video', previousVideo)
    }
    // Only attach event handlers once. Refs hold current phase and nodes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const expanded = phase === 'expanding' || phase === 'full'
  const deviceIndex = skipDeviceIndexRef.current ?? (phase === 'laptop' ? 1 : phase === 'tv' || expanded ? 2 : 0)
  const titleBig = expanded

  return (
    <section className="relative" aria-label="Fleir et nos formats">
      <div ref={heroRef} className="relative flex h-svh min-h-[480px] items-center overflow-hidden bg-background px-6 md:px-12 lg:px-20">
        <div className="w-full -translate-y-[9svh] md:translate-y-0"><Hero /></div>
        <p className="pointer-events-none absolute right-6 top-16 text-sm font-medium tracking-tight text-muted-foreground md:right-12 md:top-8">Paris · Bordeaux</p>
        <p className="pointer-events-none absolute left-1/2 top-5 -translate-x-1/2 whitespace-nowrap text-sm font-medium tracking-tight text-muted-foreground md:top-8">Production audiovisuelle</p>
        <button type="button" onClick={toStage} aria-label="Découvrir l'animation" className="fleir-scroll-cue absolute bottom-[max(5.5rem,12svh)] left-1/2 z-30 flex size-11 -translate-x-1/2 items-center justify-center rounded-full text-foreground/75 hover:text-primary focus-visible:outline-2 focus-visible:outline-primary">
          <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v17m-7-7 7 7 7-7" /></svg>
        </button>
      </div>

      {/* The sticky screen and content belong to ONE section. The video never unmounts. */}
      <div className="relative isolate">
        <div ref={stageRef} className="sticky top-0 h-svh min-h-[480px] overflow-hidden bg-background">
          <div ref={deviceRef} className={`pointer-events-none absolute inset-0 z-10 flex items-center justify-center transition-transform duration-700 ${phase === 'phone' || phase === 'laptop' || (skipDeviceIndexRef.current !== null && skipDeviceIndexRef.current < 2) ? 'md:-translate-x-[12vw]' : 'translate-x-0'}`} style={{ '--expand': expanded ? 1 : 0, '--video-opacity': 1, '--dim': 0, '--headline': 0, '--headline-scale': 1 } as CSSProperties}>
            <MorphDevice activeIndex={deviceIndex} expanding={expanded} fastExpansion={fast} />
          </div>
          {/* One text node moves from the side of the devices to the center of the video. */}
          <div className={`pointer-events-none absolute z-20 transition-[left,top,width,transform,opacity] ${fast ? 'duration-[400ms]' : 'duration-700'} ease-out ${titleBig ? 'left-1/2 top-1/2 w-[95%] -translate-x-1/2 -translate-y-1/2 text-center' : phase === 'tv' ? 'left-1/2 top-1/2 w-[64%] -translate-x-1/2 -translate-y-1/2 text-center md:w-[60%]' : 'left-1/2 top-1/2 w-[60%] -translate-x-1/2 -translate-y-1/2 text-center md:left-[82%] md:top-1/2 md:w-[30%]'}`} style={{ opacity: phase === 'idle' || !showTitle ? 0 : 1 }}>
            <p className={`font-semibold tracking-tight transition-[font-size,color] ${fast ? 'duration-[400ms]' : 'duration-700'} ${titleBig ? 'text-[clamp(2.3rem,7vw,7rem)] text-white drop-shadow-xl' : phase === 'tv' ? 'text-[clamp(1.4rem,3.4vw,3.2rem)] text-white drop-shadow-xl' : 'text-[clamp(1.05rem,4vw,1.4rem)] leading-tight text-white drop-shadow-xl md:text-[clamp(1.3rem,2.35vw,2.6rem)] md:text-foreground'}`}>Être visible, partout</p>
          </div>
          {showTitle && <button type="button" onClick={toContent} aria-label="Passer l'animation et lire la présentation" className={`fleir-scroll-cue absolute bottom-[max(5.5rem,12svh)] left-1/2 z-30 flex size-11 -translate-x-1/2 items-center justify-center rounded-full hover:text-primary focus-visible:outline-2 focus-visible:outline-primary ${expanded ? 'text-white' : 'text-foreground/75'}`}>
            <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v17m-7-7 7 7 7-7" /></svg>
          </button>}
        </div>
        {/* Transparent overlay reveals the original Contact section over the sticky video. */}
        <div className="pointer-events-none relative z-20 -mt-[100svh]">
          <div aria-hidden="true" className="h-svh" />
          <div ref={contentRef} className="pointer-events-auto relative isolate">{children}</div>
        </div>
      </div>
    </section>
  )
}
