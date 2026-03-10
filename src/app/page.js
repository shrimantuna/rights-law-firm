import Hero          from '@/components/home/Hero'
import TrustBar      from '@/components/home/TrustBar'
import About         from '@/components/home/About'
import PracticeAreas from '@/components/home/PracticeAreas'
import Team          from '@/components/home/Team'
import Testimonials  from '@/components/home/Testimonials'
import Insights      from '@/components/home/Insights'
import CtaBanner     from '@/components/home/CtaBanner'

export const metadata = {
  title: 'Rights Law Firm — Principled Legal Representation',
  description:
    'Rights Law Firm brings decades of combined expertise and an unwavering commitment to justice for individuals, families, and businesses.',
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <About />
      <PracticeAreas />
      <Team />
      <Testimonials />
      <Insights />
      <CtaBanner />
    </>
  )
}