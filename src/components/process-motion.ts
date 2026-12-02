import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export function createProcessMotion(track: HTMLDivElement, query: string) {
  gsap.registerPlugin(ScrollTrigger)

  const screen = track.querySelector('ol')
  if (!screen) return

  const media = gsap.matchMedia(track)
  media.add(query, () => {
    const shots = [...track.querySelectorAll('[data-process-shot]')]
    const cut = 0.23
    const closed = 'polygon(0 100%, 100% 100%, 100% 100%, 0 100%)'
    const open = 'polygon(0 0%, 100% 0%, 100% 100%, 0 100%)'
    track.dataset.cinematic = ''

    const sequence = gsap.timeline({
      scrollTrigger: {
        trigger: track,
        start: () => `top top+=${getComputedStyle(screen).top}`,
        end: 'bottom bottom',
        scrub: true,
      },
    })

    shots.forEach((shot, index) => {
      const image = shot.querySelector('img')
      if (index > 0) {
        sequence.fromTo(shot, { clipPath: closed }, {
          clipPath: open, duration: cut * 2, ease: 'power2.inOut',
        }, index - cut)
      }

      if (!image) return
      const start = Math.max(0, index - cut)
      const end = Math.min(shots.length, index + 1 + cut)
      sequence.fromTo(image, { scale: 1.012 }, {
        scale: 1.075, duration: end - start, ease: 'none',
      }, start)
    })

    // Tabs above the reel can change its page position without resizing the viewport.
    let refreshFrame = 0
    const resize = new ResizeObserver(() => {
      cancelAnimationFrame(refreshFrame)
      refreshFrame = requestAnimationFrame(() => sequence.scrollTrigger?.refresh())
    })
    resize.observe(document.body)

    return () => {
      resize.disconnect()
      cancelAnimationFrame(refreshFrame)
      delete track.dataset.cinematic
    }
  })

  return () => media.revert()
}
