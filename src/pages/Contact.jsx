
import { useState } from 'react'
import { Mail, MapPin, MessageCircle, Send } from 'lucide-react'
import PageHero from '../components/PageHero'

const WHATSAPP_NUMBER = ''
const EMAIL_ADDRESS = ''

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  })

  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  const update = e => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setError('')
    setNotice('')
  }

  const submit = e => {
    e.preventDefault()
    setError('')
    setNotice('')

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Please complete your name, email and message.')
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError('Please enter a valid email address.')
      return
    }

    const body = `Hello Social Growth,

Name: ${form.name}
Email: ${form.email}
Phone: ${form.phone}
Service: ${form.service}
Message: ${form.message}`

    if (WHATSAPP_NUMBER) {
      window.open(
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(body)}`,
        '_blank',
        'noopener,noreferrer'
      )
    } else if (EMAIL_ADDRESS) {
      window.location.href =
        `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent('New website enquiry')}&body=${encodeURIComponent(body)}`
    } else {
      setNotice(
        'Thank you for your interest! This website preview is not yet connected to the agency enquiry system.'
      )
    }
  }

  return (
    <>
      <PageHero
        eyebrow="LET'S TALK"
        title={
          <>
            Your next chapter starts with a{' '}
            <span className="orange-text">conversation.</span>
          </>
        }
        description="Have a project in mind or want to explore how digital marketing could support your business? Tell us a little about it."
      />

      <section className="section-space">
        <div className="container-width grid gap-12 lg:grid-cols-[.8fr_1.2fr]">

          {/* Contact Information */}
          <div>
            <p className="eyebrow">GET IN TOUCH</p>

            <h2 className="display mt-4 text-3xl font-extrabold sm:text-4xl">
              Let's make something meaningful.
            </h2>

            <p className="mt-5 leading-8 text-muted">
              Share your goals, questions or challenges.
              The team can follow up to understand what you need
              and discuss possible next steps.
            </p>

            <div className="mt-9 space-y-4">

              {/* Location */}
              <div className="surface flex gap-4 rounded-xl p-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-orange/10 text-orange">
                  <MapPin />
                </span>

                <div>
                  <p className="font-bold">Visit / Location</p>

                  <a
                    href="https://share.google/PhLC8qquqq4IIgcWP"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block text-sm leading-6 text-muted transition hover:text-orange"
                  >
                    Vinayaganagar Road, Kovilpatti,
                    Alampatti II, Tamil Nadu 628502, India

                    <span className="ml-2 font-semibold text-orange">
                      Get Directions ↗
                    </span>
                  </a>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="surface flex gap-4 rounded-xl p-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-orange/10 text-orange">
                  <MessageCircle />
                </span>

                <div>
                  <p className="font-bold">WhatsApp Enquiry</p>
                  <p className="mt-1 text-sm leading-6 text-muted">
                    Contact details available on request.
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="surface flex gap-4 rounded-xl p-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-orange/10 text-orange">
                  <Mail />
                </span>

                <div>
                  <p className="font-bold">Email</p>
                  <p className="mt-1 text-sm leading-6 text-muted">
                    Contact details available on request.
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Contact Form */}
          <form
            onSubmit={submit}
            className="surface rounded-2xl p-6 sm:p-8"
          >
            <h3 className="display text-2xl font-extrabold">
              Tell us about your project
            </h3>

            <p className="mt-2 text-sm text-muted">
              Fields marked with * are required.
            </p>

            <div className="mt-7 grid gap-5 sm:grid-cols-2">

              {/* Name, Email, Phone */}
              {[
                ['name', 'Your name *', 'text'],
                ['email', 'Email address *', 'email'],
                ['phone', 'Phone number', 'tel']
              ].map(([name, label, type]) => (
                <label
                  key={name}
                  className="grid gap-2 text-sm font-semibold text-slate-200"
                >
                  {label}

                  <input
                    name={name}
                    type={type}
                    value={form[name]}
                    onChange={update}
                    required={name === 'name' || name === 'email'}
                    className="rounded-xl border border-white/10 bg-[#09182a] px-4 py-3 outline-none transition placeholder:text-slate-600 focus:border-orange"
                    placeholder={
                      name === 'name'
                        ? 'Your name'
                        : name === 'email'
                        ? 'you@example.com'
                        : 'Your phone number'
                    }
                  />
                </label>
              ))}

              {/* Service */}
              <label className="grid gap-2 text-sm font-semibold text-slate-200 sm:col-span-2">
                What are you interested in?

                <select
                  name="service"
                  value={form.service}
                  onChange={update}
                  className="rounded-xl border border-white/10 bg-[#09182a] px-4 py-3 outline-none focus:border-orange"
                >
                  <option value="">Choose a service</option>

                  {[
                    'Social Media Marketing',
                    'SEO',
                    'Google & Meta Ads',
                    'Lead Generation',
                    'Website Development',
                    'Personal Branding',
                    'Other'
                  ].map(s => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </label>

              {/* Message */}
              <label className="grid gap-2 text-sm font-semibold text-slate-200 sm:col-span-2">
                Your message *

                <textarea
                  name="message"
                  value={form.message}
                  onChange={update}
                  required
                  rows="5"
                  placeholder="Tell us about your business and what you would like to achieve..."
                  className="resize-y rounded-xl border border-white/10 bg-[#09182a] px-4 py-3 outline-none placeholder:text-slate-600 focus:border-orange"
                />
              </label>

            </div>

            {/* Validation Error */}
            {error && (
              <p
                role="alert"
                className="mt-4 rounded-lg border border-red-400/30 bg-red-400/10 p-3 text-sm text-red-300"
              >
                {error}
              </p>
            )}

            {/* Preview Notice */}
            {notice && (
              <p
                role="status"
                className="mt-4 rounded-lg border border-white/10 bg-white/5 p-3 text-sm leading-6 text-slate-300"
              >
                {notice}
              </p>
            )}

            <button
              type="submit"
              className="btn-primary mt-6 w-full sm:w-auto"
            >
              Send Enquiry <Send size={16} />
            </button>

            <p className="mt-4 text-xs leading-5 text-slate-500">
              This is a website preview. Enquiry submission
              will be enabled after the agency confirms its
              official contact details.
            </p>

          </form>
        </div>
      </section>
    </>
  )
}
