import InsightsHero       from '@/components/legal-insights/InsightsHero'
import InsightsFeatured   from '@/components/legal-insights/InsightsFeatured'
import InsightsGrid       from '@/components/legal-insights/InsightsGrid'
import InsightsNewsletter from '@/components/legal-insights/InsightsNewsletter'
import CtaBanner          from '@/components/home/CtaBanner'

export const metadata = {
  title: 'Legal Insights — Rights Law Firm',
  description:
    'Expert legal commentary, analysis, and practical guidance from the attorneys at Rights Law Firm on the issues shaping law in Kenya and East Africa.',
}

export default function LegalInsightsPage() {
  return (
    <>
      <InsightsHero />
      <InsightsFeatured />
      <InsightsGrid />
      <InsightsNewsletter />
      <CtaBanner />
    </>
  )
}