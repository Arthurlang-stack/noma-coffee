import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

export function startMotion() {
  gsap.registerPlugin(ScrollTrigger)

  const lenis = new Lenis({ duration: 0.8 })
  const tick = (seconds: number) => lenis.raf(seconds * 1000)
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add(tick)

  const animations = gsap.context(() => {
    const hero = document.querySelector<HTMLElement>('.hero')
    const heroImage = hero?.querySelector('img')

    if (hero && heroImage) {
      gsap.fromTo(heroImage, { scale: 1.045 }, {
        scale: 1.015,
        duration: 3.2,
        ease: 'power2.out',
        scrollTrigger: { trigger: hero, start: 'top bottom', end: 'bottom top', toggleActions: 'play pause resume pause' },
      })

      gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
      })
        .to('.hero-photo', { yPercent: 16 }, 0)
        .to('.hero-content', { y: -32 }, 0)
        .to('.hero h1 em', { letterSpacing: '-.018em' }, 0)

      if (window.matchMedia('(pointer: fine) and (hover: hover)').matches) {
        const shiftX = gsap.quickTo(heroImage, 'x', { duration: 0.8, ease: 'power3.out' })
        const shiftY = gsap.quickTo(heroImage, 'y', { duration: 0.85, ease: 'power3.out' })
        const move = (event: PointerEvent) => {
          if (event.pointerType !== 'mouse') return
          const bounds = hero.getBoundingClientRect()
          shiftX(((event.clientX - bounds.left) / bounds.width - 0.5) * 13)
          shiftY(((event.clientY - bounds.top) / bounds.height - 0.5) * 8)
        }
        const reset = () => {
          shiftX(0)
          shiftY(0)
        }
        hero.addEventListener('pointermove', move)
        hero.addEventListener('pointerleave', reset)

        return () => {
          hero.removeEventListener('pointermove', move)
          hero.removeEventListener('pointerleave', reset)
        }
      }
    }
  })

  const editorial = gsap.context(() => {
    gsap.fromTo('.manifesto-photo', {
      clipPath: 'inset(7% 0 0 0)',
    }, {
      clipPath: 'inset(0% 0 0 0)',
      ease: 'none',
      scrollTrigger: { trigger: '.manifesto', start: 'top 102%', end: 'top 31%', scrub: true },
    })
    gsap.fromTo('.manifesto-photo img', { yPercent: -5 }, {
      yPercent: 5,
      ease: 'none',
      scrollTrigger: { trigger: '.manifesto-photo', start: 'top bottom', end: 'bottom top', scrub: true },
    })
    gsap.utils.toArray<HTMLElement>('[data-house-photo]').forEach((figure) => {
      const frame = figure.querySelector('[data-house-frame]')
      const image = frame?.querySelector('img')
      if (!frame || !image) return

      gsap.fromTo(frame, { clipPath: 'inset(12% 0 0)' }, {
        clipPath: 'inset(0%)',
        ease: 'none',
        scrollTrigger: { trigger: figure, start: 'top bottom', end: 'top 48%', scrub: true },
      })
      gsap.fromTo(image, { yPercent: -2.5, scale: 1.075 }, {
        yPercent: 2.5,
        scale: 1.075,
        ease: 'none',
        scrollTrigger: { trigger: figure, start: 'top bottom', end: 'bottom top', scrub: true },
      })
    })
  })

  return () => {
    editorial.revert()
    animations.revert()
    gsap.ticker.remove(tick)
    lenis.destroy()
  }
}
