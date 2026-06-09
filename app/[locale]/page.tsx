import type { Metadata } from 'next'
import ImageGallery from '@/components/home/ImageGallery'
import PosterGallery from '@/components/home/PosterGallery'
import CategoryGrid from '@/components/home/CategoryGrid'
import BestSellersStrip from '@/components/home/BestSellersStrip'
import YoutubeInterviews from '@/components/home/YoutubeInterviews'
import PreOrderCTA from '@/components/home/PreOrderCTA'

export const metadata: Metadata = {
  title: 'HDB Engineering Lanka — Sri Lanka\'s Industrial Machinery Supplier',
  description: 'Liquid filling machines, dehydrators, grinding mills and more. Island-wide delivery. Visit our Homagama showroom.',
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  return (
    <>
      <PosterGallery locale={locale} />
      <CategoryGrid locale={locale} />
      <ImageGallery />
      <YoutubeInterviews locale={locale} />
      <BestSellersStrip locale={locale} />
      <PreOrderCTA />
    </>
  )
}
