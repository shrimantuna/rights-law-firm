import CareersHero        from '@/components/careers/CareersHero'
import CareersWhy         from '@/components/careers/CareersWhy'
import CareersPositions   from '@/components/careers/CareersPositions'
import CareersSpeculative from '@/components/careers/CareersSpeculative'

export const metadata = {
  title: 'Careers — Rights Law Firm',
  description:
    'Join Rights Law Firm. We are looking for principled, driven attorneys and legal professionals who believe the law is a calling, not just a career.',
}

export default function CareersPage() {
  return (
    <>
      <CareersHero />
      <CareersWhy />
      <CareersPositions />
      <CareersSpeculative />
    </>
  )
}