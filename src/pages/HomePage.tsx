import { ArrowDown, ArrowRight, BadgeCheck, Compass, Download, Mail, MessageCircle, ShieldCheck, Store, UserRound, WalletCards } from 'lucide-react'
import { HeroVideo, ImageReveal, Marquee, TextReveal } from '../components/ui'
import { Section } from '../components/ui/Section'
import { Seo } from '../components/ui/Seo'
import { mediaSrc } from '../config/media'
import { site } from '../data/site'

const pillars = [
  {
    number: '01',
    title: 'Find what you need',
    body: 'Explore products, local services and requests from people in your campus community.',
    image: 'marquee1' as const,
    alt: 'Fresh produce at a Nairobi street market',
    icon: Compass,
  },
  {
    number: '02',
    title: 'Show what you can do',
    body: 'Put your skills, services or products in front of people who are looking for them.',
    image: 'reveal2' as const,
    alt: 'Freelancer working on a laptop',
    icon: Store,
  },
  {
    number: '03',
    title: 'Agree on the details',
    body: 'Use clear requests and direct chat to discuss scope, timing and price before work begins.',
    image: 'marquee4' as const,
    alt: 'Colorful textiles displayed at a Nairobi market',
    icon: MessageCircle,
  },
]

const steps = [
  {
    number: '01',
    title: 'Create your profile',
    body: 'Set up your Siviq profile and show your campus community what you offer or need.',
    image: 'marquee3' as const,
    alt: 'Students collaborating over a laptop outdoors',
  },
  {
    number: '02',
    title: 'Explore your options',
    body: 'Browse the community feed, local listings, services and buyer requests.',
    image: 'marquee1' as const,
    alt: 'A local market stall in Nairobi',
  },
  {
    number: '03',
    title: 'Make a clear request',
    body: 'Share what you need, or respond with an offer that explains how you can help.',
    image: 'reveal2' as const,
    alt: 'A freelancer working on a laptop',
  },
  {
    number: '04',
    title: 'Talk it through',
    body: 'Use direct chat to settle the scope, timing and price with the other person.',
    image: 'marquee2' as const,
    alt: 'A Nairobi market vendor at work',
  },
  {
    number: '05',
    title: 'Complete the work',
    body: 'Follow through on what you agreed and build a reputation through completed work.',
    image: 'reveal3' as const,
    alt: 'Local delivery riders moving through Nairobi',
  },
]

const safetyCards = [
  { icon: UserRound, title: 'Identity, clearly shown', body: 'Progressive verification helps people understand what has been checked.' },
  { icon: BadgeCheck, title: 'Reviews with context', body: 'Verified reviews are tied to completed transactions.' },
  { icon: ShieldCheck, title: 'Tools to take action', body: 'Report, block and appeal when something does not feel right.' },
  { icon: WalletCards, title: 'Safer conversations', body: 'Discuss the details in chat and keep your agreement clear.' },
]

export function HomePage() {
  return (
    <>
      <Seo
        title="SIVIQ | Your Campus. Your Market. Your Network."
        description="Discover local services, offer your skills, buy and sell products, and connect with your campus community on Siviq."
      />

      <HeroVideo className="min-h-[88dvh] lg:min-h-[92dvh]">
        <div className="max-w-3xl pt-8 sm:pt-14">
          <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-white/20 bg-[#07111F]/55 px-4 py-2.5 backdrop-blur-sm">
            <img className="h-8 w-8 rounded-full object-cover ring-1 ring-white/30" src={site.logo} alt="" />
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-white/90">Your campus. Your market. Your network.</span>
          </div>
          <TextReveal tag="h1" className="display-xl mb-7 max-w-4xl text-white" delay={0.1}>
            Turn campus connections into <span className="text-[#5EEAD4]">real opportunity.</span>
          </TextReveal>
          <TextReveal tag="p" className="body-lg mb-9 max-w-2xl text-white/90 leading-8" delay={0.3}>
            Find local services, showcase what you do, or post what you need. Siviq brings discovery, offers and conversations into one campus-first community.
          </TextReveal>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href={site.downloadLinks.android} className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-[#0D9488] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#0F766E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5EEAD4]" rel="noreferrer" target="_blank">
              <Download size={18} aria-hidden="true" /> Get Siviq on Google Play
            </a>
            <a href="#how-it-works" className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-white/35 bg-white/5 px-7 py-4 text-sm font-bold text-white transition hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
              See how it works <ArrowDown size={16} aria-hidden="true" />
            </a>
          </div>
          <p className="mt-7 text-xs font-semibold tracking-wide text-white/75">Free to download <span aria-hidden="true">Ã‚Â·</span> Made for campus communities</p>
        </div>
      </HeroVideo>

      <Section variant="light" className="bg-white" eyebrow="A community with momentum" title="One place to discover, offer and connect" description="Opportunity is already moving through your campus. Siviq helps you find it, share what you bring, and make the next step clear.">
        <div className="grid gap-5 md:grid-cols-3">
          {pillars.map(({ number, title, body, image, alt, icon: Icon }) => (
            <article key={number} className="group overflow-hidden rounded-2xl border border-[#E7E7E0] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_48px_rgba(11,18,32,0.10)]">
              <div className="relative aspect-[16/10] overflow-hidden bg-[#E8EDF5]">
                <ImageReveal src={mediaSrc(image)} alt={alt} className="transition duration-500 group-hover:scale-[1.03]" />
                <span className="absolute left-4 top-4 z-20 rounded-full bg-[#07111F]/75 px-3 py-1.5 text-xs font-bold tracking-wider text-white backdrop-blur">{number}</span>
              </div>
              <div className="p-6 sm:p-7">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#E7F7F4] text-[#087E73]"><Icon size={19} aria-hidden="true" /></div>
                <h3 className="font-display text-xl font-bold tracking-tight text-[#0B1220]">{title}</h3>
                <p className="mt-2 text-[0.96rem] leading-7 text-[#4B5563]">{body}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section id="how-it-works" variant="light" eyebrow="A simple path forward" title="From first hello to work well done" description="Start with what you need or what you can offer. Then move forward with clear details and a real conversation.">
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-5">
          {steps.map((step) => (
            <article key={step.number} className="group flex flex-col overflow-hidden rounded-2xl border border-[#E7E7E0] bg-white shadow-[0_4px_18px_rgba(11,18,32,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(11,18,32,0.10)]">
              <div className="relative aspect-[4/3] overflow-hidden bg-[#E8EDF5]">
                <ImageReveal src={mediaSrc(step.image)} alt={step.alt} className="transition duration-500 group-hover:scale-[1.03]" />
                <span className="absolute left-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-[#07111F]/80 text-xs font-extrabold text-[#5EEAD4] backdrop-blur">{step.number}</span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-lg font-bold tracking-tight text-[#0B1220]">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#4B5563]">{step.body}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-8 flex items-start gap-3 rounded-xl border border-[#D8EAE6] bg-[#EFF8F6] p-4 text-sm leading-6 text-[#174D49] sm:items-center">
          <MessageCircle className="mt-0.5 shrink-0 text-[#087E73] sm:mt-0" size={18} aria-hidden="true" />
          <p><strong>Keep the agreement clear.</strong> Use chat to confirm the scope, timing and price before work starts.</p>
        </div>
      </Section>

      <Section variant="dark" className="overflow-hidden" eyebrow="Safety is part of the experience" title="Trust grows when the rules are clear" description="Siviq gives people practical tools to make informed choices, protect their accounts and get help when they need it.">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {safetyCards.map(({ icon: Icon, title, body }) => (
            <article key={title} className="rounded-2xl border border-white/12 bg-white/[0.045] p-6 transition hover:border-[#5EEAD4]/40 hover:bg-white/[0.075]">
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[#5EEAD4]/12 text-[#5EEAD4]"><Icon size={21} aria-hidden="true" /></div>
              <h3 className="font-display text-lg font-bold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-white/70">{body}</p>
            </article>
          ))}
        </div>
        <div className="mt-7 flex flex-col gap-5 rounded-2xl border border-white/10 bg-[#111D30] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#5EEAD4]">Always free</p>
            <p className="mt-2 text-lg font-semibold leading-7 text-white">Reporting, blocking and appeals should be available to everyone.</p>
          </div>
          <a href="/safety-standards" className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm font-bold text-white transition hover:border-[#5EEAD4] hover:text-[#5EEAD4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5EEAD4]">
            Read our safety standards <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
      </Section>

      <Section variant="light" className="bg-white" eyebrow="Made for everyday opportunity" title="A little closer to what comes next" description="From a service you have been searching for to a skill you are ready to share, start with the people around you.">
        <Marquee items={[
          { src: mediaSrc('marquee1'), alt: 'Fresh produce stall at a Nairobi market' },
          { src: mediaSrc('marquee2'), alt: 'Local market vendor in Nairobi' },
          { src: mediaSrc('marquee3'), alt: 'Students working together on campus' },
          { src: mediaSrc('marquee4'), alt: 'Textile and fashion stalls in Nairobi' },
        ]} />
      </Section>

      <Section variant="dark" className="text-center" eyebrow="Your next step starts here" title="Bring your campus a little closer">
        <p className="mx-auto mb-8 max-w-2xl text-base leading-7 text-white/75 sm:text-lg">Explore what is happening around you, or share the idea, skill or service you are ready to put into the world.</p>
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a href={site.downloadLinks.android} className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-[#0D9488] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#0F766E]" rel="noreferrer" target="_blank">
            <Download size={18} aria-hidden="true" /> Get Siviq on Google Play
          </a>
          <a href={`mailto:${site.emails.admin}?subject=${encodeURIComponent('SIVIQ founder inquiry')}`} className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-white/25 px-7 py-4 text-sm font-bold text-white transition hover:border-[#5EEAD4] hover:text-[#5EEAD4]">
            <Mail size={17} aria-hidden="true" /> Talk to the Siviq team
          </a>
        </div>
      </Section>
    </>
  )
}