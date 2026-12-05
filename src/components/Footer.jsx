import { Link } from 'react-router-dom'
import { ArrowUpRight, Instagram, Linkedin, Facebook, Mail, MapPin } from 'lucide-react'

export default function Footer() {
  return <footer className="border-t border-white/10 bg-[#06101e]">
    <div className="container-width grid gap-12 py-14 md:grid-cols-[1.5fr_1fr_1fr]">
      <div><Link to="/" className="display text-2xl font-extrabold">social growth<span className="orange-text">.</span></Link><p className="mt-4 max-w-sm text-sm leading-7 text-muted">Ideas, strategy and digital experiences that help ambitious businesses move forward.</p><div className="mt-6 flex gap-3"><a aria-label="Instagram" href="https://www.instagram.com/" target="_blank" rel="noreferrer" className="rounded-full border border-white/10 p-3 hover:border-orange"><Instagram size={17}/></a><a aria-label="Facebook" href="https://www.facebook.com/" target="_blank" rel="noreferrer" className="rounded-full border border-white/10 p-3 hover:border-orange"><Facebook size={17}/></a><a aria-label="LinkedIn" href="https://www.linkedin.com/" target="_blank" rel="noreferrer" className="rounded-full border border-white/10 p-3 hover:border-orange"><Linkedin size={17}/></a></div></div>
      <div><h3 className="font-bold">Explore</h3><div className="mt-5 grid gap-3 text-sm text-muted"><Link className="hover:text-orange" to="/about">About us</Link><Link className="hover:text-orange" to="/services">Our services</Link><Link className="hover:text-orange" to="/portfolio">Portfolio</Link><Link className="hover:text-orange" to="/contact">Contact</Link></div></div>
      <div><h3 className="font-bold">Get in touch</h3><div className="mt-5 grid gap-4 text-sm text-muted"><p className="flex gap-3"><Mail size={17} className="shrink-0 text-orange"/> Tell us about your project</p><p className="flex gap-3"><MapPin size={17} className="shrink-0 text-orange"/> Vinayaganagar Road, Kovilpatti, Alampatti II, Tamil Nadu 628502, India</p><Link to="/contact" className="inline-flex items-center gap-2 font-bold text-orange">Start a conversation <ArrowUpRight size={15}/></Link></div></div>
    </div>
    <div className="border-t border-white/10"><div className="container-width flex flex-col justify-between gap-2 py-5 text-xs text-slate-500 sm:flex-row"><span>© {new Date().getFullYear()} Social Growth. All rights reserved.</span><span>Built for better digital growth.</span></div></div>
  </footer>
}
