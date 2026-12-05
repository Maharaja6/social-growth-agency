import { ArrowUpRight, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function CTA() {
  return <section className="container-width pb-24"><div className="relative overflow-hidden rounded-[28px] border border-orange/25 bg-gradient-to-br from-[#182b43] to-[#0d1a2d] px-7 py-12 sm:px-12 md:py-16">
    <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full bg-orange/15 blur-3xl"/><div className="relative max-w-2xl"><span className="inline-flex items-center gap-2 rounded-full border border-orange/30 bg-orange/10 px-3 py-1.5 text-xs font-bold text-orange"><Sparkles size={13}/> READY WHEN YOU ARE</span><h2 className="display mt-6 text-3xl font-extrabold leading-tight sm:text-5xl">Have a goal? Let's make it <span className="orange-text">grow.</span></h2><p className="mt-5 max-w-xl leading-7 text-muted">Tell us where you want to go. We'll help you explore the right digital next step.</p><Link to="/contact" className="btn-primary mt-8">Start a project <ArrowUpRight size={17}/></Link></div>
  </div></section>
}
