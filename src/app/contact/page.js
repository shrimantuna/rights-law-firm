import ContactHero from '@/components/contact/ContactHero'
import ContactMain from '@/components/contact/ContactMain'
import ContactFAQ  from '@/components/contact/ContactFAQ'
import CtaBanner   from '@/components/home/CtaBanner'

export const metadata = {
  title: 'Contact — Rights Law Firm',
  description:
    'Get in touch with Rights Law Firm. Schedule a free consultation, send us a message, or visit our offices in Nairobi, Kenya.',
}

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactMain />
      <ContactFAQ />
      <CtaBanner />
    </>
  )
}