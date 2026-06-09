const TRUST_CARDS = [
  { num: '01', icon: '🏛', titleSi: 'නිල ලියාපදිංචි ආයතනය',     descSi: 'නිත්‍ෂාකූලෝව ලියාපදිංචි ආයතනයකි.',       enTitle: 'Official Company Registration' },
  { num: '02', icon: '📋', titleSi: 'නිල නීතිමය ගිවිසුමක්',      descSi: 'Advance මුදලට නිල ගිවිසුමක් ලබා දේ.',     enTitle: 'Legal Agreement Issued' },
  { num: '03', icon: '🏭', titleSi: 'තොමාගම Showroom',            descSi: 'Homagama Showroom හිදී Machine Live Demo.', enTitle: 'Physical Showroom — Homagama' },
  { num: '04', icon: '🏦', titleSi: 'ආරක්ෂිත බැංකු ගෙවීම්',       descSi: 'ආරක්ෂිත බැංකු ගෙවීම් ක්‍රම.',              enTitle: 'Secure Bank Payments' },
  { num: '05', icon: '🛡', titleSi: 'මාස 12ක වශීමිය',             descSi: 'යන්ත්‍රයේ බඳ සඳහා මාස 12ක පූර්ණ වශීමිය.', enTitle: '12-Month Warranty Support' },
  { num: '06', icon: '👨‍🔧', titleSi: 'දිවිසය පුරා සේවා කණ්ඩායම', descSi: 'දිවීසය පුරා ක්ෂේත්‍ර සේවා කණ්ඩායමක් ඇත.',   enTitle: 'Island-wide Expert Service Team' },
]

export default function WhyHDBSection() {
  return (
    <section className="bg-white py-16 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy font-sinhala-display leading-tight mb-3">
            ඇයි HDB Engineering Lanka තෝරාගත යුත්තේ?
          </h2>
          <span className="inline-flex items-center gap-2 bg-navy/10 text-navy font-bold text-sm px-4 py-2 rounded-full font-sinhala-body">
            🔒 ඔබේ මුදල 100%ක් ආරක්ෂිතයි
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {TRUST_CARDS.map(card => (
            <div key={card.num} className="bg-ice rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start gap-3 mb-3">
                <div className="flex-shrink-0 w-7 h-7 bg-navy text-white rounded-full flex items-center justify-center text-xs font-bold">
                  {card.num}
                </div>
                <span className="text-2xl">{card.icon}</span>
              </div>
              <h3 className="font-bold text-navy text-sm font-sinhala-body mb-1">{card.titleSi}</h3>
              <p className="text-xs text-gray-500 font-sinhala-body leading-relaxed">{card.descSi}</p>
              <p className="text-xs text-gray-400 mt-1">{card.enTitle}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
