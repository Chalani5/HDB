const TESTIMONIALS = [
  {
    id: '01',
    name: 'වාමර',
    location: 'ගම්පහ',
    industry: 'Ice Pop Manufacturing',
    quote: '"Manual Packing නාවකාලා Production එක දෙගුණ වුණා."',
    stars: 5,
  },
  {
    id: '02',
    name: 'නිලූකා',
    location: 'කුරුණෑගල',
    industry: 'Juices & Cordials',
    quote: '"Machine එක ගත්තට පස්සේ Labour Cost එක ගොඩක් අඩු වුණා."',
    stars: 5,
  },
  {
    id: '03',
    name: 'සමාන්',
    location: 'මාතර',
    industry: 'Coconut Oil Packing',
    quote: '"Packing Quality එක නිසා අපේ Brand Value එක වැඩි වුණා."',
    stars: 5,
  },
]

function VideoCard({ t }: { t: typeof TESTIMONIALS[0] }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden flex-shrink-0 w-80 sm:w-auto">
      {/* Video placeholder */}
      <div className="relative bg-gray-200 aspect-video flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-br from-navy/10 to-gray-400/20" />
        <div className="relative z-10 flex flex-col items-center gap-2">
          <div className="w-12 h-12 bg-white/80 rounded-full flex items-center justify-center shadow cursor-pointer hover:scale-105 transition-transform">
            <span className="text-navy text-lg ml-1">▶</span>
          </div>
          <span className="text-white text-xs bg-black/50 px-2 py-0.5 rounded font-sinhala-body">සම්පූර්ණ වීඩියෝ බලන්න</span>
        </div>
        <span className="absolute top-2 left-2 bg-navy text-white text-xs font-bold px-2 py-0.5 rounded-full">
          📹 Customer Story #{t.id}
        </span>
      </div>

      {/* Card content */}
      <div className="p-4">
        <p className="font-bold text-navy font-sinhala-body">{t.name} – {t.location}</p>
        <p className="text-xs text-gray-500 mb-2">({t.industry})</p>
        <div className="flex gap-0.5 mb-2">
          {Array.from({ length: t.stars }).map((_, i) => (
            <span key={i} className="text-amber-400 text-sm">★</span>
          ))}
        </div>
        <p className="text-gray-600 text-sm italic font-sinhala-body leading-relaxed">{t.quote}</p>
      </div>
    </div>
  )
}

export default function SocialProofSection() {
  return (
    <section className="bg-white py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <span className="inline-block bg-navy/10 text-navy text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest mb-3">
            👥 Our Happy Customers
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy font-sinhala-display leading-tight mb-2">
            HDB යන්ත්‍රෝපකරණ භාවිතයෙන් සාර්ථක වූණු<br className="hidden sm:block" /> ශ්‍රී ලාංකික ව්‍යාපාරිකයින්
          </h2>
          <p className="text-gray-500 text-sm font-sinhala-body max-w-xl mx-auto">
            අපගේ පාරිභෝගිකයින්ගේ සැබෑ කර්මාන්ශාලා වලින් ලබාගත් වීඩියෝ සහ අන්දලිස්
          </p>
        </div>

        {/* Cards — horizontal scroll on mobile, grid on desktop */}
        <div className="flex lg:grid lg:grid-cols-3 gap-6 overflow-x-auto pb-4 lg:pb-0 snap-x snap-mandatory lg:overflow-visible">
          {TESTIMONIALS.map(t => (
            <div key={t.id} className="snap-start">
              <VideoCard t={t} />
            </div>
          ))}
        </div>

        {/* Trust strip */}
        <div className="mt-10 bg-navy rounded-2xl px-6 py-4 grid grid-cols-2 sm:grid-cols-5 gap-4 text-center">
          {[
            ['🏭', '500+', 'Machines Installed'],
            ['🚚', '', 'Islandwide Delivery'],
            ['🔧', '', 'Spare Parts Available'],
            ['👨‍🔧', '', 'Technical Support Team'],
            ['🏆', '', 'HDB Engineering Lanka'],
          ].map(([icon, num, label]) => (
            <div key={label} className="text-white">
              <span className="text-xl">{icon}</span>
              {num && <div className="font-extrabold text-orange">{num}</div>}
              <div className="text-xs text-blue-200 mt-0.5">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
