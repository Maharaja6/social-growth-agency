import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function ServiceCard({ service }) {
  const Icon = service.icon
  return <article className="group surface rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:border-orange/40">
    <div className="flex items-start justify-between"><span className="grid h-12 w-12 place-items-center rounded-xl bg-orange/10 text-orange"><Icon size={22}/></span><span className="text-xs font-bold tracking-widest text-slate-600">{service.number}</span></div>
    <h3 className="display mt-7 text-xl font-bold">{service.title}</h3>
    <p className="mt-3 min-h-[72px] text-sm leading-6 text-muted">{service.text}</p>
    <div className="mt-5 flex flex-wrap gap-2">{service.tags.map(tag => <span key={tag} className="rounded-full bg-white/5 px-3 py-1.5 text-[11px] text-slate-300">{tag}</span>)}</div>
    <Link to="/contact" className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-orange">Discuss this service <ArrowUpRight size={16} className="transition group-hover:translate-x-1"/></Link>
  </article>
}
