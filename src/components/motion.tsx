'use client'

import { useEffect } from 'react'

export function Motion() {
  useEffect(() => {
    const media = window.matchMedia('(min-width: 761px) and (prefers-reduced-motion: no-preference)')
    let dispose: (() => void) | undefined
    let generation = 0

    async function update() {
      const request = ++generation
      dispose?.()
      dispose = undefined
      if (!media.matches) return

      const { startMotion } = await import('./scroll-motion')
      if (request === generation) dispose = startMotion()
    }

    const refresh = () => {
      void update().catch((error: unknown) => {
        console.error('Falha ao iniciar os efeitos de rolagem.', error)
      })
    }

    refresh()
    media.addEventListener('change', refresh)

    return () => {
      generation += 1
      dispose?.()
      media.removeEventListener('change', refresh)
    }
  }, [])

  return null
}
