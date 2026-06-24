import { useEffect, useRef, useState } from 'react'

interface LazyShortVideoProps {
  src: string
  className?: string
}

export function LazyShortVideo({ src, className }: LazyShortVideoProps) {
  const ref = useRef<HTMLVideoElement>(null)
  const [visible, setVisible] = useState(false)
  const reducedMotion = typeof window !== 'undefined'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.load()
  }, [src])

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (reducedMotion) return

    const obs = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting)
        if (entry.isIntersecting) el.play().catch(() => {})
        else { el.pause(); el.currentTime = 0 }
      },
      { threshold: 0.2, rootMargin: '40px' },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [reducedMotion, src])

  return (
    <video
      key={src}
      ref={ref}
      src={src}
      className={className}
      muted
      loop
      playsInline
      preload="metadata"
      autoPlay={visible && !reducedMotion}
    />
  )
}