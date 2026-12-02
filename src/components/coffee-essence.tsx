'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { Emblem } from './brand'
import styles from './coffee-essence.module.css'

const sourceSize = 1254

// Each window selects a region of the same transparent PNG.
const beans = [
  { name: 'middle', crop: [528, 399, 215, 255], mask: 'polygon(0 0, 91% 0, 100% 9%, 100% 100%, 0 100%)', travel: [8, 32, -12] },
  { name: 'small', crop: [808, 395, 166, 158], travel: [-36, 42, 20] },
  { name: 'near', crop: [16, 832, 414, 392], mask: 'polygon(0 0, 77% 0, 87% 13%, 100% 23%, 100% 100%, 0 100%)', travel: [24, 55, -12] },
  { name: 'far', crop: [923, 143, 228, 213], mask: 'polygon(0 0, 62% 0, 82% 17%, 100% 19%, 100% 100%, 0 100%)', travel: [-23, 43, -18] },
  { name: 'sweep', crop: [673, 248, 232, 159], mask: 'polygon(0 0, 100% 0, 100% 91%, 66% 94%, 66% 100%, 0 100%)', travel: [-31, 47, 17] },
] as const

export function CoffeeEssence() {
  const stageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return

    const motionPreference = window.matchMedia('(prefers-reduced-motion: no-preference)')
    let disposed = false
    let cleanup: (() => void) | undefined

    async function startMotion(stage: HTMLDivElement) {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')])
      if (disposed) return

      gsap.registerPlugin(ScrollTrigger)
      const media = gsap.matchMedia(stage)

      media.add({
        motion: '(prefers-reduced-motion: no-preference)',
        desktop: '(min-width: 761px)',
      }, ({ conditions }) => {
        if (!conditions?.motion) return

        const amount = conditions.desktop ? 1 : 0.48
        const timeline = gsap.timeline({
          defaults: { ease: 'sine.inOut' },
          scrollTrigger: {
            trigger: stage,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        })

        for (const { name, travel: [x, y, rotation] } of beans) {
          const bean = stage.querySelector(`[data-bean="${name}"] > div`)
          if (!bean) continue
          timeline.fromTo(bean, {
            xPercent: -x * amount / 2,
            yPercent: -y * amount / 2,
            rotation: -rotation * amount / 2,
          }, {
            xPercent: x * amount / 2,
            yPercent: y * amount / 2,
            rotation: rotation * amount / 2,
            duration: 1,
          }, 0)
        }
      })

      cleanup = () => media.revert()
    }

    let nearby = false
    let requested = false

    const loadMotion = () => {
      if (!nearby || requested || !motionPreference.matches) return

      requested = true
      void startMotion(stage).catch((error: unknown) => {
        console.error('Falha ao iniciar o movimento dos grãos.', error)
      })
    }

    const observer = new IntersectionObserver(([entry]) => {
      nearby = entry.isIntersecting
      loadMotion()
    }, { rootMargin: '250px 0px' })
    observer.observe(stage)
    motionPreference.addEventListener('change', loadMotion)

    return () => {
      disposed = true
      observer.disconnect()
      motionPreference.removeEventListener('change', loadMotion)
      cleanup?.()
    }
  }, [])

  return (
    <section className={`paper ${styles.essence}`} aria-labelledby="essencia-title">
      <div className="shell">
        <div ref={stageRef} className={styles.stage} data-essence-stage>
          <span className={styles.contours} aria-hidden="true" />
          <h2 id="essencia-title" className={styles.title}>
            <span>A essência</span>{' '}
            <em>está no grão.</em>
          </h2>
          {beans.map(({ name, crop: [x, y, width, height], ...bean }) => (
            <div key={name} className={`${styles.bean} ${styles[name]}`} data-bean={name} aria-hidden="true">
              <div
                className={styles.crop}
                style={{ aspectRatio: `${width} / ${height}`, clipPath: 'mask' in bean ? bean.mask : undefined }}
              >
                <Image
                  className={styles.source}
                  src="/assets/coffee-beans.png"
                  alt=""
                  width={sourceSize}
                  height={sourceSize}
                  sizes="(max-width: 520px) 420px, (max-width: 760px) 600px, (max-width: 1200px) 780px, 1120px"
                  style={{
                    width: `${sourceSize / width * 100}%`,
                    left: `${-x / width * 100}%`,
                    top: `${-y / height * 100}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
        <div className={styles.note}>
          <Emblem className={styles.emblem} />
          <p>Cada origem traz aromas e sabores próprios. Na torra, tempo e calor transformam o grão e dão destaque a notas de chocolate, caramelo, frutas ou flores.</p>
        </div>
      </div>
    </section>
  )
}
