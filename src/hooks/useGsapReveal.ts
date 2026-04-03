import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Attach a scroll-triggered fade+slide-up reveal to a container ref.
 * All direct children animate in with a stagger.
 */
export function useGsapReveal(stagger = 0.12) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const children = Array.from(el.children) as HTMLElement[]
    gsap.set(children, { opacity: 0, y: 40 })

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      onEnter: () => {
        gsap.to(children, {
          opacity: 1, y: 0,
          duration: 0.65,
          stagger,
          ease: 'power3.out',
        })
      },
      once: true,
    })

    return () => trigger.kill()
  }, [stagger])

  return ref
}

/**
 * Single element reveal
 */
export function useGsapFadeIn(delay = 0) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    gsap.set(el, { opacity: 0, y: 30 })

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top 88%',
      onEnter: () => {
        gsap.to(el, { opacity: 1, y: 0, duration: 0.7, delay, ease: 'power3.out' })
      },
      once: true,
    })

    return () => trigger.kill()
  }, [delay])

  return ref
}
