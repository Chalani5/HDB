'use client'

import { CONTACT, FLAGSHIP } from '@/lib/constants'

export default function HeroSection() {
  return (
    <>
      <section className="relative min-h-screen bg-white overflow-hidden flex items-center">
        {/* ── Animated background gradient orbs ── */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-40 -left-40 w-[700px] h-[700px] bg-navy/6 rounded-full blur-3xl animate-float" />
          <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-orange/6 rounded-full blur-3xl animate-float delay-400" />
          <div className="absolute bottom-0 left-1/3 w-[400px] h-[400px] bg-whatsapp/5 rounded-full blur-3xl animate-float delay-200" />
          {/* Subtle grid pattern */}
          <div className="absolute inset-0 opacity-[0.025]"
            style={{ backgroundImage: 'radial-gradient(#0A2540 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 pt-28 pb-10 lg:pt-32 lg:pb-12 w-full">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

            {/* ═══ LEFT ═══ */}
            <div>
              {/* Trust badge */}
              <div className="animate-fade-up inline-flex items-center gap-2 bg-orange/10 border border-orange/20 text-orange text-sm font-semibold px-4 py-2 rounded-full mb-6">
                <span className="flex">
                  {[1,2,3,4,5].map(i=>(
                    <svg key={i} className="w-3.5 h-3.5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                    </svg>
                  ))}
                </span>
                <span className="font-sinhala-body">ශ්‍රී ලංකාවේ ව්‍යාපාරිකයින් 500+ක් විශ්වාස කරයි</span>
              </div>

              {/* H1 */}
              <h1 className="animate-fade-up delay-100 text-[42px] sm:text-[54px] lg:text-[62px] font-extrabold text-gray-900 leading-[1.05] tracking-tight mb-4">
                Automatic<br />
                <span className="text-navy">Liquid Filling</span><br />
                <span className="text-orange">&amp; Packing</span><br />
                Machine
              </h1>

              {/* Sinhala subtitle */}
              <p className="animate-fade-up delay-200 font-sinhala-body text-navy/80 text-base sm:text-lg leading-relaxed mb-6 max-w-lg">
                අයිස් පොප්, ජූස්, පොල්තෙල්, සිරි වර්ග අතුළ ඔබේ නිෂ්පාදනය ස්වයංක්‍රීයව ඇසුරුම් කරන යන්ත්‍රය
              </p>

              {/* Price card */}
              <div className="animate-fade-up delay-300 bg-white border border-gray-200 rounded-2xl p-5 mb-5 shadow-sm">
                <div className="flex flex-wrap items-end gap-x-8 gap-y-3">
                  <div>
                    <p className="text-gray-400 text-xs font-sinhala-body mb-1">සාමාන්‍ය වෙළඳමල් මිල</p>
                    <p className="text-gray-400 line-through text-lg">LKR {FLAGSHIP.priceRegular.toLocaleString('en-LK')}</p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs font-sinhala-body mb-1">
                      ප්‍රී-ඕඩර් විශේෂ මිල <span className="text-orange font-bold">(20% වට්ටම)</span>
                    </p>
                    <p className="text-red-price font-extrabold text-4xl leading-none">
                      LKR {FLAGSHIP.priceOffer.toLocaleString('en-LK')}
                    </p>
                  </div>
                  <span className="bg-whatsapp text-white text-sm font-bold px-4 py-2 rounded-full self-end">
                    රු.{FLAGSHIP.priceSaving.toLocaleString('en-LK')} ඉතිරි කරන්න
                  </span>
                </div>
                <p className="text-gray-400 text-sm mt-3 flex items-center gap-1.5 font-sinhala-body">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" strokeWidth="2"/><path strokeLinecap="round" strokeWidth="2" d="M12 6v6l4 2"/></svg>
                  ලංකාව පුරාම ගෙනවිත් ස්ථාපනය: දින {FLAGSHIP.deliveryDays}
                </p>
              </div>

              {/* Feature chips */}
              <div className="animate-fade-up delay-400 flex flex-wrap gap-5 mb-7">
                {[
                  { icon:'🚚', en:'Free Delivery',      si:'දිවයිනෙ ඕනෑ කොනකට' },
                  { icon:'🔧', en:'Free Installation',  si:'ස්ථාපනය නොමිලේ' },
                  { icon:'🎓', en:'Free Training',      si:'පුහුණුව නොමිලේ' },
                ].map(f=>(
                  <div key={f.en} className="flex items-center gap-2">
                    <span className="text-xl">{f.icon}</span>
                    <div>
                      <p className="text-gray-800 text-sm font-bold">{f.en}</p>
                      <p className="text-gray-400 text-xs font-sinhala-body">{f.si}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA buttons */}
              <div className="animate-fade-up delay-500 flex flex-col sm:flex-row gap-3">
                <a href={CONTACT.whatsappUrl} target="_blank" rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2.5 bg-whatsapp text-white font-bold py-4 px-6 rounded-2xl text-base transition-all btn-press shadow-lg shadow-whatsapp/30">
                  <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.136.564 4.14 1.546 5.875L0 24l6.335-1.517A11.955 11.955 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.806 9.806 0 01-5.012-1.379l-.361-.214-3.746.897.941-3.636-.235-.375A9.807 9.807 0 012.182 12C2.182 6.57 6.57 2.182 12 2.182S21.818 6.57 21.818 12 17.43 21.818 12 21.818z"/>
                  </svg>
                  <span className="font-sinhala-body">WhatsApp Pre-Order කරන්න</span>
                </a>
                <a href={`tel:${CONTACT.phone2}`}
                  className="flex-1 flex items-center justify-center gap-2 bg-orange text-white font-bold py-4 px-6 rounded-2xl text-base transition-all btn-press shadow-lg shadow-orange/30">
                  <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                  </svg>
                  Call Now — {CONTACT.phone2Display}
                </a>
              </div>
            </div>

            {/* ═══ RIGHT — Video ═══ */}
            <div className="animate-fade-right delay-300">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-gray-100">
                {/* Thumbnail */}
                <div className="relative bg-gradient-to-br from-slate-700 via-slate-800 to-slate-900 aspect-video flex items-center justify-center">
                  <div className="absolute inset-0 bg-gradient-to-br from-navy/60 to-gray-900/80" />
                  <div className="absolute bottom-10 left-5 text-white/10 font-extrabold text-7xl tracking-widest select-none">HDB</div>
                  {/* Play pulse ring */}
                  <div className="relative z-10 flex items-center justify-center">
                    <div className="absolute w-20 h-20 bg-white/20 rounded-full animate-[pulse-ring_2s_ease-out_infinite]" />
                    <button className="relative w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform duration-300 cursor-pointer">
                      <svg className="w-6 h-6 text-navy ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                    </button>
                  </div>
                  {/* 30s badge */}
                  <div className="absolute top-4 right-4 bg-black/60 backdrop-blur text-white px-3 py-2 rounded-xl text-center">
                    <div className="text-xl font-extrabold leading-none">30</div>
                    <div className="text-[10px] text-gray-300">Second</div>
                    <div className="text-[10px] text-gray-300">Live Demo</div>
                  </div>
                  {/* Controls bar */}
                  <div className="absolute bottom-0 left-0 right-0 bg-black/70 backdrop-blur px-4 py-2.5 flex items-center gap-3">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                    <div className="flex-1 h-1.5 bg-white/20 rounded-full"><div className="w-0 h-full bg-white rounded-full"/></div>
                    <span className="text-white text-xs">0:00 / 0:30</span>
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0014 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02z"/></svg>
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"/></svg>
                  </div>
                </div>
              </div>

              {/* Trust strip under video */}
              <div className="grid grid-cols-4 gap-2 mt-5">
                {[
                  { icon:'👥', num:'500+', label:'Happy\nCustomers' },
                  { icon:'🚚', num:'',     label:'Island-wide\nDelivery' },
                  { icon:'🛡', num:'1yr',  label:'Warranty\nSupport' },
                  { icon:'🔧', num:'',     label:'After Sales\nSupport' },
                ].map(item=>(
                  <div key={item.label} className="bg-white rounded-xl p-3 text-center shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                    <div className="text-2xl mb-0.5">{item.icon}</div>
                    {item.num && <div className="font-extrabold text-navy text-sm">{item.num}</div>}
                    <div className="text-gray-500 text-[10px] leading-tight whitespace-pre-line">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Trust bar */}
        <div className="absolute bottom-0 left-0 right-0 bg-navy">
          <div className="max-w-7xl mx-auto px-6 py-3 flex flex-col sm:flex-row items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-white font-medium text-sm">
              <svg className="w-4 h-4 text-blue-300" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/></svg>
              Trusted by 500+ Business Owners Across Sri Lanka
            </div>
            <p className="text-blue-300 text-xs font-sinhala-body">
              ගුණාත්මක සේවය · විශ්වාසනීය සේවාව · දිවයිනේ ප්‍රසිද්ධ සේවා
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
