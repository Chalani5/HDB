'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { CONTACT } from '@/lib/constants'

/* ── helpers ──────────────────────────────────────────────── */
function Reveal({ children, className = '', delay = 0 }: {
  children: React.ReactNode; className?: string; delay?: number
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 36 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.75, delay, ease: "easeInOut" }}
      className={className}>
      {children}
    </motion.div>
  )
}

function Stars({ count = 5, filled = 5 }: { count?: number; filled?: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className={`w-5 h-5 ${i < filled ? 'text-amber-400' : 'text-gray-200'}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
        </svg>
      ))}
    </div>
  )
}

/* ── data ─────────────────────────────────────────────────── */
type Story = {
  id: string
  name: string
  location?: string
  industry: string
  machine: string
  stars: number
  quote: string
  bg: string
  videoId?: string
  isShort?: boolean
}

const SUCCESS_STORIES: Story[] = [
  {
    id: '01',
    name: 'වීරසේකර මහතා',
    location: 'රත්නපුර',
    industry: 'Liquid Machine / Food Grade Export',
    machine: 'Automatic Liquid Filling Machine',
    stars: 5,
    quote: '"Food Grade Machine: මේක Food Grade මැෂින් එකක් හින්දා අපේ නිෂ්පාදන අපනයනය (Export) කරන්නත් හොඳයි. මං කතා කරපුවහම, සුහදශීලීව හැම දෙයක්ම කරලා දුන්නා."',
    videoId: '-kQ_kJt2yIw',
    bg: 'from-blue-900 to-navy',
  },
  {
    id: '02',
    name: 'ප්‍රියන්ති කුමාරි මහත්මිය',
    location: 'ලක්ෂපාන',
    industry: 'Food Dehydration',
    machine: 'Food Dehydrator',
    stars: 5,
    quote: '"මම දැනට ආහාර විජලන ක්ෂේත්‍රයේ (Food Dehydration sector) නියැලෙන කෙනෙක්. අපේ වැඩ කටයුතු සඳහා යන්ත්‍රයක් සොයනකොට HDB Engineering Lanka වෙතින් ලැබුණ සේවය ඇත්තටම අගය කළ යුතුයි."',
    videoId: '2I5hQcuDcE8',
    bg: 'from-emerald-900 to-teal-900',
  },
  {
    id: '03',
    name: 'දහනායක මහත්මා',
    location: 'කුරුණෑගල',
    industry: 'Rice Milling',
    machine: 'Rice Mill',
    stars: 5,
    quote: '"වටේ වී මෝල් 4ක් විතර තියනවා ... මේක හොඳ නිසා තමයි කට්ටිය එන්නෙ."',
    videoId: 'U6H1mN_iGZ0',
    bg: 'from-amber-900 to-orange-900',
  },
  {
    id: '04',
    name: 'දිනෙශ් වීරමන් මහතා',
    location: 'අඹන්පොල',
    industry: 'Industrial Machinery',
    machine: 'HDB Machine',
    stars: 5,
    quote: '"විශ්වාසය 100% තියාගෙන මැෂින් එකක් ගන්න."',
    videoId: 'Aioz1-EIvfY',
    isShort: true,
    bg: 'from-purple-900 to-indigo-900',
  },
  {
    id: '05',
    name: 'චතුරි මහත්මිය',
    location: 'කෑගල්ල',
    industry: 'Dehydration & Grinding',
    machine: 'Dehydrator + Grinding Mill',
    stars: 5,
    quote: '"අපගේ Dehydrator Machine සහ Grinding Mill machine එක මිලදී ගත් පාරිභෝගිකයෙකුගේ සතුටුදායක අදහස් මෙන්න."',
    videoId: '9hNBd0QLMD8',
    isShort: true,
    bg: 'from-rose-900 to-red-900',
  },
  {
    id: '06',
    name: 'ආරියසේන මහතා',
    location: 'කුලියාපිටිය',
    industry: 'Fruit, Vegetable & Spice Dehydration',
    machine: 'Food Dehydrator',
    stars: 5,
    quote: '"පළතුරු, එළවළු, කුළුබඩු හොඳ quality එකෙන් විජලනය කරගන්න පුළුවන්."',
    videoId: 'gAfOOug313k',
    isShort: true,
    bg: 'from-lime-900 to-green-900',
  },
  {
    id: '07',
    name: 'Alo Agro',
    location: 'Horana',
    industry: 'Agriculture & Processing',
    machine: 'HDB Machine',
    stars: 5,
    quote: '"කාලය ඉතිරි කරගෙන ඉතා ඉක්මණින් වැඩ ටික පහසු කරගන්න පුළුවන්."',
    videoId: 'NzSpIvZvJwg',
    isShort: true,
    bg: 'from-teal-900 to-cyan-900',
  },
  {
    id: '08',
    name: 'පාරිභෝගික මහත්මිය',
    location: 'කළුතර',
    industry: 'Industrial Machinery',
    machine: 'HDB Machine',
    stars: 5,
    quote: '"මන් ගොඩක් තැන් වලින් මැශින් ගත්ත කෙනෙක්, හැබැයි මට මේ මැශින් එක වැඩ කරලා පෙන්නපු එකම ආයතනය. මෙතන ඉන්න ටීම් එක හරිම සුහදශීලී — අපිව හොඳට පිලිගෙන, වැඩ ඔක්කොම කියලා දුන්න. මන් ඕනෙක් කෙනෙකුටත් Recommend කරනවා මේ ආයතනය!"',
    videoId: 'WAgJM5sUGts',
    bg: 'from-blue-900 to-navy',
  },
]

const TRUST_STRIP = [
  { icon: '🏭', stat: '500+', label: 'Machines Installed' },
  { icon: '🚚', stat: '',     label: 'Island-Wide Delivery' },
  { icon: '🔧', stat: '',     label: 'Spare Parts Available' },
  { icon: '👨‍🔧', stat: '',    label: 'Technical Support Team' },
  { icon: '🏆', stat: '',     label: 'HDB Engineering Lanka' },
]

/* ═══════════════════════════════════════════════════════════ */
export default function ClientsPage() {
  return (
    <div className="bg-white">

      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative bg-navy overflow-hidden pt-24 sm:pt-36 pb-20 sm:pb-28 px-4">
        <motion.div animate={{ x: [0,30,0], y: [0,-20,0] }} transition={{ duration:9,repeat:Infinity,ease:'easeInOut' }}
          className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-orange/10 rounded-full blur-3xl pointer-events-none"/>
        <motion.div animate={{ x: [0,-20,0], y: [0,15,0] }} transition={{ duration:11,repeat:Infinity,ease:'easeInOut' }}
          className="absolute -bottom-20 -left-20 w-[400px] h-[400px] bg-whatsapp/10 rounded-full blur-3xl pointer-events-none"/>
        <div className="absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage:'radial-gradient(white 1px,transparent 1px)',backgroundSize:'30px 30px' }}/>

        <div className="relative max-w-4xl mx-auto text-center">
          <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.6}}>
            <span className="inline-flex items-center gap-2 bg-white/15 backdrop-blur border border-white/20 text-white text-xs font-bold px-5 py-2 rounded-full uppercase tracking-widest mb-6">
              👥 Our Happy Customers
            </span>
          </motion.div>
          <motion.h1 initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{duration:.7,delay:.1}}
            className="text-5xl sm:text-7xl font-extrabold text-white leading-tight mb-4 tracking-tight">
            Real Stories,<br/><span className="text-orange">Real Results</span>
          </motion.h1>
          <motion.h2 initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.7,delay:.2}}
            className="text-xl sm:text-2xl font-bold text-blue-200 font-sinhala-body mb-4 leading-relaxed">
            HDB යන්ත්‍රෝපකරණ භාවිතයෙන් සාර්ථක වූණු ශ්‍රී ලාංකික ව්‍යාපාරිකයින්
          </motion.h2>
          <motion.p initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.7,delay:.3}}
            className="text-blue-300 font-sinhala-body text-base mb-10">
            අපගේ පාරිභෝගිකයින්ගේ කර්මාන්ශාලා වලින් ලබාගත් සත්‍ය අත්දැකීම්
          </motion.p>
          <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.7,delay:.4}}
            className="flex flex-wrap gap-4 justify-center">
            {[['500+','Happy Customers'],['25+','Districts'],['5★','Average Rating'],['3yrs','Serving Lanka']].map(([n,l])=>(
              <div key={l} className="bg-white/10 backdrop-blur border border-white/15 rounded-2xl px-5 py-3 text-center">
                <div className="text-white font-extrabold text-2xl">{n}</div>
                <div className="text-blue-300 text-xs mt-0.5">{l}</div>
              </div>
            ))}
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" className="w-full">
            <path d="M0 60V30C360 0 720 60 1080 30C1260 15 1380 45 1440 30V60H0Z" fill="#F4F8FA"/>
          </svg>
        </div>
      </section>

      {/* ── SUCCESS STORIES ───────────────────────────────── */}
      <section className="bg-ice py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <Reveal className="text-center mb-12">
            <span className="inline-flex items-center gap-2 bg-navy text-white text-xs font-bold px-5 py-2 rounded-full uppercase tracking-widest mb-4">
              👥 OUR HAPPY CUSTOMERS
            </span>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-navy font-sinhala-body leading-tight">
              HDB යන්ත්‍රෝපකරණ භාවිතයෙන් සාර්ථක වූණු<br className="hidden sm:block"/> ශ්‍රී ලාංකික ව්‍යාපාරිකයින්
            </h2>
            <p className="text-gray-500 mt-3 font-sinhala-body">
              අපගේ පාරිභෝගිකයින්ගේ කර්මාන්ශාලා වලින් ලබාගත් වීඩියෝ සහ අත්දැකීම්
            </p>
          </Reveal>

          {/* ── Regular 16:9 videos ── */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6 mb-14">
            {SUCCESS_STORIES.filter(s => !s.isShort).map((story, i) => (
              <Reveal key={story.id} delay={i * 0.08}>
                <motion.div
                  whileHover={{ y: -6, boxShadow: '0 24px 60px rgba(10,37,64,.13)' }}
                  transition={{ type: 'spring', stiffness: 280, damping: 20 }}
                  className="bg-white rounded-3xl overflow-hidden shadow-md border border-gray-100"
                >
                  <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                    <iframe
                      className="absolute inset-0 w-full h-full"
                      src={`https://www.youtube.com/embed/${story.videoId}?rel=0&modestbranding=1`}
                      title={story.name}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      loading="lazy"
                    />
                  </div>
                  <div className="p-5">
                    <p className="font-extrabold text-navy text-base font-sinhala-body leading-snug mb-0.5">
                      {story.name}
                      {story.location && <span className="font-normal text-gray-400 text-sm ml-1">— {story.location}</span>}
                    </p>
                    <p className="text-gray-400 text-xs mb-3">({story.industry})</p>
                    <Stars filled={story.stars} />
                    <p className="text-gray-700 text-sm font-sinhala-body leading-relaxed mt-3 italic">{story.quote}</p>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>

          {/* ── YouTube Shorts shelf ── */}
          <Reveal className="mb-6">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-2 bg-red-600 text-white text-xs font-bold px-4 py-1.5 rounded-full">
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M10 9l6 3-6 3V9z"/><path d="M21 4H3C1.9 4 1 4.9 1 6v12c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H3V6h18v12z"/></svg>
                YouTube Shorts
              </span>
              <div className="flex-1 h-px bg-gray-200"/>
            </div>
          </Reveal>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {SUCCESS_STORIES.filter(s => s.isShort).map((story, i) => (
              <Reveal key={story.id} delay={i * 0.07}>
                <motion.div
                  whileHover={{ y: -6, boxShadow: '0 20px 40px rgba(10,37,64,.15)' }}
                  transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                  className="bg-white rounded-2xl overflow-hidden shadow-md border border-gray-100"
                >
                  <div className="relative w-full" style={{ paddingBottom: '177.78%' }}>
                    <iframe
                      className="absolute inset-0 w-full h-full"
                      src={`https://www.youtube.com/embed/${story.videoId}?rel=0&modestbranding=1`}
                      title={story.name}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      loading="lazy"
                    />
                  </div>
                  <div className="p-3">
                    <p className="font-extrabold text-navy text-sm font-sinhala-body leading-snug">
                      {story.name}
                    </p>
                    {story.location && <p className="text-gray-400 text-xs mt-0.5">📍 {story.location}</p>}
                    <p className="text-gray-600 text-xs font-sinhala-body leading-relaxed mt-2 italic line-clamp-3">{story.quote}</p>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Trust strip */}
        <Reveal className="max-w-7xl mx-auto mt-14">
          <div className="bg-navy rounded-3xl px-6 py-5 grid grid-cols-2 sm:grid-cols-5 gap-6 text-center">
            {TRUST_STRIP.map(item => (
              <div key={item.label} className="flex flex-col items-center gap-1">
                <span className="text-2xl">{item.icon}</span>
                {item.stat && <span className="text-orange font-extrabold text-xl">{item.stat}</span>}
                <span className="text-blue-200 text-xs font-semibold leading-tight">{item.label}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ── REVIEW CTA ───────────────────────────────────── */}
      <section className="py-16 px-4 bg-white text-center">
        <Reveal>
          <p className="text-gray-500 font-sinhala-body text-lg mb-6">
            ඔබේ ව්‍යාපාරය සඳහා නිවැරදි යන්ත්‍රය සොයා ගන්න
          </p>
          <h2 className="text-4xl font-extrabold text-navy mb-8">
            Join Our <span className="text-orange">500+</span> Happy Customers
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a href={CONTACT.whatsappUrl} target="_blank" rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }} whileTap={{ scale: .97 }}
              className="flex items-center justify-center gap-2 bg-whatsapp text-white font-bold px-10 py-4 rounded-2xl text-lg shadow-xl shadow-whatsapp/30">
              💬 WhatsApp Pre-Order
            </motion.a>
            <motion.a href={`tel:${CONTACT.phone2}`}
              whileHover={{ scale: 1.05 }} whileTap={{ scale: .97 }}
              className="flex items-center justify-center gap-2 bg-orange text-white font-bold px-10 py-4 rounded-2xl text-lg shadow-xl shadow-orange/30">
              📞 {CONTACT.phone2Display}
            </motion.a>
          </div>
        </Reveal>
      </section>

    </div>
  )
}
