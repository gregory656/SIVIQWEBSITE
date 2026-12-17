import { cubicBezier, motion, useReducedMotion } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'

const EASE = cubicBezier(0.22, 1, 0.36, 1)

type SplitPanelProps = {
  /** Left or right visual (image/video node) */
  visual: ReactNode
  /** Editorial text content */
  children: ReactNode
  className?: string
  visualSide?: 'left' | 'right'
  sticky?: boolean
  title?: string
  eyebrow?: string
}

/**
 * Split-screen editorial panel. Visual stays sticky while text scrolls
 * past it on desktop; stacks on mobile.
 */
export function SplitPanel({
  visual,
  children,
  className = '',
  visualSide = 'right',
  sticky = true,
  title,
  eyebrow,
}: SplitPanelProps) {
  const reduced = useReducedMotion()
  const containerRef = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)

  const observe = useCallback((node: HTMLDivElement | null) => {
    containerRef.current = node
    if (!node) return
    const observer = new IntersectionObserver(
      (entries) => setInView(entries[0].isIntersecting),
      { threshold: 0.15, rootMargin: '-100px' }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    observe(containerRef.current)
  }, [observe])

  const textVariant = reduced
    ? { hidden: { opacity: 1 }, visible: { opacity: 1 } }
    : {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
      }

  const visualStyle: React.CSSProperties = sticky && !reduced
    ? { position: 'sticky', top: '12vh' as const }
    : {}

  return (
    <section ref={observe} className={`relative section section-light overflow-hidden ${className}`}>
      <div className="container relative z-10">
        <div className="grid gap-x-10 gap-y-16 md:gap-y-0 lg:grid-cols-12 items-start">
          {visualSide === 'left' ? (
            <>
              <div className="lg:col-span-5 order-2 lg:order-2">
                {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
                {title && <h2 className="display-md mb-6">{title}</h2>}
                <motion.div
                  initial={inView ? 'visible' : 'hidden'}
                  animate="visible"
                  variants={textVariant}
                  className="prose-lg max-w-none"
                >
                  {children}
                </motion.div>
              </div>
              <div className="lg:col-span-7 order-1 lg:order-1 relative min-h-[440px] lg:min-h-[620px]">
                <div
                  className="image-wrap relative aspect-[4/5] md:aspect-[1/1] overflow-hidden"
                  style={visualStyle}
                >
                  {visual}
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="lg:col-span-7 order-1 lg:order-1 relative min-h-[440px] lg:min-h-[620px]">
                <div
                  className="image-wrap relative aspect-[4/5] md:aspect-[1/1] overflow-hidden"
                  style={visualStyle}
                >
                  {visual}
                </div>
              </div>
              <div className="lg:col-span-5 order-2 lg:order-2">
                {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
                {title && <h2 className="display-md mb-6">{title}</h2>}
                <motion.div
                  initial={inView ? 'visible' : 'hidden'}
                  animate="visible"
                  variants={textVariant}
                  className="prose-lg max-w-none"
                >
                  {children}
                </motion.div>
              </div>
            </>
          )}
        </div>
        <hr className="divider mt-12" aria-hidden="true" />
      </div>
    </section>
  )
}
