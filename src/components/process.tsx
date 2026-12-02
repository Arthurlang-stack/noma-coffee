'use client'

import { useEffect, useRef, type CSSProperties } from 'react'
import Image from 'next/image'
import cultivo from '../../public/noma/cultivo.webp'
import secagem from '../../public/noma/secagem.webp'
import torrefacao from '../../public/noma/torrefacao.webp'
import moagem from '../../public/noma/moagem.webp'
import extracao from '../../public/noma/extracao.webp'
import { process } from '../content'
import styles from './process.module.css'

const photos = { cultivo, secagem, torrefacao, moagem, extracao }
const stepNumber = (index: number) => String(index + 1).padStart(2, '0')

export function CoffeeProcess() {
  const reel = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = reel.current
    if (!element) return

    const preference = window.matchMedia('(min-height: 36rem) and (prefers-reduced-motion: no-preference)')
    let nearby = false
    let requested = false
    let disposed = false
    let cleanup: (() => void) | undefined

    async function loadSequence(track: HTMLDivElement) {
      const { createProcessMotion } = await import('./process-motion')
      if (!disposed) cleanup = createProcessMotion(track, preference.media)
    }

    const loadMotion = () => {
      if (!nearby || requested || !preference.matches) return

      requested = true
      void loadSequence(element).catch((error: unknown) => {
        console.error('Falha ao iniciar a sequência do café.', error)
      })
    }

    const observer = new IntersectionObserver(([entry]) => {
      nearby = entry.isIntersecting
      loadMotion()
    }, { rootMargin: '520px 0px' })
    observer.observe(element)
    preference.addEventListener('change', loadMotion)

    return () => {
      disposed = true
      observer.disconnect()
      preference.removeEventListener('change', loadMotion)
      cleanup?.()
    }
  }, [])

  return (
    <section id="processo" className={`dark ${styles.section}`} aria-labelledby="process-title">
      <div className={`shell split-heading ${styles.intro}`}>
        <div>
          <p className="kicker label-rule">O caminho do café</p>
          <h2 id="process-title" tabIndex={-1}>Do grão<br /><em>à xícara.</em></h2>
        </div>
        <p>Da lavoura dos nossos parceiros à torrefação NOMA, acompanhe o café que servimos nas nossas casas.</p>
      </div>

      <div ref={reel} className={styles.reel} data-process-reel style={{ '--shot-count': process.length } as CSSProperties}>
        <ol className={styles.screen}>
          {process.map((step, index) => (
            <li className={styles.shot} data-process-shot={step.photo} key={step.photo}>
              <figure className={styles.visual}>
                <Image src={photos[step.photo]} alt={step.alt} placeholder="blur" fill sizes="100vw" />
              </figure>
              <div className={`shell ${styles.content}`}>
                <div className={styles.copy}>
                  <p className={`kicker ${styles.chapter}`}>{stepNumber(index)} <span>/ {stepNumber(process.length - 1)}</span></p>
                  <h3>{step.name}</h3>
                  <p className={styles.text}>{step.text}</p>
                </div>
                <p className={`kicker ${styles.detail}`}>{step.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
