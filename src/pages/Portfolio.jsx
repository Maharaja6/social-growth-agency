import { useMemo, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import PageHero from '../components/PageHero'
import CTA from '../components/CTA'
import { projects } from '../data'

const categories = ['All', 'Social Media', 'SEO', 'Paid Ads', 'Web Design']
export default function Portfolio() {
  const [filter, setFilter] = useState('All')
  const visible = useMemo(() => filter === 'All' ? projects : projects.filter(p => p.category === filter), [filter])
  return <><PageHero eyebrow="SELECTED WORK" title={<>A glimpse of what digital ideas can <span className="orange-text">become.</span></>} description="Explore illustrative concepts across social media, search, paid campaigns and web design. These samples demonstrate creative direction, not verified client outcomes."/>
    <section className="section-space"><div className="container-width"><div className="flex flex-wrap gap-2">{categories.map(c=><button key={c} onClick={()=>setFilter(c)} className={`rounded-full border px-5 py-2.5 text-sm font-bold transition ${filter===c ? 'border-orange bg-orange text-ink' : 'border-white/15 text-slate-300 hover:border-orange/60'}`}>{c}</button>)}</div>
      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">{visible.map(p=><article key={p.id} className="group overflow-hidden rounded-2xl border border-white/10 bg-[#0d1d31]"><div className={`relative grid aspect-[1.35] place-items-center overflow-hidden bg-gradient-to-br ${p.tone}`}><span className="display text-8xl font-extrabold text-white/20 transition duration-500 group-hover:scale-110">{p.initials}</span><span className="absolute left-5 top-5 rounded-full border border-white/20 bg-ink/60 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider">{p.type}</span><span className="absolute bottom-5 right-5 grid h-10 w-10 place-items-center rounded-full bg-orange text-ink"><ArrowUpRight size={18}/></span></div><div className="p-6"><p className="text-xs font-bold uppercase tracking-widest text-orange">{p.category}</p><h2 className="display mt-2 text-xl font-bold">{p.title}</h2><p className="mt-3 text-sm leading-7 text-muted">{p.description}</p></div></article>)}</div>
      <div className="mt-10 rounded-xl border border-orange/20 bg-orange/5 p-5 text-sm leading-7 text-orange">
      <p>
        Portfolio Disclaimer: The projects showcased in this section are
        illustrative concept works created to demonstrate creative direction
        and digital capabilities. Official client projects and verified
        campaign results can be added as they become available.
      </p>
      </div>
    </div></section><CTA/>
  </>
}
