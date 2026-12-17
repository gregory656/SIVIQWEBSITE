import { motion, useReducedMotion } from 'framer-motion'

type ImageRevealProps = {
  src: string
  alt: string
  className?: string
  delay?: number
  duration?: number
}

/**
 * Image with a mask reveal when it enters the viewport.
 * Uses a black mask bar that wipes away without adding a frame.
 */
export function ImageReveal({
  src,
  alt,
  className = '',
  delay = 0,
  duration = 0.9,
}: ImageRevealProps) {
  const reduced = useReducedMotion()

  return (
    <div className={`image-wrap relative h-full w-full ${className}`}>
            <motion.div
        className="image-reveal absolute inset-0 z-10"
        initial={{ clipPath: reduced
          ? 'polygon(0 0, 100% 0, 100% 100%, 0 100%)'
          : 'polygon(0 0, 100% 0, 100% 0, 0 0)'
        }}
        whileInView={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ delay, duration: reduced ? 0 : duration, ease: [0.22, 1, 0.36, 1] }}
      />
      <img src={src} alt={alt} className="absolute inset-0 h-full w-full object-cover" loading="lazy" decoding="async" />
    </div>
  )
}

/**
 * Plain lazy image without mask (for hero poster etc.)
 */
export function LazyImage({ src, alt, className = '', priority = false }: { src: string; alt: string; className?: string; priority?: boolean }) {
  return <img src={src} alt={alt} className={className} loading={priority ? 'eager' : 'lazy'} decoding="async" />
}
