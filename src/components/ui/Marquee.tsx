import { useReducedMotion } from 'framer-motion'

type MarqueeItem = { src: string; alt: string; href?: string }

type MarqueeProps = {
  items: MarqueeItem[]
  className?: string
  height?: 'square' | 'wide'
  speed?: number
}

/**
 * Infinite horizontal scroll gallery. Duplicates items so the loop never ends.
 * Paused under reduced motion.
 */
export function Marquee({ items, className = '', height = 'square', speed = 24 }: MarqueeProps) {
  const reduced = useReducedMotion()
  const valid = items.filter((item) => Boolean(item.src))
  if (valid.length === 0) return null
  const duplicated = [...valid, ...valid]
  const dim = height === 'wide' ? 'h-[220px] md:h-[300px]' : 'h-[320px] md:h-[420px]'

  return (
    <section className={`relative marquee overflow-hidden bg-black ${className}`} aria-label="Gallery">
      <div className="inset-0 bg-black/40 pointer-events-none" aria-hidden="true" />
      <div className="relative z-10">
        <div
          className="track flex flex-nowrap gap-6 md:gap-8"
          style={{
            animation: `marquee-x ${speed}s linear infinite`,
            animationPlayState: reduced ? 'paused' : 'running',
          }}
        >
          {duplicated.map((item, i) => {
            const el = item.href ? (
              <a href={item.href} key={i} className="block">
                <img src={item.src} alt={item.alt} className={dim} loading="lazy" decoding="async" />
              </a>
            ) : (
              <img key={i} src={item.src} alt={item.alt} className={dim} loading="lazy" decoding="async" />
            )
            return (
              <div key={i} className="flex shrink-0">
                {el}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
