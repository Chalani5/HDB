'use client'

import { useInView } from '@/hooks/useInView'

const VIDEOS = [
  {
    id: 'MgbIAa46c9o',
    title: 'HDB Engineering Review',
  },
  {
    id: '8cdLOvE-dLw',
    title: 'HDB Engineering Review',
  },
  {
    id: '-u8Q8GYShlo',
    title: 'HDB Engineering Review',
  },
]

export default function YoutubeInterviews({ locale }: { locale: string }) {
  const si = locale === 'si'
  const [headerRef, headerInView] = useInView()
  const [gridRef, gridInView] = useInView(0.1)

  return (
    <section className="py-24 px-4 bg-navy relative overflow-hidden">
      {/* Background liquid blobs */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-orange/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl pointer-events-none" />
      {/* Dot grid texture */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{ backgroundImage: 'radial-gradient(white 1px,transparent 1px)', backgroundSize: '28px 28px' }}
      />

      <div className="relative max-w-7xl mx-auto">
        {/* Header */}
        <div
          ref={headerRef}
          className={`text-center mb-14 transition-all duration-700 ${headerInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <span className="inline-flex items-center gap-2 bg-orange/15 text-orange text-sm font-bold px-5 py-2 rounded-full tracking-wide mb-5 font-sinhala-body">
            🔥 ප්‍රසිද්ධ YouTubersලා සහ ව්‍යාපාරිකයන් අපේ එක ගැන කියන කතා
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight font-sinhala-display">
            {si ? 'ඔවුන් කියන දේ' : 'What They\'re Saying'}
          </h2>
          <p className="text-blue-200/70 mt-4 text-base max-w-xl mx-auto font-sinhala-body">
            {si
              ? 'YouTubersලා සහ ව්‍යාපාරිකයන් අපගේ නිෂ්පාදන ගැන ඔවුන්ගේ අත්දැකීම් බලන්න'
              : 'Real reviews from YouTubers and business owners who use our machines'}
          </p>
        </div>

        {/* Video grid */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {VIDEOS.map((video, i) => (
            <div
              key={video.id}
              className={`group relative rounded-3xl overflow-hidden shadow-2xl transition-all duration-700 ${gridInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              {/* Glow border on hover */}
              <div className="absolute inset-0 rounded-3xl border border-white/10 group-hover:border-orange/50 transition-colors duration-500 z-10 pointer-events-none" />
              {/* Orange glow top accent */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-gradient-to-r from-transparent via-orange to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />

              {/* 16:9 iframe wrapper */}
              <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                <iframe
                  className="absolute inset-0 w-full h-full"
                  src={`https://www.youtube.com/embed/${video.id}?rel=0&modestbranding=1`}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom label */}
        <p className={`text-center text-blue-300/50 text-xs mt-10 tracking-widest uppercase transition-all duration-700 delay-500 ${gridInView ? 'opacity-100' : 'opacity-0'}`}>
          ⭐ HDB Engineering Lanka — Trusted by Businesses Island-Wide
        </p>
      </div>
    </section>
  )
}
