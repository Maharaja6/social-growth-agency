import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import ServiceCard from '../components/ServiceCard'
import CTA from '../components/CTA'
import { services } from '../data'

export default function Services() {
  return <><PageHero eyebrow="OUR SERVICES" title={<>Everything your brand needs to move <span className="orange-text">forward.</span></>} description="Explore connected digital services designed to help your business become more visible, more engaging and easier to discover."/>
    <section className="section-space"><div className="container-width"><SectionHeading eyebrow="HOW WE CAN HELP" title="The right mix for your next move." description="Choose a starting point or combine services into a connected digital strategy."/><div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">{services.map(s=><ServiceCard key={s.number} service={s}/>)}</div></div></section>
    <section className="border-y border-white/10 bg-[#0a192b] py-20"><div className="container-width grid gap-8 md:grid-cols-3"><div><p className="eyebrow">OUR PROCESS</p><h2 className="display mt-3 text-3xl font-extrabold">Simple steps. <span className="orange-text">Clear focus.</span></h2></div>{[['01','Discover','We learn about your business, audience and goals.'],['02','Plan & create','We shape a practical plan and create the right digital assets.'],['03','Launch & improve','We review what is working and identify the next opportunity.']].map(([n,t,d])=><div key={n} className="border-t border-white/15 pt-5"><span className="text-sm font-extrabold text-orange">{n}</span><h3 className="mt-3 text-xl font-bold">{t}</h3><p className="mt-3 text-sm leading-7 text-muted">{d}</p></div>)}</div></section><CTA/>
  </>
}
