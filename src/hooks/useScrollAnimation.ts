import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Fade + slide up on scroll into view
export function useFadeUp(selector: string, options?: { stagger?: number; delay?: number }) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        selector,
        { opacity: 0, y: 48 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          ease: 'power3.out',
          stagger: options?.stagger ?? 0.12,
          delay: options?.delay ?? 0,
          scrollTrigger: {
            trigger: selector,
            start: 'top 88%',
            toggleActions: 'play none none none',
          },
        }
      )
    }, ref)
    return () => ctx.revert()
  }, [selector, options?.stagger, options?.delay])

  return ref
}

// Generic scroll-triggered animation helper
export function useScrollTrigger(
  containerRef: React.RefObject<HTMLElement | null>,
  setup: (ctx: gsap.Context) => void
) {
  useEffect(() => {
    if (!containerRef.current) return
    const ctx = gsap.context(setup, containerRef)
    return () => ctx.revert()
  }, [])
}
