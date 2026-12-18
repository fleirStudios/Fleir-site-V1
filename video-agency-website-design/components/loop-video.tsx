'use client'

import { useEffect, useRef } from 'react'

export function LoopVideo({ opacity = 1 }: { opacity?: number }) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) { video.pause(); return }

    video.muted = true
    video.defaultMuted = true
    video.playsInline = true
    let lastTime = -1
    let stalledChecks = 0
    let lastAttempt = 0
    let disposed = false

    const play = () => {
      if (disposed || document.hidden || !video.isConnected) return
      if (Date.now() - lastAttempt < 1800) return
      lastAttempt = Date.now()
      const promise = video.play()
      if (promise && typeof promise.catch === 'function') promise.catch(() => {})
    }
    const onVisibility = () => { if (!document.hidden) { stalledChecks = 0; play() } }
    const onPageShow = () => { stalledChecks = 0; play() }
    const onPlaying = () => { stalledChecks = 0; lastTime = video.currentTime }
    const check = () => {
      if (document.hidden || !video.isConnected) return
      if (video.paused || video.readyState < 2) { play(); return }
      const current = video.currentTime
      if (Math.abs(current - lastTime) < 0.02) stalledChecks += 1
      else stalledChecks = 0
      lastTime = current
      // iOS can suspend the decoder while leaving the last frame displayed.
      // Retry playback after two checks, but never reset/reload on every interval.
      if (stalledChecks >= 2) {
        stalledChecks = 0
        video.pause()
        play()
      }
    }
    video.addEventListener('canplay', play)
    video.addEventListener('stalled', play)
    video.addEventListener('playing', onPlaying)
    document.addEventListener('visibilitychange', onVisibility)
    window.addEventListener('pageshow', onPageShow)
    const interval = window.setInterval(check, 4500)
    play()
    return () => {
      disposed = true
      window.clearInterval(interval)
      video.removeEventListener('canplay', play)
      video.removeEventListener('stalled', play)
      video.removeEventListener('playing', onPlaying)
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('pageshow', onPageShow)
    }
  }, [])

  return (
    <video
      ref={ref}
      className="absolute inset-0 size-full object-cover object-center"
      style={{ opacity }}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden="true"
    >
      <source src="/videos/boucle-fleir.mp4" type="video/mp4" />
      <source src="/videos/boucle-fleir.webm" type="video/webm" />
    </video>
  )
}
