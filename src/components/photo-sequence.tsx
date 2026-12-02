'use client'

import { useEffect, useState } from 'react'
import { Photo } from './photo'

type Scene = {
  photo: string
  alt: string
}

export function usePhotoSequence(requested: number) {
  const [ready, setReady] = useState<ReadonlySet<number>>(() => new Set())
  const [frame, setFrame] = useState({ current: 0, previous: 0 })

  useEffect(() => {
    if (!ready.has(requested)) return
    setFrame((last) => last.current === requested ? last : { current: requested, previous: last.current })
  }, [ready, requested])

  function markReady(index: number) {
    setReady((loaded) => loaded.has(index) ? loaded : new Set(loaded).add(index))
  }

  return { ...frame, markReady }
}

export function PhotoSequence({
  scenes,
  frame,
  sizes,
  firstPlaceholder,
}: {
  scenes: readonly Scene[]
  frame: ReturnType<typeof usePhotoSequence>
  sizes: string
  firstPlaceholder?: string
}) {
  return scenes.map((scene, index) => {
    const isCurrent = index === frame.current
    return (
      <div
        key={scene.photo}
        className="scene-layer"
        data-scene={isCurrent ? 'current' : index === frame.previous ? 'previous' : 'waiting'}
        data-reveal={isCurrent && frame.current !== frame.previous}
        data-reverse={isCurrent && frame.current < frame.previous}
        data-photo={scene.photo}
        aria-hidden={isCurrent ? undefined : true}
      >
        <Photo name={scene.photo} alt={scene.alt} sizes={sizes} onReady={() => frame.markReady(index)} blurDataURL={index === 0 ? firstPlaceholder : undefined} />
      </div>
    )
  })
}
