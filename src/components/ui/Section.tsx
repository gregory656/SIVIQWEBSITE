import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { fadeUp, staggerChildren } from './motion'

type SectionProps = {
  children: ReactNode
  id?: string
  eyebrow?: string
  title?: string
  description?: string
  className?: string
  variant?: 'light' | 'dark'
  headClassName?: string
}

/**
 * Editorial section primitive. No cards, no boxes ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â thin dividers and
 * alternating dark/light backgrounds do the grouping.
 */
export function Section({
  children,
  id,
  eyebrow,
  title,
  description,
  className = '',
  variant = 'light',
  headClassName = '',
}: SectionProps) {
  return (
    <section id={id} className={`relative section section-${variant} ${className}`}>
      <div className="container relative">
        {(eyebrow || title || description) && (
          <div className={`mb-12 section-head ${headClassName}`}>
            {eyebrow && (
              <p className="eyebrow mb-4 flex items-center gap-2">
                <span className="w-0.5 h-3 bg-current shrink-0" aria-hidden="true" />
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="display-lg mb-4 tracking-tight">{title}</h2>
            )}
            {description && <p className="body-lg max-w-2xl">{description}</p>}
          </div>
        )}
        <div className="relative">{children}</div>
        {variant === 'light' && <hr className="divider mt-16" aria-hidden="true" />}
      </div>
    </section>
  )
}

export const RevealGroup = ({ children, ...props }: { children: ReactNode }) => (
  <motion.div variants={staggerChildren} initial="hidden" animate="visible" {...props}>
    {children}
  </motion.div>
)

export const RevealItem = ({ children, delay = 0, ...props }: { children: ReactNode; delay?: number }) => (
  <motion.div variants={fadeUp} initial="hidden" animate="visible" transition={{ delay }} {...props}>
    {children}
  </motion.div>
)
