import Image, { getImageProps } from 'next/image'

export function HeroPhoto() {
  const common = {
    alt: 'Café fumegante em xícara de cerâmica iluminada pelo sol',
    fill: true,
    sizes: '100vw',
  } as const
  const { props: desktop } = getImageProps({ ...common, src: '/noma/hero.webp' })
  const { props: mobile } = getImageProps({ ...common, src: '/noma/hero-mobile.webp' })

  return (
    <picture>
      <source media="(max-width: 760px)" srcSet={mobile.srcSet} sizes={mobile.sizes} />
      <img {...desktop} loading="eager" fetchPriority="high" />
    </picture>
  )
}

type PhotoProps = {
  name: string
  alt: string
  sizes: string
  className?: string
  onReady?: () => void
  blurDataURL?: string
}

export function Photo({ name, alt, sizes, className, onReady, blurDataURL }: PhotoProps) {
  return (
    <Image
      src={`/noma/${name}.webp`}
      alt={alt}
      fill
      sizes={sizes}
      className={className}
      loading="lazy"
      onLoad={onReady}
      placeholder={blurDataURL ? 'blur' : 'empty'}
      blurDataURL={blurDataURL}
    />
  )
}
