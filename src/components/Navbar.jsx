import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, ArrowUpRight } from 'lucide-react'

const links = [
  ['Home', '/'], ['About', '/about'], ['Services', '/services'], ['Portfolio', '/portfolio'], ['Contact', '/contact']
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const active = ({ isActive }) => `text-sm font-semibold transition hover:text-orange ${isActive ? 'text-orange' : 'text-slate-300'}`
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/90 backdrop-blur-xl">
      <div className="container-width flex h-[76px] items-center justify-between">
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-orange text-lg font-black text-ink">S.</span>
          <span className="leading-tight"><span className="display block text-lg font-extrabold tracking-tight">Social Growth</span><span className="block text-[9px] font-bold uppercase tracking-[.24em] text-slate-400">Digital Marketing Agency</span></span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map(([label, to]) => <NavLink key={to} to={to} end={to === '/'} className={active}>{label}</NavLink>)}
        </nav>
        <Link to="/contact" className="btn-primary hidden !px-5 !py-3 text-sm md:inline-flex">Let's Talk <ArrowUpRight size={16}/></Link>
        <button aria-label="Toggle menu" onClick={() => setOpen(!open)} className="rounded-lg border border-white/10 p-2 text-white md:hidden">{open ? <X/> : <Menu/>}</button>
      </div>
      {open && <nav className="border-t border-white/10 bg-ink px-4 py-4 md:hidden">{links.map(([label, to]) => <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(false)} className={({isActive}) => `block rounded-lg px-3 py-3 text-sm font-semibold ${isActive ? 'bg-white/5 text-orange' : 'text-slate-200'}`}>{label}</NavLink>)}<Link to="/contact" onClick={() => setOpen(false)} className="btn-primary mt-3 w-full">Let's Talk <ArrowUpRight size={16}/></Link></nav>}
    </header>
  )
}
