export default function SectionHeading({ eyebrow, title, description, center = false }) {
  return <div className={`${center ? 'mx-auto text-center' : ''} max-w-2xl`}>
    <p className="eyebrow">{eyebrow}</p>
    <h2 className="display mt-4 text-3xl font-extrabold leading-tight text-white sm:text-4xl md:text-5xl">{title}</h2>
    {description && <p className={`mt-5 text-base leading-7 text-muted ${center ? 'mx-auto' : ''} max-w-xl`}>{description}</p>}
  </div>
}
