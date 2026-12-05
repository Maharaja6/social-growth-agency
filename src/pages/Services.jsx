
import {
  Search,
  Lightbulb,
  TrendingUp,
  ArrowRight,
} from 'lucide-react'

import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import ServiceCard from '../components/ServiceCard'
import CTA from '../components/CTA'
import { services } from '../data'

const process = [
  {
    number: '01',
    title: 'Discover',
    description:
      'Understand your business, audience, challenges and goals before choosing the right direction.',
    icon: Search,
  },
  {
    number: '02',
    title: 'Plan & create',
    description:
      'Shape a practical strategy and create meaningful digital experiences around your objectives.',
    icon: Lightbulb,
  },
  {
    number: '03',
    title: 'Launch & improve',
    description:
      'Put the plan into action, review progress and identify opportunities to improve.',
    icon: TrendingUp,
  },
]

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="OUR SERVICES"
        title={
          <>
            Everything your brand needs to move{' '}
            <span className="orange-text">forward.</span>
          </>
        }
        description="Explore connected digital services designed to help your business become more visible, more engaging and easier to discover."
      />

      {/* Services */}
      <section className="section-space">
        <div className="container-width">

          <SectionHeading
            eyebrow="HOW WE CAN HELP"
            title={
              <>
                The right mix for your{' '}
                <span className="orange-text">next move.</span>
              </>
            }
            description="Choose a starting point or combine services into a connected digital strategy."
          />

          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">

            {services.map((service) => (
              <ServiceCard
                key={service.number}
                service={service}
              />
            ))}

          </div>
        </div>
      </section>

      {/* Connected approach */}
      <section className="border-y border-white/10 bg-[#0a192b] py-20 sm:py-24">
        <div className="container-width">

          <div className="grid items-center gap-10 lg:grid-cols-[.8fr_1.2fr]">

            <div>
              <p className="eyebrow">A CONNECTED APPROACH</p>

              <h2 className="display mt-4 text-4xl font-extrabold leading-tight sm:text-5xl">
                More than individual{' '}
                <span className="orange-text">services.</span>
              </h2>

              <p className="mt-5 text-base leading-8 text-muted">
                Digital channels work better when they support one another.
                A clear strategy helps bring your brand message, online
                visibility and customer experience together.
              </p>

            </div>

            <div className="grid gap-4 sm:grid-cols-3">

              {[
                {
                  number: '01',
                  title: 'Strategy',
                  text: 'Start with direction and purpose.',
                },
                {
                  number: '02',
                  title: 'Creativity',
                  text: 'Communicate ideas with clarity.',
                },
                {
                  number: '03',
                  title: 'Execution',
                  text: 'Turn plans into digital experiences.',
                },
              ].map((item) => (
                <div
                  key={item.number}
                  className="rounded-2xl border border-white/10 bg-[#102139] p-5 transition duration-300 hover:-translate-y-1 hover:border-orange/40"
                >
                  <span className="text-sm font-extrabold tracking-widest text-orange">
                    {item.number}
                  </span>

                  <h3 className="display mt-5 text-xl font-bold">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-muted">
                    {item.text}
                  </p>
                </div>
              ))}

            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-space">
        <div className="container-width">

          <SectionHeading
            eyebrow="OUR PROCESS"
            title={
              <>
                Simple steps.{' '}
                <span className="orange-text">Clear focus.</span>
              </>
            }
            description="A straightforward approach to moving from an initial idea to meaningful digital work."
          />

          <div className="relative mt-14 grid gap-6 md:grid-cols-3">

            {process.map(({ number, title, description, icon: Icon }) => (
              <div
                key={number}
                className="surface group relative rounded-2xl border border-white/10 p-7 transition duration-300 hover:-translate-y-2 hover:border-orange/40"
              >
                <div className="flex items-center justify-between">

                  <span className="text-4xl font-extrabold tracking-tight text-white/10">
                    {number}
                  </span>

                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-orange/10 text-orange transition group-hover:bg-orange group-hover:text-[#081629]">
                    <Icon size={22} />
                  </span>

                </div>

                <h3 className="display mt-7 text-2xl font-bold">
                  {title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-muted">
                  {description}
                </p>

                <div className="mt-7 flex items-center gap-2 text-xs font-bold tracking-widest text-orange">
                  STEP {number}
                  <ArrowRight size={15} />
                </div>
              </div>
            ))}

          </div>
        </div>
      </section>

      <CTA />
    </>
  )
}
