
import {
  HeartHandshake,
  Lightbulb,
  Compass,
  ShieldCheck,
  Target,
  Eye,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react'

import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import CTA from '../components/CTA'

const values = [
  {
    icon: HeartHandshake,
    title: 'People-first thinking',
    text: 'We begin by understanding the people behind every business and the audiences they want to reach.',
  },
  {
    icon: Lightbulb,
    title: 'Curiosity & creativity',
    text: 'We explore fresh ideas and thoughtful ways to communicate a brand’s value.',
  },
  {
    icon: Compass,
    title: 'Purposeful strategy',
    text: 'Every activity should have a direction and a clear connection to the bigger goal.',
  },
  {
    icon: ShieldCheck,
    title: 'Honest collaboration',
    text: 'Clear expectations and straightforward communication create stronger partnerships.',
  },
]

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="ABOUT SOCIAL GROWTH"
        title={
          <>
            A growth partner for brands with{' '}
            <span className="orange-text">ambition.</span>
          </>
        }
        description="We believe digital marketing works best when strategy, creativity and meaningful communication come together."
      />

      {/* Our Approach */}
      <section className="section-space">
        <div className="container-width grid items-center gap-12 lg:grid-cols-2 lg:gap-20">

          <div>
            <p className="eyebrow">OUR APPROACH</p>

            <h2 className="display mt-4 text-4xl font-extrabold leading-tight sm:text-5xl">
              Make digital feel a little more{' '}
              <span className="orange-text">human.</span>
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-muted">
              Strong digital presence starts with understanding people.
              We bring strategy, creative thinking and digital experiences
              together to help businesses communicate their value.
            </p>

            <p className="mt-4 max-w-xl text-base leading-8 text-muted">
              From brand communication and social media to search visibility
              and website experiences, every element should work towards
              a meaningful business goal.
            </p>

            <a
              href="/services"
              className="mt-8 inline-flex items-center gap-2 font-bold text-orange transition hover:gap-3"
            >
              Explore our services
              <ArrowUpRight size={18} />
            </a>
          </div>

          {/* Visual panel */}
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#142a45] via-[#102139] to-[#091727] p-6 sm:p-9">

            <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-orange/10 blur-3xl" />

            <div className="relative">

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold tracking-[.2em] text-slate-400">
                    THE BIG PICTURE
                  </p>
                  <h3 className="display mt-2 text-2xl font-extrabold">
                    Growth starts with clarity.
                  </h3>
                </div>

                <span className="grid h-12 w-12 place-items-center rounded-xl bg-orange text-[#081629]">
                  <Sparkles size={23} />
                </span>
              </div>

              <div className="my-9 space-y-4">

                {[
                  ['01', 'Understand', 'Know the business and its audience.'],
                  ['02', 'Create', 'Turn ideas into meaningful experiences.'],
                  ['03', 'Improve', 'Learn, refine and move forward.'],
                ].map(([number, title, description]) => (
                  <div
                    key={number}
                    className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#0a192b]/80 p-4 transition hover:border-orange/40"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-orange/10 text-sm font-extrabold text-orange">
                      {number}
                    </span>

                    <div>
                      <h4 className="font-bold text-white">{title}</h4>
                      <p className="mt-1 text-sm leading-6 text-muted">
                        {description}
                      </p>
                    </div>
                  </div>
                ))}

              </div>

              <p className="border-t border-white/10 pt-5 text-xs leading-6 tracking-wide text-slate-500">
                A thoughtful approach to building a stronger digital presence.
              </p>

            </div>
          </div>

        </div>
      </section>

      {/* Values */}
      <section className="border-y border-white/10 bg-[#0a192b] py-20 sm:py-24">
        <div className="container-width">

          <SectionHeading
            eyebrow="WHAT GUIDES US"
            title={
              <>
                The values behind the{' '}
                <span className="orange-text">work.</span>
              </>
            }
            description="A strong digital partnership is built on more than deliverables. It starts with the right mindset."
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

            {values.map(({ icon: Icon, title, text }, i) => (
              <div
                key={title}
                className="surface group rounded-2xl border border-white/10 p-6 transition duration-300 hover:-translate-y-2 hover:border-orange/40"
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-orange/10 text-orange transition group-hover:bg-orange group-hover:text-[#081629]">
                    <Icon size={22} />
                  </span>

                  <span className="text-sm font-bold tracking-widest text-slate-600">
                    0{i + 1}
                  </span>
                </div>

                <h3 className="display mt-7 text-xl font-bold">
                  {title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-muted">
                  {text}
                </p>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="section-space">
        <div className="container-width">

          <SectionHeading
            eyebrow="OUR DIRECTION"
            title={
              <>
                Built around a{' '}
                <span className="orange-text">clear purpose.</span>
              </>
            }
            description="A simple direction for creating meaningful digital experiences and stronger brand connections."
          />

          <div className="mt-12 grid gap-5 md:grid-cols-2">

            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#142a45] to-[#0b1a2c] p-8 sm:p-10">

              <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-orange/10 blur-3xl" />

              <div className="relative">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-orange/10 text-orange">
                  <Target size={23} />
                </span>

                <p className="eyebrow mt-7">OUR MISSION</p>

                <h3 className="display mt-3 text-3xl font-extrabold">
                  Make growth more accessible.
                </h3>

                <p className="mt-5 text-sm leading-8 text-muted">
                  Help businesses make confident digital decisions through
                  useful strategy, creative communication and practical
                  digital solutions.
                </p>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#142a45] to-[#0b1a2c] p-8 sm:p-10">

              <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-orange/10 blur-3xl" />

              <div className="relative">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-orange/10 text-orange">
                  <Eye size={23} />
                </span>

                <p className="eyebrow mt-7">OUR VISION</p>

                <h3 className="display mt-3 text-3xl font-extrabold">
                  Create a stronger digital future.
                </h3>

                <p className="mt-5 text-sm leading-8 text-muted">
                  Build meaningful digital experiences that help brands
                  connect with people, communicate with clarity and
                  discover new opportunities.
                </p>
              </div>
            </div>

          </div>

          <p className="mt-6 text-xs leading-6 text-slate-500">
            Mission and vision statements are proposed website copy and
            should be confirmed with the agency before final publication.
          </p>

        </div>
      </section>

      <CTA />
    </>
  )
}
