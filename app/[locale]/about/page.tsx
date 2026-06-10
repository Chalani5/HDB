'use client'

import { useRef, useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { CONTACT, COMPANY } from '@/lib/constants'

/* ── helpers ─────────────────────────────────────────────── */
const fadeUp    = { hidden:{opacity:0,y:40},    visible:{opacity:1,y:0} }
const fadeLeft  = { hidden:{opacity:0,x:-50},   visible:{opacity:1,x:0} }
const fadeRight = { hidden:{opacity:0,x:50},    visible:{opacity:1,x:0} }
const scaleIn   = { hidden:{opacity:0,scale:.88},visible:{opacity:1,scale:1} }

function Reveal({ children, className='', delay=0, variants=fadeUp }:{
  children:React.ReactNode; className?:string; delay?:number; variants?:any
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once:true, margin:'-80px' })
  return (
    <motion.div ref={ref} variants={variants} initial="hidden"
      animate={inView?'visible':'hidden'}
      transition={{ duration:.75, delay, ease:[.22,1,.36,1] }}
      className={className}>
      {children}
    </motion.div>
  )
}

/* ── animated counter ────────────────────────────────────── */
function Counter({ to, suffix='' }:{ to:number; suffix?:string }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once:true })
  const raw = useMotionValue(0)
  const smooth = useSpring(raw, { stiffness:60, damping:20 })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (inView) raw.set(to)
  }, [inView, to, raw])

  useEffect(() => smooth.on('change', v => setDisplay(Math.round(v))), [smooth])

  return <span ref={ref}>{display.toLocaleString()}{suffix}</span>
}

/* ── data ────────────────────────────────────────────────── */
const STATS = [
  { num:500, suffix:'+', label:'Machines Installed',     labelSi:'යන්ත්‍ර ස්ථාපිත',     icon:'🏭' },
  { num:25,  suffix:'+', label:'Districts Covered',      labelSi:'දිස්ත්‍රික්ක',          icon:'🗺️' },
  { num:10,  suffix:'+', label:'Machine Categories',     labelSi:'යන්ත්‍ර ප්‍රවර්ග',      icon:'⚙️' },
  { num:3,   suffix:'',  label:'Years of Excellence',    labelSi:'විශිෂ්ටතාවය',           icon:'🏆' },
]

const VALUES = [
  { icon:'🎯', title:'Our Mission',    titleSi:'අපගේ මෙහෙවර',
    desc:'Empowering Sri Lankan entrepreneurs with premium industrial machinery through honest sales and island-wide support.',
    si: 'ශ්‍රී ලාංකික ව්‍යාපාරිකයින් ශ්‍රේෂ්ඨ කාර්මික යන්ත්‍ර හරහා ශක්තිමත් කිරීම.' },
  { icon:'👁️', title:'Our Vision',     titleSi:'අපගේ දර්ශනය',
    desc:'To be Sri Lanka\'s most trusted industrial machinery brand — known for quality, service, and reliability.',
    si: 'ශ්‍රී ලංකාවේ වඩාත්ම විශ්වාසනීය කාර්මික යන්ත්‍ර සන්නාමය බවට පත් වීම.' },
  { icon:'💎', title:'Our Values',     titleSi:'අපගේ වටිනාකම්',
    desc:'Honesty, quality-first products, legal agreements, showroom transparency, and lifetime after-sales commitment.',
    si: 'අවංකභාවය, ගුණාත්මකභාවය, නිල ගිවිසුම්, සත්‍ය නිරූපණය සහ ජීවිතාන්ත සේවාව.' },
]

const SERVICES = [
  { icon:'💧', cat:'Liquid Filling',    si:'ද්‍රව ඇසුරුම්',      desc:'Ice pop, juice, oil, milk — automated liquid packing at 25 packs/min' },
  { icon:'🌡️', cat:'Dehydrators',       si:'ආහාර සූකාරය',        desc:'8 to 96 tray commercial dehydrators for fruits, vegetables & herbs' },
  { icon:'⚙️', cat:'Grinding Mills',    si:'ඇඹරීම් යන්ත්‍ර',      desc:'Multi-spice, disc & ultrafine mills for all powder-type products' },
  { icon:'🔒', cat:'Band Sealers',      si:'බෑන්ඩ් සීල්',         desc:'Continuous sealing for bags, pouches and flexible packaging' },
  { icon:'🌀', cat:'Vacuum Sealers',    si:'රික්ත සීල්',           desc:'Extend shelf life with airtight vacuum packaging technology' },
  { icon:'🌾', cat:'Rice Mills',        si:'සහල් කෝල්',            desc:'Lokka, Saviya & Ransahal branded rice mills for home & commercial use' },
  { icon:'🔪', cat:'Slicers',           si:'පෙති කොටන',            desc:'Precision food slicers for fruits, vegetables and bread' },
  { icon:'🌿', cat:'Chuff Cutters',     si:'කොළ කොටන',             desc:'Agricultural chuff cutters for animal feed preparation' },
]

const GALLERY_IMGS = [
  '/about/about-1.jpg',
  '/about/about-2.jpg',
  '/about/about-3.jpg',
  '/about/about-4.jpg',
]

const TIMELINE = [
  { year:'2020', title:'Founded in Dambulla', desc:'HDB Engineering Lanka started operations at No.218 Kurunegala Road, Dambulla with a vision to serve Sri Lankan entrepreneurs.' },
  { year:'2021', title:'First 100 Machines', desc:'Reached 100 machines installed across Sri Lanka within the first year — dehydrators and grinding mills led the way.' },
  { year:'2022', title:'Liquid Machine Launch', desc:'Launched the flagship Automatic Liquid Filling & Packing Machine, becoming an instant bestseller for ice pop manufacturers.' },
  { year:'2024', title:'500+ Happy Customers', desc:'Crossed 500 machines installed island-wide with a full island-wide service network and legal agreement system.' },
]

/* ══════════════════════════════════════════════════════════ */
export default function AboutPage() {
  const pathname = usePathname()
  const locale = pathname.split('/')[1] || 'si'
  return (
    <div className="bg-white">

      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative bg-navy overflow-hidden pt-24 sm:pt-36 pb-20 sm:pb-32 px-4">
        <motion.div animate={{x:[0,40,0],y:[0,-30,0]}} transition={{duration:10,repeat:Infinity,ease:'easeInOut'}}
          className="absolute -top-40 -right-40 w-[700px] h-[700px] bg-orange/10 rounded-full blur-3xl pointer-events-none"/>
        <motion.div animate={{x:[0,-30,0],y:[0,20,0]}} transition={{duration:12,repeat:Infinity,ease:'easeInOut'}}
          className="absolute -bottom-20 -left-20 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-3xl pointer-events-none"/>
        <div className="absolute inset-0 opacity-[0.035]"
          style={{backgroundImage:'radial-gradient(white 1px,transparent 1px)',backgroundSize:'32px 32px'}}/>

        <div className="relative max-w-5xl mx-auto text-center">
          <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.6}}>
            <span className="inline-block bg-orange text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest mb-6">
              🏭 About HDB Engineering Lanka
            </span>
          </motion.div>

          <motion.h1 initial={{opacity:0,y:35}} animate={{opacity:1,y:0}} transition={{duration:.75,delay:.1}}
            className="text-5xl sm:text-7xl font-extrabold text-white leading-tight tracking-tight mb-6">
            Built for<br/><span className="text-orange">Sri Lankan</span><br/>Entrepreneurs
          </motion.h1>

          <motion.p initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.7,delay:.25}}
            className="text-blue-200 text-xl max-w-2xl mx-auto mb-4 leading-relaxed">
            Supplying premium industrial machinery to empower small and medium businesses across Sri Lanka since 2020.
          </motion.p>
          <motion.p initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.7,delay:.35}}
            className="text-blue-300 text-base font-sinhala-body max-w-xl mx-auto mb-10">
            2020 සිට ශ්‍රී ලාංකික ව්‍යාපාරිකයින්ට ශ්‍රේෂ්ඨ කාර්මික යන්ත්‍ර සපයමින් ඔවුන්ගේ ව්‍යාපාර ශක්තිමත් කරයි.
          </motion.p>

          <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.7,delay:.45}}
            className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href={`/${locale}/liquid-machine`}
              className="flex items-center justify-center gap-2 bg-orange text-white font-bold px-8 py-4 rounded-2xl btn-press shadow-xl shadow-orange/30">
              🔥 Our Best Seller
            </Link>
            <a href={CONTACT.whatsappUrl} target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-white/15 backdrop-blur border border-white/25 text-white font-bold px-8 py-4 rounded-2xl btn-press hover:bg-white/25 transition-colors">
              💬 WhatsApp Us
            </a>
          </motion.div>
        </div>

        {/* Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" className="w-full">
            <path d="M0 60V30C360 0 720 60 1080 30C1260 15 1380 45 1440 30V60H0Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* ── STATS ────────────────────────────────────────── */}
      <section className="max-w-5xl mx-auto px-4 -mt-4 pb-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {STATS.map((s,i) => (
            <Reveal key={s.label} delay={i*.08} variants={scaleIn}>
              <motion.div whileHover={{y:-6,boxShadow:'0 20px 60px rgba(10,37,64,.12)'}}
                transition={{type:'spring',stiffness:300,damping:20}}
                className="bg-white rounded-3xl p-6 text-center shadow-md border border-gray-100">
                <div className="text-4xl mb-2">{s.icon}</div>
                <div className="text-4xl font-extrabold text-navy mb-1">
                  <Counter to={s.num} suffix={s.suffix}/>
                </div>
                <p className="text-gray-500 text-sm font-medium">{s.label}</p>
                <p className="text-gray-400 text-xs font-sinhala-body mt-0.5">{s.labelSi}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── STORY ────────────────────────────────────────── */}
      <section className="py-20 px-4 bg-ice">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <Reveal variants={fadeLeft}>
            <span className="inline-block bg-navy/8 text-navy text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest mb-4">
              Our Story
            </span>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-navy leading-tight mb-6">
              From Dambulla to<br/><span className="text-orange">Island-wide</span>
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-4">
              HDB Engineering Lanka started with one simple belief: Sri Lankan small business owners deserve access to the same quality industrial machinery that large factories use — at fair prices, with honest service, and real after-sales support.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4 font-sinhala-body">
              අපේ ව්‍යාපාරය ආරම්භ කළේ ශ්‍රී ලාංකික කුඩා ව්‍යාපාරිකයින්ට ගුණාත්මක යන්ත්‍ර ලබා දෙන සිහිනයකින්. අද අපි ශ්‍රී ලංකාව පුරා 500+ක් ව්‍යාපාරිකයින් සේවය කරයි.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              Today, headquartered in Dambulla, we serve 500+ businesses across every province — with a dedicated island-wide service team and legal agreement system that protects every customer.
            </p>
            <div className="flex flex-wrap gap-3">
              {['Dambulla HQ','Island-wide Service','Legal Agreements','500+ Customers'].map(tag=>(
                <span key={tag} className="bg-navy text-white text-xs font-semibold px-3 py-1.5 rounded-full">{tag}</span>
              ))}
            </div>
          </Reveal>

          {/* Gallery grid */}
          <Reveal variants={fadeRight}>
            <div className="grid grid-cols-2 gap-3">
              {/* First image spans full width */}
              <motion.div whileHover={{scale:1.02}} transition={{type:'spring',stiffness:300,damping:20}}
                className="col-span-2 relative overflow-hidden rounded-2xl shadow-lg" style={{aspectRatio:'16/7'}}>
                <Image src={GALLERY_IMGS[0]} alt="HDB Engineering Lanka" fill className="object-cover" sizes="700px" quality={90}/>
                <div className="absolute inset-0 bg-gradient-to-t from-navy/20 to-transparent"/>
              </motion.div>
              {/* Remaining 3 in a row */}
              {GALLERY_IMGS.slice(1).map((src,i) => (
                <motion.div key={i} whileHover={{scale:1.04}} transition={{type:'spring',stiffness:300,damping:20}}
                  className="relative overflow-hidden rounded-2xl shadow-lg" style={{aspectRatio:'4/3'}}>
                  <Image src={src} alt="HDB Engineering Lanka" fill className="object-cover" sizes="350px" quality={90}/>
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/25 to-transparent"/>
                </motion.div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── TIMELINE ─────────────────────────────────────── */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <Reveal className="text-center mb-14">
            <span className="inline-block bg-orange/10 text-orange text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest mb-4">Our Journey</span>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-navy">Growing Every Year</h2>
          </Reveal>

          <div className="relative">
            {/* Center line */}
            <div className="absolute left-1/2 -translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-orange via-navy to-blue-300 hidden lg:block"/>

            <div className="flex flex-col gap-10">
              {TIMELINE.map((item,i) => (
                <Reveal key={item.year} delay={i*.1}>
                  <div className={`flex flex-col lg:flex-row items-center gap-6 ${i%2===0?'lg:flex-row':'lg:flex-row-reverse'}`}>
                    {/* Text side */}
                    <div className={`flex-1 ${i%2===0?'lg:text-right':''}`}>
                      <div className={`bg-ice rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow ${i%2===0?'lg:ml-auto':''} max-w-sm`}>
                        <h3 className="font-extrabold text-navy text-lg mb-1">{item.title}</h3>
                        <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                    {/* Year bubble */}
                    <div className="flex-shrink-0 w-16 h-16 bg-navy rounded-full flex items-center justify-center shadow-xl z-10 border-4 border-white">
                      <span className="text-white font-extrabold text-xs text-center leading-tight">{item.year}</span>
                    </div>
                    {/* Empty side */}
                    <div className="flex-1 hidden lg:block"/>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── MISSION / VISION / VALUES ─────────────────────── */}
      <section className="py-20 px-4 bg-navy">
        <div className="max-w-6xl mx-auto">
          <Reveal className="text-center mb-14">
            <span className="inline-block bg-orange text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest mb-4">What Drives Us</span>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-white">Our Core Principles</h2>
          </Reveal>
          <div className="grid sm:grid-cols-3 gap-6">
            {VALUES.map((v,i) => (
              <Reveal key={v.title} delay={i*.1} variants={scaleIn}>
                <motion.div whileHover={{y:-8}} transition={{type:'spring',stiffness:300,damping:20}}
                  className="bg-white/10 backdrop-blur border border-white/15 rounded-3xl p-7 h-full">
                  <div className="text-5xl mb-4">{v.icon}</div>
                  <h3 className="text-white font-extrabold text-xl mb-0.5">{v.title}</h3>
                  <p className="text-blue-300 text-xs font-sinhala-body mb-3">{v.titleSi}</p>
                  <p className="text-blue-100 text-sm leading-relaxed mb-2">{v.desc}</p>
                  <p className="text-blue-300 text-xs font-sinhala-body leading-relaxed">{v.si}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES GRID ─────────────────────────────────── */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <Reveal className="text-center mb-14">
            <span className="inline-block bg-navy/8 text-navy text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest mb-4">What We Offer</span>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-navy mb-3">Our Machine Categories</h2>
            <p className="text-gray-500 text-lg font-sinhala-body">ඔබේ ව්‍යාපාරය සඳහා නිවැරදි යන්ත්‍රය</p>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICES.map((s,i) => (
              <Reveal key={s.cat} delay={i*.06} variants={scaleIn}>
                <motion.div whileHover={{y:-6,boxShadow:'0 20px 50px rgba(10,37,64,.1)'}}
                  transition={{type:'spring',stiffness:300,damping:20}}
                  className="group bg-ice hover:bg-navy rounded-2xl p-5 border border-gray-100 cursor-default transition-colors duration-300 h-full">
                  <span className="text-4xl mb-3 block group-hover:scale-110 transition-transform duration-300">{s.icon}</span>
                  <h3 className="font-extrabold text-navy group-hover:text-white text-base mb-0.5 transition-colors">{s.cat}</h3>
                  <p className="text-gray-400 group-hover:text-blue-200 text-xs font-sinhala-body mb-2 transition-colors">{s.si}</p>
                  <p className="text-gray-600 group-hover:text-blue-100 text-xs leading-relaxed transition-colors">{s.desc}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY TRUST US ─────────────────────────────────── */}
      <section className="py-20 px-4 bg-ice">
        <div className="max-w-5xl mx-auto">
          <Reveal className="text-center mb-14">
            <span className="inline-block bg-whatsapp/10 text-whatsapp text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest mb-4">Why Choose Us</span>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-navy mb-3">ඇයි HDB විශ්වාස කළ යුත්තේ?</h2>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {icon:'🏛',t:'Registered Company',  si:'නිල ලියාපදිංචි ආයතනය', d:'Officially registered private limited company in Sri Lanka'},
              {icon:'📋',t:'Legal Agreement',      si:'නිල නීතිමය ගිවිසුමක්',  d:'Every order comes with a legally binding written agreement'},
              {icon:'🏦',t:'Secure Payments',      si:'ආරක්ෂිත ගෙවීම්',        d:'Bank transfers and secure payment methods only'},
              {icon:'🛡',t:'12-Month Warranty',   si:'මාස 12 වශීමිය',          d:'Full machine warranty for 12 months after purchase'},
              {icon:'👨‍🔧',t:'Island-wide Service', si:'දිවයිනේ සේවා කණ්ඩායම', d:'Our service team comes to you — anywhere in Sri Lanka'},
            ].map((c,i) => (
              <Reveal key={c.t} delay={i*.08} variants={scaleIn}>
                <motion.div whileHover={{y:-5,boxShadow:'0 16px 50px rgba(37,211,102,.1)'}}
                  transition={{type:'spring',stiffness:300,damping:20}}
                  className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                  <span className="text-3xl mb-3 block">{c.icon}</span>
                  <h3 className="font-extrabold text-navy text-base mb-0.5">{c.t}</h3>
                  <p className="text-gray-400 text-xs font-sinhala-body mb-2">{c.si}</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{c.d}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── BOTTOM CTA ───────────────────────────────────── */}
      <section className="relative bg-gradient-to-br from-navy via-blue-900 to-navy py-20 px-4 overflow-hidden text-center">
        <div className="absolute left-1/4 bottom-0 w-96 h-40 bg-whatsapp/20 rounded-full blur-3xl pointer-events-none"/>
        <div className="absolute right-1/4 bottom-0 w-96 h-40 bg-orange/20 rounded-full blur-3xl pointer-events-none"/>
        <Reveal className="relative max-w-2xl mx-auto">
          <p className="text-blue-300 text-xs font-bold uppercase tracking-[.25em] mb-4">Ready to grow your business?</p>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-8">
            Visit Our <span className="text-orange">Showroom</span> Today
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a href={CONTACT.whatsappUrl} target="_blank" rel="noopener noreferrer"
              whileHover={{scale:1.05}} whileTap={{scale:.97}}
              className="flex items-center justify-center gap-2 bg-whatsapp text-white font-bold px-8 py-4 rounded-2xl text-lg shadow-xl shadow-whatsapp/30">
              💬 WhatsApp Pre-Order
            </motion.a>
            <motion.a href={`tel:${CONTACT.phone2}`}
              whileHover={{scale:1.05}} whileTap={{scale:.97}}
              className="flex items-center justify-center gap-2 bg-orange text-white font-bold px-8 py-4 rounded-2xl text-lg shadow-xl shadow-orange/30">
              📞 {CONTACT.phone2Display}
            </motion.a>
          </div>
        </Reveal>
      </section>

    </div>
  )
}
