'use client'

import { useState } from 'react'

const AREAS = [
  {
    num: '01',
    title: 'Corporate Law',
    tagline: 'Building and protecting business interests',
    desc: 'We advise businesses at every stage — from incorporation and shareholder agreements to complex mergers, acquisitions, and governance restructuring. Our corporate team has advised some of East Africa\'s largest listed companies and international investors entering the region.',
    services: ['Company Formation & Structuring', 'Mergers & Acquisitions', 'Corporate Governance', 'Shareholder Agreements', 'Joint Ventures', 'Regulatory Compliance'],
  },
  {
    num: '02',
    title: 'Civil Litigation',
    tagline: 'Tenacious representation in every dispute',
    desc: 'When disputes arise, you need advocates who are as comfortable in the courtroom as they are at the negotiating table. Our litigation team handles commercial disputes, contract claims, injunctions, and appeals at all levels of the Kenyan court system.',
    services: ['Commercial Disputes', 'Contract Claims', 'Injunctions & Appeals', 'Debt Recovery', 'Insurance Disputes', 'International Arbitration'],
  },
  {
    num: '03',
    title: 'Family Law',
    tagline: 'Compassionate counsel in personal matters',
    desc: 'Family legal matters are among the most sensitive and personal challenges anyone can face. Our family law team approaches every case with empathy, discretion, and a focus on achieving outcomes that protect your long-term wellbeing and that of your loved ones.',
    services: ['Divorce & Separation', 'Child Custody & Access', 'Spousal Maintenance', 'Adoption Proceedings', 'Prenuptial Agreements', 'Estate Planning'],
  },
  {
    num: '04',
    title: 'Criminal Defence',
    tagline: 'Unwavering advocacy for the accused',
    desc: 'Every person deserves a vigorous and principled defence, regardless of the charge. Our criminal defence attorneys have represented clients in some of Kenya\'s most high-profile cases, from white-collar crime to serious offences, maintaining an exceptional record.',
    services: ['White-Collar Crime', 'Fraud & Financial Crimes', 'Drug Offences', 'Assault & Violence Charges', 'Bail Applications', 'Appeals & Reviews'],
  },
  {
    num: '05',
    title: 'Real Estate Law',
    tagline: 'Protecting your property interests',
    desc: 'Whether you are acquiring land, developing property, or resolving a boundary dispute, our real estate team provides comprehensive legal support through every phase of the transaction or dispute. We have acted on some of Nairobi\'s most significant commercial property deals.',
    services: ['Property Acquisition & Sale', 'Title Due Diligence', 'Lease Agreements', 'Development Contracts', 'Land Disputes', 'Conveyancing'],
  },
  {
    num: '06',
    title: 'Employment Law',
    tagline: 'Protecting rights in the workplace',
    desc: 'The workplace is governed by a complex web of statute and common law. We advise both employers and employees on their rights and obligations, from drafting employment contracts and HR policies to representing clients in the Employment and Labour Relations Court.',
    services: ['Employment Contracts', 'Wrongful Termination', 'Workplace Discrimination', 'HR Policy Drafting', 'Labour Disputes', 'Redundancy & Retrenchment'],
  },
  {
    num: '07',
    title: 'Intellectual Property',
    tagline: 'Safeguarding what you create',
    desc: 'In an increasingly knowledge-driven economy, protecting your intellectual assets is critical. Our IP team handles trademark registration, copyright enforcement, patent applications, and trade secret protection across industries from technology to creative arts.',
    services: ['Trademark Registration', 'Copyright Protection', 'Patent Applications', 'IP Licensing', 'Trade Secret Protection', 'IP Litigation'],
  },
  {
    num: '08',
    title: 'Banking & Finance',
    tagline: 'Expert counsel on financial transactions',
    desc: 'Our banking and finance practice advises lenders, borrowers, and financial institutions on complex financing transactions, regulatory compliance, and dispute resolution. We have acted on infrastructure financing, syndicated loans, and bond issuances across the region.',
    services: ['Loan Documentation', 'Syndicated Lending', 'Regulatory Compliance', 'Security Documentation', 'Bond Issuances', 'Financial Disputes'],
  },
]

export default function PracticeGrid() {
  const [active, setActive] = useState(null)

  return (
    <>
      <style>{`
        .pg-section {
          background: var(--cream);
          padding: var(--section-padding);
        }

        .pg-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 2px;
        }

        .pg-card {
          background: var(--cream-dark);
          padding: 52px 48px;
          cursor: pointer;
          position: relative;
          overflow: hidden;
          transition: background 0.4s;
        }

        .pg-card.active {
          background: var(--navy);
        }

        .pg-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0;
          width: 0; height: 3px;
          background: var(--gold);
          transition: width 0.5s ease;
        }

        .pg-card:hover::before,
        .pg-card.active::before {
          width: 100%;
        }

        .pg-card-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          margin-bottom: 20px;
        }

        .pg-num {
          font-family: 'Josefin Sans', sans-serif;
          font-size: 10px;
          font-weight: 200;
          letter-spacing: 3px;
          color: var(--gold);
          opacity: 0.7;
        }

        .pg-toggle {
          width: 28px; height: 28px;
          border-radius: 50%;
          border: 1px solid rgba(201, 168, 76, 0.3);
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
          transition: all 0.3s;
          color: var(--gold);
          font-size: 18px;
          line-height: 1;
        }

        .pg-card.active .pg-toggle {
          background: var(--gold);
          color: var(--navy);
          border-color: var(--gold);
        }

        .pg-title {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 32px;
          font-weight: 300;
          color: var(--navy);
          line-height: 1.15;
          margin-bottom: 10px;
          transition: color 0.3s;
        }

        .pg-card.active .pg-title { color: var(--cream); }

        .pg-tagline {
          font-family: 'Josefin Sans', sans-serif;
          font-size: 9px;
          font-weight: 300;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: var(--slate);
          transition: color 0.3s;
        }

        .pg-card.active .pg-tagline { color: rgba(247,245,240,0.4); }

        /* Expandable content */
        .pg-expand {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.5s ease, opacity 0.4s ease;
          opacity: 0;
        }

        .pg-card.active .pg-expand {
          max-height: 600px;
          opacity: 1;
        }

        .pg-desc {
          font-family: 'EB Garamond', Georgia, serif;
          font-size: 17px;
          color: rgba(247,245,240,0.55);
          line-height: 1.8;
          margin-top: 28px;
          margin-bottom: 32px;
        }

        .pg-services-title {
          font-family: 'Josefin Sans', sans-serif;
          font-size: 9px;
          font-weight: 300;
          letter-spacing: 4px;
          text-transform: uppercase;
          color: var(--gold);
          margin-bottom: 16px;
        }

        .pg-services {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px 24px;
        }

        .pg-service-item {
          font-family: 'EB Garamond', Georgia, serif;
          font-size: 15px;
          color: rgba(247,245,240,0.5);
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .pg-service-item::before {
          content: '';
          width: 4px; height: 4px;
          border-radius: 50%;
          background: var(--gold);
          opacity: 0.6;
          flex-shrink: 0;
        }

        @media (max-width: 1024px) {
          .pg-grid { grid-template-columns: 1fr; }
        }

        @media (max-width: 640px) {
          .pg-card { padding: 40px 28px; }
          .pg-services { grid-template-columns: 1fr; }
        }
      `}</style>

      <section className="pg-section">
        <div className="pg-grid">
          {AREAS.map(area => (
            <div
              key={area.num}
              className={`pg-card ${active === area.num ? 'active' : ''}`}
              onClick={() => setActive(active === area.num ? null : area.num)}
            >
              <div className="pg-card-header">
                <span className="pg-num">{area.num}</span>
                <div className="pg-toggle">
                  {active === area.num ? '−' : '+'}
                </div>
              </div>

              <div className="pg-title">{area.title}</div>
              <div className="pg-tagline">{area.tagline}</div>

              <div className="pg-expand">
                <p className="pg-desc">{area.desc}</p>
                <div className="pg-services-title">Services Include</div>
                <div className="pg-services">
                  {area.services.map(s => (
                    <div key={s} className="pg-service-item">{s}</div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}