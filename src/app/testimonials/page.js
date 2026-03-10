import TestimonialsHero  from '@/components/testimonials/TestimonialsHero'
import TestimonialsStats from '@/components/testimonials/TestimonialsStats'
import TestimonialsGrid  from '@/components/testimonials/TestimonialsGrid'
import CtaBanner         from '@/components/home/CtaBanner'

export const metadata = {
  title: 'Testimonials — Rights Law Firm',
  description:
    'Read what our clients say about Rights Law Firm. Real stories from real people who trusted us with what matters most.',
}

export default function TestimonialsPage() {
  return (
    <>
      <TestimonialsHero />
      <TestimonialsStats />
      <TestimonialsGrid />
      <CtaBanner />
    </>
  )
}