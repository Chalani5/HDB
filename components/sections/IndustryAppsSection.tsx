const APPS = [
  { emoji: '🧊', label: 'අයිස් පොප් (Ice Pop / Ice Pail) නිෂ්පාදකයින්' },
  { emoji: '🍊', label: 'පළතුරු ජූස්, සිරප් සහ කොඩියල්' },
  { emoji: '🫙', label: 'පොල්තෙල් සහ ආහාරයට ගත හැකි වෙනත් තෙල් වර්ග' },
  { emoji: '🥛', label: 'කිරි පැකට් සහ යෝගට් දියර' },
]

export default function IndustryAppsSection() {
  return (
    <section className="bg-ice py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <span className="inline-block bg-navy/10 text-navy text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest mb-3">
            🏭 Industry Applications
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy font-sinhala-display leading-tight">
            මෙම යන්ත්‍රය මගින් ඔබට පහසුවෙන්<br className="hidden sm:block" /> ඇසුරුම් කළ හැකි දෑ:
          </h2>
        </div>

        {/* Apps grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {APPS.map(app => (
            <div key={app.label} className="bg-white rounded-2xl p-5 shadow-sm flex items-start gap-3 border border-gray-100">
              <span className="text-3xl flex-shrink-0">{app.emoji}</span>
              <div>
                <span className="text-whatsapp font-bold text-sm">✅</span>
                <p className="text-gray-800 text-sm font-sinhala-body leading-relaxed mt-0.5">{app.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Negative filter warning */}
        <div className="bg-amber-50 border-2 border-red-price/30 rounded-2xl p-5 flex items-start gap-4">
          <span className="text-3xl flex-shrink-0 mt-0.5">⚠️</span>
          <div>
            <p className="font-bold text-red-price text-base font-sinhala-body mb-1">
              ඔබේ නිෂ්පාදනය කුඩු වර්ගයක් (Powder) හෝ ඇට වර්ගයක් (Grains) නම්,
            </p>
            <p className="text-gray-700 text-sm font-sinhala-body">
              මෙම යන්ත්‍රය ඔබට ගැලපෙන්නේ නැත. කරුණාකර අපගේ <strong>999g Machine</strong> පිටුව බලන්න.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
