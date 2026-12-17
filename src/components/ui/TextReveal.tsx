import { motion, useReducedMotion } from 'framer-motion'
import { EASE } from './motion'
import type { ReactNode } from 'react'

type TextRevealProps = {
  children: ReactNode
  className?: string
  tag?: 'h1' | 'h2' | 'h3' | 'p' | 'div'
  delay?: number
  duration?: number
}

const MotionTags: Record<string, React.ElementType> = {
  div: motion.div,
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  p: motion.p,
}

export function TextReveal({
  children,
  className = '',
  tag = 'div',
  delay = 0,
  duration = 0.7,
}: TextRevealProps) {
  const reduced = useReducedMotion()

  const variants = reduced
    ? { hidden: { opacity: 1 }, visible: { opacity: 1 } }
    : {
        hidden: { opacity: 0, y: 30 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration, ease: EASE, delay },
        },
      }

  const Comp = MotionTags[tag] ?? motion.div

  return (
    <Comp className={className} variants={variants} initial="hidden" animate="visible">
      {children}
    </Comp>
  )
}

export function WordReveal({ children, className = '', delay = 0 }: { children: string; className?: string; delay?: number }) {
  const reduced = useReducedMotion()
  const words = String(children).split(' ')

  const variants = reduced
    ? { hidden: { opacity: 1 }, visible: { opacity: 1 } }
    : {
        hidden: { opacity: 0, y: 30 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.6, ease: EASE, delay, staggerChildren: 0.06 },
        },
      }

  return (
    <motion.div className={`inline-block ${className}`} variants={variants} initial="hidden" animate="visible">
      {words.map((word, i) => (
        <motion.span key={i} className="mx-[2px]">
          {word}
          {(i < words.length - 1) && <span className="text-transparent" aria-hidden> </span>}
        </motion.span>
      ))}
    </motion.div>
  )
}
