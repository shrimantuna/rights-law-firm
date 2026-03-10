import PracticeHero     from '@/components/practice-areas/PracticeHero'
import PracticeGrid     from '@/components/practice-areas/PracticeGrid'
import PracticeApproach from '@/components/practice-areas/PracticeApproach'
import CtaBanner        from '@/components/home/CtaBanner'

export const metadata = {
  title: 'Practice Areas — Rights Law Firm',
  description:
    'Rights Law Firm offers expert legal representation across 8 practice areas including corporate law, civil litigation, family law, criminal defence, and more.',
}

export default function PracticeAreasPage() {
  return (
    <>
      <PracticeHero />
      <PracticeGrid />
      <PracticeApproach />
      <CtaBanner />
    </>
  )
}