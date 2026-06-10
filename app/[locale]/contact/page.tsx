'use client'

import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { CONTACT } from '@/lib/constants'

// ── Animation helpers ──────────────────────────────────────
const fadeUp   = { hidden: { opacity: 0, y: 32 },  visible: { opacity: 1, y: 0 } }
const fadeLeft = { hidden: { opacity: 0, x: -40 }, visible: { opacity: 1, x: 0 } }
const fadeRight= { hidden: { opacity: 0, x: 40 },  visible: { opacity: 1, x: 0 } }
const scaleIn  = { hidden: { opacity: 0, scale: 0.92 }, visible: { opacity: 1, scale: 1 } }

function AnimSection({ children, className = '', delay = 0, variants = fadeUp }: {
  children: React.ReactNode; className?: string; delay?: number
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  variants?: any
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div ref={ref} variants={variants} initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      transition={{ duration: 0.65, delay, ease: "easeInOut" }}
      className={className}>
      {children}
    </motion.div>
  )
}

// ── Contact info cards ─────────────────────────────────────
const INFO_CARDS = [
  {
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.07 1.18 2 2 0 012.07 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.1 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
      </svg>
    ),
    iconBg: 'bg-orange',
    title: 'Call Us',
    titleSi: 'දුරකතනය',
    lines: [CONTACT.phone1Display, CONTACT.phone2Display],
    href: `tel:${CONTACT.phone1}`,
  },
  {
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884"/>
      </svg>
    ),
    iconBg: 'bg-[#25D366]',
    title: 'WhatsApp',
    titleSi: 'ඉක්මන් පිළිතුර',
    lines: ['Pre-Order & Enquiries', 'Fast Reply Guaranteed'],
    href: CONTACT.whatsappUrl,
  },
  {
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
        <polyline points="22,6 12,13 2,6"/>
      </svg>
    ),
    iconBg: 'bg-blue-500',
    title: 'Email Us',
    titleSi: 'විද්‍යුත් තැපෑල',
    lines: [CONTACT.email],
    href: `mailto:${CONTACT.email}`,
  },
  {
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
        <circle cx="12" cy="10" r="3"/>
      </svg>
    ),
    iconBg: 'bg-purple-500',
    title: 'Visit Us',
    titleSi: 'No.218 කුරුණෑගල පාර, දඹුල්ල',
    lines: ['No.218 Kurunegala Road', 'Dambulla, Sri Lanka'],
    href: 'https://maps.app.goo.gl/mNvdmrDnghDnYvZG8',
  },
]

const SOCIAL = [
  { name: 'Facebook',  href: CONTACT.facebook,  icon: 'f', bg: 'bg-[#1877F2]' },
  { name: 'YouTube',   href: CONTACT.youtube,   icon: '▶', bg: 'bg-[#FF0000]' },
  { name: 'TikTok',    href: CONTACT.tiktok,    icon: '♪', bg: 'bg-[#010101]' },
  { name: 'Instagram', href: CONTACT.instagram, icon: '◉', bg: 'bg-gradient-to-br from-[#f09433] via-[#dc2743] to-[#bc1888]' },
]

// ── Floating label input ───────────────────────────────────
function FloatingInput({ label, type = 'text', value, onChange, rows }: {
  label: string; type?: string; value: string
  onChange: (v: string) => void; rows?: number
}) {
  const [focused, setFocused] = useState(false)
  const active = focused || value.length > 0
  const cls = `w-full bg-white border-2 rounded-xl px-4 pt-6 pb-3 text-gray-900 text-sm focus:outline-none transition-colors duration-200 resize-none ${
    focused ? 'border-navy' : 'border-gray-200 hover:border-gray-300'
  }`
  return (
    <div className="relative">
      <label className={`absolute left-4 transition-all duration-200 pointer-events-none font-medium ${
        active ? 'top-2 text-[10px] text-navy' : 'top-[18px] text-sm text-gray-400'
      }`}>{label}</label>
      {rows ? (
        <textarea rows={rows} value={value} onChange={e => onChange(e.target.value)}
          onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
          className={cls} />
      ) : (
        <input type={type} value={value} onChange={e => onChange(e.target.value)}
          onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
          className={cls} />
      )}
    </div>
  )
}

export default function ContactPage() {
  const [name, setName]       = useState('')
  const [phone, setPhone]     = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [sent, setSent]       = useState(false)

  const handleSubmit = (e: React.SyntheticEvent) => {
    e.preventDefault()
    const text = encodeURIComponent(`*New Enquiry from Website*\n\nName: ${name}\nPhone: ${phone}\nSubject: ${subject}\n\n${message}`)
    window.open(`${CONTACT.whatsappUrl}?text=${text}`, '_blank')
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <div className="bg-white">

      {/* ══════════════════════════════════════════════════
          HERO
      ══════════════════════════════════════════════════ */}
      <section className="relative bg-navy overflow-hidden pt-24 sm:pt-32 pb-20 sm:pb-28 px-4">
        {/* Subtle background orbs */}
        <motion.div
          animate={{ x: [0, 24, 0], y: [0, -16, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-orange/8 rounded-full blur-3xl pointer-events-none" />
        <motion.div
          animate={{ x: [0, -16, 0], y: [0, 20, 0] }}
          transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-20 -left-20 w-[400px] h-[400px] bg-white/5 rounded-full blur-3xl pointer-events-none" />

        {/* Grid dots */}
        <div className="absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage: 'radial-gradient(white 1px,transparent 1px)', backgroundSize: '32px 32px' }} />

        {/* Left transparent white rectangle */}
        <div className="absolute left-0 top-0 bottom-0 w-48 bg-white/10 pointer-events-none" aria-hidden="true" />

        {/* Right transparent white rectangle */}
        <div className="absolute right-0 top-0 bottom-0 w-48 bg-white/10 pointer-events-none" aria-hidden="true" />

        <div className="relative max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="inline-block bg-orange/15 text-orange text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest mb-6 border border-orange/20">
              📬 Get In Touch
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="text-5xl sm:text-7xl font-extrabold text-white leading-tight tracking-tight mb-4">
            Let&apos;s Talk<br />
            <span className="text-orange">Business</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2 }}
            className="text-blue-200/80 text-lg sm:text-xl max-w-xl mx-auto mb-10 font-sinhala-body leading-relaxed">
            ඔබේ ව්‍යාපාරය ඉදිරියට ගෙනයාමට HDB Engineering Lanka සූදානම්
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-3 justify-center">
            <motion.a href={CONTACT.whatsappUrl} target="_blank" rel="noopener noreferrer"
              whileHover={{ y: -2, boxShadow: '0 12px 32px rgba(37,211,102,0.35)' }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center justify-center gap-2 bg-whatsapp hover:bg-green-400 text-white font-bold px-8 py-4 rounded-2xl text-base transition-colors shadow-lg">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.136.564 4.14 1.546 5.875L0 24l6.335-1.517A11.955 11.955 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.806 9.806 0 01-5.012-1.379l-.361-.214-3.746.897.941-3.636-.235-.375A9.807 9.807 0 012.182 12C2.182 6.57 6.57 2.182 12 2.182S21.818 6.57 21.818 12 17.43 21.818 12 21.818z"/></svg>
              WhatsApp Us Now
            </motion.a>
            <motion.a href={`tel:${CONTACT.phone1}`}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur text-white font-bold px-8 py-4 rounded-2xl text-base transition-colors border border-white/15">
              📞 {CONTACT.phone1Display}
            </motion.a>
          </motion.div>
        </div>

      </section>

      {/* ══════════════════════════════════════════════════
          INFO CARDS
      ══════════════════════════════════════════════════ */}
      <section className="px-4 bg-navy -mt-1 pt-10 pb-0">
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {INFO_CARDS.map((card, i) => (
            <AnimSection key={card.title} delay={i * 0.08} variants={scaleIn}>
              <motion.a
                href={card.href}
                target={card.href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                whileHover={{ y: -6, boxShadow: '0 20px 50px rgba(10,37,64,0.30)' }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                className="flex flex-col items-center text-center px-6 pt-7 pb-7 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-lg cursor-pointer group"
              >
                <div className={`w-14 h-14 rounded-2xl ${card.iconBg} text-white flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-md`}>
                  {card.svg}
                </div>
                <h3 className="font-extrabold text-white text-lg mb-1">{card.title}</h3>
                <p className="text-blue-300 text-xs font-sinhala-body mb-3 leading-snug">{card.titleSi}</p>
                {card.lines.map(line => (
                  <p key={line} className="text-white font-bold text-sm leading-snug">{line}</p>
                ))}
                <span className="mt-4 text-xs font-bold text-orange opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  Tap to connect →
                </span>
              </motion.a>
            </AnimSection>
          ))}
        </div>
        {/* Wave into white */}
        <div className="mt-10">
          <svg viewBox="0 0 1440 60" fill="none" className="w-full block">
            <path d="M0 60V30C360 0 720 60 1080 30C1260 15 1380 45 1440 30V60H0Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          FORM + RIGHT COLUMN
      ══════════════════════════════════════════════════ */}
      <section className="bg-white py-20 px-4">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-start">

          {/* ── FORM ── */}
          <AnimSection variants={fadeLeft}>
            <span className="inline-block bg-navy/8 text-navy text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest mb-4 border border-navy/10">
              📝 Send a Message
            </span>
            <h2 className="text-4xl font-extrabold text-navy mb-2">Write to Us</h2>
            <p className="text-gray-500 mb-8 font-sinhala-body">
              ඔබේ ප්‍රශ්නය WhatsApp හරහා ලැබේ — ඉක්මන් පිළිතුරක්
            </p>

            <div className="bg-white rounded-2xl p-8 shadow-xl">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <FloatingInput label="Your Name / ඔබේ නම" value={name} onChange={setName} />
                  <FloatingInput label="Phone Number" type="tel" value={phone} onChange={setPhone} />
                </div>
                <FloatingInput label="Subject / විෂය" value={subject} onChange={setSubject} />
                <FloatingInput label="Your Message / ඔබේ ප්‍රශ්නය" value={message} onChange={setMessage} rows={5} />

                <motion.button
                  type="submit"
                  whileHover={{ y: -2, boxShadow: '0 12px 32px rgba(37,211,102,0.3)' }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center justify-center gap-2 bg-whatsapp hover:bg-green-500 text-white font-bold py-4 rounded-xl text-base transition-colors shadow-md"
                >
                  {sent ? (
                    <><span>✅</span> Message Sent via WhatsApp!</>
                  ) : (
                    <>
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.136.564 4.14 1.546 5.875L0 24l6.335-1.517A11.955 11.955 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.806 9.806 0 01-5.012-1.379l-.361-.214-3.746.897.941-3.636-.235-.375A9.807 9.807 0 012.182 12C2.182 6.57 6.57 2.182 12 2.182S21.818 6.57 21.818 12 17.43 21.818 12 21.818z"/></svg>
                      Send via WhatsApp
                    </>
                  )}
                </motion.button>
              </form>
            </div>
          </AnimSection>

          {/* ── RIGHT COLUMN ── */}
          <AnimSection variants={fadeRight} className="flex flex-col gap-5">

            {/* Showroom card */}
            <div className="bg-white rounded-2xl p-7 shadow-sm border border-gray-100">
              <h3 className="font-extrabold text-navy text-xl mb-4 flex items-center gap-2">
                🏭 Our Showroom
              </h3>
              <div className="bg-navy/5 rounded-xl h-44 flex flex-col items-center justify-center mb-5 border border-navy/10">
                <span className="text-4xl mb-2">📍</span>
                <p className="text-navy font-bold text-sm">{CONTACT.address}</p>
                <p className="text-gray-400 text-xs mt-1">Dambulla, Sri Lanka</p>
                <a href="https://maps.app.goo.gl/mNvdmrDnghDnYvZG8" target="_blank" rel="noopener noreferrer"
                  className="mt-3 text-xs text-orange font-semibold hover:underline">
                  Open in Google Maps →
                </a>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  ['🕐', 'Mon – Sat', '8:00 AM – 6:00 PM'],
                  ['🕐', 'Sunday',   '10:00 AM – 4:00 PM'],
                ].map(([icon, day, time]) => (
                  <div key={day} className="bg-ice rounded-xl p-3.5 border border-gray-100">
                    <p className="text-gray-500 text-xs">{icon} {day}</p>
                    <p className="font-bold text-navy text-sm mt-0.5">{time}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Social media */}
            <div className="bg-white rounded-2xl p-7 shadow-sm border border-gray-100">
              <h3 className="font-extrabold text-navy text-xl mb-4">Follow Us</h3>
              <div className="grid grid-cols-2 gap-3">
                {SOCIAL.map((s, i) => (
                  <motion.a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.07, duration: 0.4 }}
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.97 }}
                    className={`${s.bg} text-white flex items-center gap-3 px-4 py-3.5 rounded-xl font-bold text-sm shadow-sm`}
                  >
                    <span className="text-base w-5 text-center">{s.icon}</span>
                    {s.name}
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Quick response */}
            <div className="bg-orange rounded-2xl p-7 text-white">
              <h3 className="font-extrabold text-xl mb-2">⚡ Quick Response</h3>
              <p className="text-white/80 text-sm font-sinhala-body leading-relaxed mb-5">
                WhatsApp හෝ Call කළ පසු විනාඩි 30ක් ඇතුළත අපේ Team Member කෙනෙක් ඔබව Contact කරයි.
              </p>
              <div className="grid grid-cols-3 gap-3 text-center">
                {[['<30min','Reply Time'],['24/7','WhatsApp'],['Island','Coverage']].map(([num, label]) => (
                  <div key={label} className="bg-black/15 rounded-xl p-3.5 border border-white/20">
                    <p className="font-extrabold text-white text-lg leading-none">{num}</p>
                    <p className="text-white/70 text-xs mt-1.5">{label}</p>
                  </div>
                ))}
              </div>
            </div>

          </AnimSection>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          BOTTOM CTA
      ══════════════════════════════════════════════════ */}
      <AnimSection variants={fadeUp}>
        <section className="bg-gradient-to-r from-navy via-blue-900 to-navy py-16 px-4 text-center">
          <p className="text-blue-300 text-sm uppercase tracking-widest font-bold mb-3">Ready to order?</p>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-8">
            Start Your <span className="text-orange">Pre-Order</span> Today
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a href={CONTACT.whatsappUrl} target="_blank" rel="noopener noreferrer"
              whileHover={{ y: -2, boxShadow: '0 14px 40px rgba(37,211,102,0.35)' }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center justify-center gap-2 bg-whatsapp text-white font-bold px-10 py-4 rounded-2xl text-lg shadow-lg transition-colors hover:bg-green-400">
              💬 WhatsApp Pre-Order
            </motion.a>
            <motion.a href={`tel:${CONTACT.phone2}`}
              whileHover={{ y: -2, boxShadow: '0 14px 40px rgba(255,107,0,0.35)' }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center justify-center gap-2 bg-orange text-white font-bold px-10 py-4 rounded-2xl text-lg shadow-lg transition-colors hover:bg-orange/90">
              📞 {CONTACT.phone2Display}
            </motion.a>
          </div>
        </section>
      </AnimSection>

    </div>
  )
}