import { media, mediaSrc } from '../../config/media'
import type { ReactNode } from 'react'

type HeroVideoProps = {
  /** Overlay headline content */
  children: ReactNode
  className?: string
}

/**
 * Full-screen looping background video (muted, autoplay, playsInline) with
 * poster image and dark gradient overlay for readability.
 *
 * Falls back to the poster image when:
 * - the user prefers reduced motion,
 * - the connection is slow (Save-Data / effective connection type),
 * - the video source has not been supplied yet.
 */
export function HeroVideo({ children, className = '' }: HeroVideoProps) {
  const src = media.heroVideo.src
  const poster = mediaSrc('poster')

  interface NavWithConnection extends Navigator {
    connection?: { saveData?: boolean; effectiveType?: string } | undefined
  }
  const nav = navigator as NavWithConnection
  const slow =
    nav.connection?.saveData === true ||
    (nav.connection?.effectiveType ?? '') === 'slow2g' ||
    (nav.connection?.effectiveType ?? '') === '2g'
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const showVideo = Boolean(src) && !slow && !reduced

  if (!src && !poster) {
    return null
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Poster / fallback image ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â never empty space */}
      <img
        src={poster || src}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
        loading="eager"
        decoding="async"
      />
      {showVideo && (
        <video
          autoPlay
          muted
          playsInline
          loop
          poster={poster}
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src={src} type="video/webm" />
          <source src={src.replace(/\.webm$/i, '.mp4')} type="video/mp4" />
        </video>
      )}
      {/* Dark gradient overlay for readability */}
      <div className="hero-video-overlay absolute inset-0 pointer-events-none" />
      <div className="relative z-10 px-4 sm:px-6 lg:px-8 pt-20 pb-32">
        {children}
      </div>
    </div>
  )
}



