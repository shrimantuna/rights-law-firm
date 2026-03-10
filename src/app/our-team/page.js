import TeamHero   from '@/components/our-team/TeamHero'
import TeamGrid   from '@/components/our-team/TeamGrid'
import TeamValues from '@/components/our-team/TeamValues'
import CtaBanner  from '@/components/home/CtaBanner'

export const metadata = {
  title: 'Our Team — Rights Law Firm',
  description:
    'Meet the attorneys at Rights Law Firm — experienced, principled advocates dedicated to delivering exceptional legal outcomes for every client.',
}

export default function OurTeamPage() {
  return (
    <>
      <TeamHero />
      <TeamGrid />
      <TeamValues />
      <CtaBanner />
    </>
  )
}