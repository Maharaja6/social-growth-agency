export default function PageHero({ eyebrow, title, description }) {
  return <section className="relative overflow-hidden border-b border-white/10 py-20 sm:py-28"><div className="absolute inset-0 grid-glow opacity-40"/><div className="absolute -right-24 top-0 h-80 w-80 rounded-full bg-orange/10 blur-[100px]"/><div className="container-width relative"><p className="eyebrow">{eyebrow}</p><h1 className="display mt-5 max-w-4xl text-4xl font-extrabold leading-[1.08] sm:text-6xl">{title}</h1><p className="mt-6 max-w-2xl text-base leading-8 text-muted">{description}</p></div></section>
}
