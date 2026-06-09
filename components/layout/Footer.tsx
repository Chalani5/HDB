import Link from 'next/link'
import Image from 'next/image'
import { COMPANY, CONTACT } from '@/lib/constants'

const TRUST_ITEMS = [
  '✅ 500+ Machines Installed',
  '🚚 Island-wide Delivery',
  '🛡 1 Year Warranty',
  '🔧 After-Sales Support',
  '🏭 Physical Showroom — Homagama',
  '📋 Legal Agreement Issued',
  '🏦 Secure Bank Payments',
  '⭐ Rated #1 in Sri Lanka',
]

export default function Footer({ locale = 'si' }: { locale?: string }) {
  return (
    <footer className="bg-navy text-blue-200 mt-24">

      {/* ── Marquee trust strip ── */}
      <div className="bg-blue-950 py-3 overflow-hidden">
        <div className="marquee-track">
          {[...TRUST_ITEMS, ...TRUST_ITEMS].map((item, i) => (
            <span key={i} className="text-blue-200 text-sm font-medium px-8 whitespace-nowrap flex-shrink-0">
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* Brand */}
        <div className="lg:col-span-1">
          <Image
            src="/logo.avif"
            alt="HDB Engineering Lanka"
            width={160}
            height={48}
            className="h-12 w-auto object-contain mb-4"
          />
          <p className="text-base leading-relaxed mb-1">{COMPANY.tagline}</p>
          <p className="text-sm font-sinhala-body text-blue-300">{COMPANY.taglineSi}</p>
          <div className="flex gap-3 mt-5">
            {[
              { href: CONTACT.facebook,  label: 'FB',  bg: 'bg-blue-600' },
              { href: CONTACT.youtube,   label: 'YT',  bg: 'bg-red-600' },
              { href: CONTACT.tiktok,    label: 'TK',  bg: 'bg-gray-800' },
              { href: CONTACT.instagram, label: 'IG',  bg: 'bg-pink-600' },
            ].map(s => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                className={`${s.bg} text-white text-xs font-bold w-9 h-9 rounded-full flex items-center justify-center hover:scale-110 hover:opacity-90 transition-all`}>
                {s.label}
              </a>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="text-white font-bold text-lg mb-5">Quick Links</h4>
          <ul className="space-y-3 text-base">
            {[['Home',`/${locale}`],['Machines',`/${locale}/machines`],['About Us',`/${locale}/about`],['Contact',`/${locale}/contact`],['FAQ',`/${locale}/contact`]].map(([label,href])=>(
              <li key={label}><Link href={href} className="hover:text-white hover:translate-x-1 inline-block transition-all">{label}</Link></li>
            ))}
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h4 className="text-white font-bold text-lg mb-5">Machines</h4>
          <ul className="space-y-3 text-base">
            {[
              ['💧 Liquid Machine',`/${locale}/liquid-machine`],
              ['🌡️ Dehydrators',`/${locale}/machines/dehydrators`],
              ['⚙️ Grinding Mills',`/${locale}/machines/grinding-mills`],
              ['🔒 Band Sealers',`/${locale}/machines/band-sealers`],
              ['🌀 Vacuum Sealers',`/${locale}/machines/vacuum-sealers`],
              ['🌾 Rice Mills',`/${locale}/machines/rice-mills`],
            ].map(([label,href])=>(
              <li key={label}><Link href={href} className="hover:text-white hover:translate-x-1 inline-block transition-all">{label}</Link></li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-bold text-lg mb-5">Contact Us</h4>
          <address className="not-italic space-y-4 text-base">
            <p className="leading-relaxed">📍 {CONTACT.address},<br />Sri Lanka</p>
            <p>📞 <a href={`tel:${CONTACT.phone1}`} className="hover:text-white transition-colors font-medium">{CONTACT.phone1Display}</a></p>
            <p>📞 <a href={`tel:${CONTACT.phone2}`} className="hover:text-white transition-colors font-medium">{CONTACT.phone2Display}</a></p>
            <p>✉️ <a href={`mailto:${CONTACT.email}`} className="hover:text-white transition-colors break-all">{CONTACT.email}</a></p>
          </address>
          {/* WhatsApp CTA */}
          <a href={CONTACT.whatsappUrl} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-5 bg-whatsapp text-white text-sm font-bold px-4 py-2.5 rounded-xl hover:bg-green-500 transition-colors btn-press">
            💬 WhatsApp Us
          </a>
        </div>
      </div>

      <div className="border-t border-blue-900 py-5 text-center text-sm text-blue-400">
        © {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
      </div>
    </footer>
  )
}
