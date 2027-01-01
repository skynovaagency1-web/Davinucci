import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Check, Clock3, Instagram, Mail, MapPin, Phone } from 'lucide-react'
import { useApp } from '../store/AppContext'

const topics = ['General question', 'Order support', 'Partner with us', 'Press & media', 'Feedback']

export default function ContactPage() {
  const { notify, navigate } = useApp()
  const [form, setForm] = useState({ name: '', email: '', topic: topics[0], message: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [sent, setSent] = useState(false)

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const next: Record<string, string> = {}
    if (!form.name.trim()) next.name = 'Please tell us your name'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Enter a valid email address'
    if (form.message.trim().length < 10) next.message = 'A little more detail, please (10+ characters)'
    setErrors(next)
    if (Object.keys(next).length) return
    setSent(true)
    notify('Message sent — we\'ll be in touch shortly')
  }

  return (
    <section className="mx-auto mt-10 grid max-w-[1040px] gap-5 lg:grid-cols-[1.15fr_0.85fr]">
      <div className="rounded-[22px] border border-white/70 bg-white/90 p-5 backdrop-blur-md sm:p-7">
        {sent ? (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex min-h-[380px] flex-col items-center justify-center text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-sage text-white"><Check size={24} strokeWidth={2.5} /></span>
            <h2 className="editorial mt-5 text-[34px] leading-none text-ink">Message received.</h2>
            <p className="mt-2 max-w-[340px] text-[12.5px] leading-relaxed text-muted">Thanks, {form.name.split(' ')[0]}. Our atelier team reads every note and will reply to {form.email} within one business day.</p>
            <button onClick={() => { setSent(false); setForm({ name: '', email: '', topic: topics[0], message: '' }) }} className="pill mt-6 h-10 border-ink bg-ink px-5 text-[12px] font-semibold text-champagne">Send another</button>
          </motion.div>
        ) : (
          <form onSubmit={submit} noValidate>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold">Write to us</p>
            <h2 className="editorial mt-1.5 text-[32px] leading-none text-ink">What's on your mind?</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <Field label="Your name" error={errors.name}>
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Jane Doe" className="field-input" />
              </Field>
              <Field label="Email address" error={errors.email}>
                <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="jane@example.com" className="field-input" />
              </Field>
            </div>
            <div className="mt-4">
              <Field label="Topic" error="">
                <select value={form.topic} onChange={(e) => setForm({ ...form, topic: e.target.value })} className="field-input">
                  {topics.map((t) => <option key={t}>{t}</option>)}
                </select>
              </Field>
            </div>
            <div className="mt-4">
              <Field label="Message" error={errors.message}>
                <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value.slice(0, 600) })} rows={5} placeholder="Tell us everything…" className="field-input resize-none" />
              </Field>
              <p className="mt-1 text-right text-[10.5px] text-muted">{form.message.length}/600</p>
            </div>
            <button type="submit" className="btn-gold mt-3 h-11 w-full">Send message <ArrowRight size={15} /></button>
            <p className="mt-3 text-center text-[10.5px] text-muted">Typical reply time: under 24 hours, Monday to Saturday.</p>
          </form>
        )}
      </div>

      <div className="space-y-4">
        <div className="rounded-[22px] border border-white/70 bg-white/90 p-5 backdrop-blur-md">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold">The atelier</p>
          <div className="mt-4 space-y-4">
            <Info icon={<Mail size={15} />} label="Email" value="hello@davinucci.com" />
            <Info icon={<Phone size={15} />} label="Phone" value="+256 700 204 880" />
            <Info icon={<MapPin size={15} />} label="Studio" value="14 Acacia Avenue, Kololo, Kampala" />
            <Info icon={<Clock3 size={15} />} label="Delivering daily" value="11:00 AM – 11:00 PM" />
          </div>
        </div>
        <div className="rounded-[22px] border border-white/70 bg-white/90 p-5 backdrop-blur-md">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold">Elsewhere</p>
          <p className="mt-2 text-[12px] leading-relaxed text-muted">Behind-the-scenes from the kitchens, new boards, and the dishes we can't stop thinking about.</p>
          <div className="mt-4 flex gap-2">
            <button onClick={() => notify('Find us at @davinucci on Instagram')} className="pill h-9 gap-2 px-3.5 text-[12px]"><Instagram size={14} /> Instagram</button>
            <button onClick={() => notify('Find us at @davinucci on X')} className="pill h-9 gap-2 px-3.5 text-[12px]"><span className="text-[13px] font-bold">𝕏</span> X</button>
          </div>
        </div>
        <button onClick={() => navigate('/atelier')} className="flex w-full items-center justify-between rounded-[22px] border border-white/70 bg-ink px-5 py-4 text-left text-champagne backdrop-blur-md transition-colors hover:bg-gold">
          <span>
            <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-brightgold">Curious?</span>
            <span className="editorial mt-0.5 block text-[23px] leading-none">Meet the atelier</span>
          </span>
          <ArrowRight size={18} />
        </button>
      </div>
    </section>
  )
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[11.5px] font-semibold text-ink">{label}</span>
      {children}
      {error && <span className="mt-1 block text-[10.5px] font-medium text-gold">{error}</span>}
    </label>
  )
}

function Info({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-champagne/60 text-gold">{icon}</span>
      <div>
        <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-muted">{label}</p>
        <p className="mt-0.5 text-[12.5px] font-medium text-ink">{value}</p>
      </div>
    </div>
  )
}
