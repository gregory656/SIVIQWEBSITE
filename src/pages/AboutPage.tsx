import { TextReveal } from '../components/ui/TextReveal'
import { Section } from '../components/ui/Section'
import { Seo } from '../components/ui/Seo'

const values = ['Trust', 'Opportunity', 'Transparency', 'Community', 'Craft']

export function AboutPage() {
  return (
    <>
      <Seo
        title="About | SIVIQ"
        description="SIVIQ is a campus-first social commerce and freelance marketplace — your campus, your market, your network."
      />

      <Section eyebrow="About us" title="Your Campus. Your Market. Your Network." variant="light">
        <div className="grid gap-12 md:grid-cols-12 items-start">
          <div className="md:col-span-6">
            <TextReveal tag="h2" className="display-md mb-6" delay={0.1}>
              What is SIVIQ?
            </TextReveal>
            <p className="body-lg mb-8">
              SIVIQ is a campus-first social commerce and freelance marketplace that connects buyers, independent service providers, student entrepreneurs, and local businesses. It combines social networking, freelance services, local commerce, direct communication, trust and reputation, and transaction infrastructure into one platform.
            </p>
            <TextReveal tag="h2" className="display-md mb-6" delay={0.25}>
              Mission
            </TextReveal>
            <p className="body-lg">
              Make it easier for people to find trustworthy service providers, monetize their skills, discover products, and participate in local commerce.
            </p>
          </div>
          <div className="md:col-span-6 border-l border-[#E7E7E0] pl-12 md:pl-0 md:border-l-0 md:pt-12 relative">
            <TextReveal tag="h2" className="display-md mb-6" delay={0.4}>
              Vision
            </TextReveal>
            <p className="body-lg mb-8">
              A trusted digital ecosystem where anyone can discover opportunities, offer skills, find services, exchange products, and grow a business through meaningful connections.
            </p>
            <TextReveal tag="h2" className="display-md mb-6" delay={0.55}>
              Where we start
            </TextReveal>
            <p className="body-lg">
              Kenyan campuses and surrounding communities — then towns, universities, and broader local commerce. SIVIQ is not a conventional social network; its purpose is to turn social connections into economic opportunity.
            </p>
          </div>
        </div>
        <hr className="divider mt-16" aria-hidden="true" />
      </Section>

      <Section eyebrow="Core values" title="The principles behind SIVIQ" variant="dark">
        <div className="grid gap-y-8 md:grid-cols-5">
          {values.map((value, i) => (
            <div key={value} className="border-b border-white/10 pb-6 last:border-b-0">
              <span className="text-xs font-black text-[#0D9488]">{i + 1}</span>
              <h3 className="mt-2 font-bold text-lg text-white">{value}</h3>
            </div>
          ))}
        </div>
      </Section>
    </>
  )
}
