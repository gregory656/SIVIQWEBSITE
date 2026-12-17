export type MediaKey = 'poster' | 'heroVideo' | 'splitVisual' | 'reveal1' | 'reveal2' | 'reveal3' | 'marquee1' | 'marquee2' | 'marquee3' | 'marquee4' | 'campus' | 'market' | 'services' | 'chat' | 'security'

export interface MediaItem {
  key: MediaKey
  /** Local image or video source; empty video sources use the local image fallback. */
  src: string
  fallback?: string
  alt: string
}

/**
 * Home media configuration.
 * Stock photos are bundled locally for reliable production loading.
 * Pexels source links are listed in public/images/SOURCES.md.
 */
export const media: Record<MediaKey, MediaItem> = {
  poster: {
    key: 'poster',
    src: '/images/campus-collaboration.jpg',
    alt: 'Students collaborating outdoors on campus',
  },
  heroVideo: {
    key: 'heroVideo',
    src: '',
    fallback: '/images/campus-collaboration.jpg',
    alt: 'Campus collaboration hero image fallback',
  },
  splitVisual: {
    key: 'splitVisual',
    src: '/images/freelancer-work.jpg',
    alt: 'Freelancer working on a laptop',
  },
  reveal1: {
    key: 'reveal1',
    src: '/images/nairobi-market.jpg',
    alt: "Nairobi market vendor serving customers",
  },
  reveal2: {
    key: 'reveal2',
    src: '/images/freelancer-work.jpg',
    alt: "Freelancer working on a laptop",
  },
  reveal3: {
    key: 'reveal3',
    src: '/images/nairobi-delivery.jpg',
    alt: "Nairobi delivery riders moving goods",
  },
  marquee1: {
    key: 'marquee1',
    src: '/images/nairobi-market.jpg',
    alt: "Fresh produce stall at a Nairobi street market",
  },
  marquee2: {
    key: 'marquee2',
    src: '/images/nairobi-vendor.jpg',
    alt: "Market vendor at work in Nairobi",
  },
  marquee3: {
    key: 'marquee3',
    src: '/images/campus-collaboration.jpg',
    alt: "Two students collaborating over a laptop outdoors",
  },
  marquee4: {
    key: 'marquee4',
    src: '/images/nairobi-textiles.jpg',
    alt: "Colorful textiles displayed at a Nairobi market",
  },
  // Existing verified Pexels assets (kept from codebase)
  campus: {
    key: 'campus',
    src: 'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=1400&q=80',
    alt: 'Nairobi campus grounds',
  },
  market: {
    key: 'market',
    src: 'https://images.pexels.com/photos/27628473/pexels-photo-27628473.jpeg?auto=compress&cs=tinysrgb&w=1600&q=80',
    alt: 'Campus marketplace',
  },
  services: {
    key: 'services',
    src: 'https://images.pexels.com/photos/6140369/pexels-photo-6140369.jpeg?auto=compress&cs=tinysrgb&w=900&q=80',
    alt: 'Services marketplace',
  },
  chat: {
    key: 'chat',
    src: 'https://images.pexels.com/photos/4126743/pexels-photo-4126743.jpeg?auto=compress&cs=tinysrgb&w=900&q=80',
    alt: 'Messaging conversation',
  },
  security: {
    key: 'security',
    src: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=900&q=80',
    alt: 'Security protection',
  },
}

export function mediaSrc(key: MediaKey): string {
  const item = media[key]
  return item.src || item.fallback || ''
}
