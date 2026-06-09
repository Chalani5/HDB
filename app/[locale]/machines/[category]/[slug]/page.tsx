import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { CATEGORIES, getProductBySlug, formatPrice } from '@/lib/products'
import { CONTACT } from '@/lib/constants'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const product = getProductBySlug(slug)
  return {
    title: `${product?.nameEn ?? 'Product'} — HDB Engineering Lanka`,
    description: product?.descEn,
  }
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ locale: string; category: string; slug: string }>
}) {
  const { locale, category, slug } = await params
  const si = locale === 'si'
  const product = getProductBySlug(slug)
  const cat = CATEGORIES.find(c => c.slug === category)
  if (!product) notFound()

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-400 mb-6 flex-wrap">
        <Link href={`/${locale}/machines`} className="hover:text-navy">Machines</Link>
        <span>›</span>
        <Link href={`/${locale}/machines/${category}`} className="hover:text-navy">{si ? cat?.nameSi : cat?.nameEn}</Link>
        <span>›</span>
        <span className="text-navy">{si ? product.nameSi : product.nameEn}</span>
      </div>

      <div className="grid lg:grid-cols-2 gap-10">
        {/* Image placeholder */}
        <div className="bg-gray-200 rounded-3xl aspect-square flex items-center justify-center">
          <span className="text-6xl">{cat?.icon ?? '🏭'}</span>
        </div>

        {/* Details */}
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy mb-2 leading-tight">
            {product.nameEn}
          </h1>
          <p className="font-sinhala-body text-gray-600 text-base mb-4">{product.nameSi}</p>

          {/* Price */}
          <div className="mb-5">
            {product.price ? (
              <span className="text-3xl font-extrabold text-red-price">{formatPrice(product.price)}</span>
            ) : (
              <span className="text-gray-500 italic text-sm">Contact us for price</span>
            )}
          </div>

          <p className="text-gray-600 text-sm mb-6 font-sinhala-body leading-relaxed">{si ? product.descSi : product.descEn}</p>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <a
              href={CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 bg-whatsapp hover:bg-green-500 text-white font-bold py-3.5 px-6 rounded-2xl transition-colors"
            >
              WhatsApp {si ? 'විමසන්න' : 'Enquire'}
            </a>
            <a
              href={`tel:${CONTACT.phone1}`}
              className="flex-1 flex items-center justify-center gap-2 bg-orange hover:bg-orange-600 text-white font-bold py-3.5 px-6 rounded-2xl transition-colors"
            >
              📞 {CONTACT.phone1Display}
            </a>
          </div>

          {/* Trust chips */}
          <div className="flex flex-wrap gap-2">
            {['Free Delivery', 'Installation Support', '1 Year Warranty', 'After-Sales'].map(f => (
              <span key={f} className="bg-ice border border-gray-200 text-navy text-xs px-3 py-1.5 rounded-full font-medium">✅ {f}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
