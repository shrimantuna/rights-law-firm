'use client'

import { useState } from 'react'

const PARTNERS = [
  {
    initials: 'EV',
    name: 'Eleanor Voss',
    title: 'Senior Partner & Founder',
    years: '22 years',
    focus: 'Corporate & Litigation',
    education: 'LLB, University of Nairobi · LLM, London School of Economics',
    bar: 'Law Society of Kenya · East Africa Law Society',
    bio: 'Eleanor founded Rights Law Firm in 2002 with a singular vision — to build a practice that placed principle above all else. Over two decades, she has become one of Kenya\'s most respected corporate lawyers, having advised on some of East Africa\'s most significant transactions. She leads the firm\'s corporate division and personally oversees every major mandate.',
    expertise: ['Mergers & Acquisitions', 'Corporate Governance', 'Commercial Litigation', 'Regulatory Affairs'],
  },
  {
    initials: 'MR',
    name: 'Marcus Reid',
    title: 'Partner — Criminal Defence',
    years: '16 years',
    focus: 'Criminal Defence',
    education: 'LLB, Strathmore University · Bar Vocational Course, BPP London',
    bar: 'Law Society of Kenya · International Bar Association',
    bio: 'Marcus is widely regarded as one of Kenya\'s most tenacious criminal defence advocates. With an unparalleled record in high-profile matters — from white-collar fraud to complex homicide cases — he brings a methodical, evidence-driven approach that has secured acquittals and reduced sentences in cases many considered unwinnable.',
    expertise: ['White-Collar Crime', 'Fraud Defence', 'Criminal Appeals', 'Bail Applications'],
  },
  {
    initials: 'PN',
    name: 'Priya Nair',
    title: 'Associate Partner — Family Law',
    years: '9 years',
    focus: 'Family & Estate Law',
    education: 'LLB, University of Nairobi · Diploma in Family Mediation',
    bar: 'Law Society of Kenya · Kenya Mediators Accreditation Committee',
    bio: 'Priya brings a rare combination of legal precision and genuine empathy to every family law matter she handles. Trained as both a lawyer and a mediator, she believes that the best outcomes for families — especially those involving children — are reached through collaboration rather than confrontation, without ever compromising on her clients\' rights.',
    expertise: ['Divorce & Separation', 'Child Custody', 'Estate Planning', 'Family Mediation'],
  },
]

const ASSOCIATES = [
  {
    initials: 'JO',
    name: 'James Otieno',
    title: 'Senior Associate',
    years: '7 years',
    focus: 'Real Estate & Banking',
  },
  {
    initials: 'AM',
    name: 'Amina Mwenda',
    title: 'Associate',
    years: '4 years',
    focus: 'Employment Law',
  },
  {
    initials: 'DK',
    name: 'David Kamau',
    title: 'Associate',
    years: '3 years',
    focus: 'Corporate & IP',
  },
  {
    initials: 'SB',
    name: 'Sarah Bindra',
    title: 'Junior Associate',
    years: '2 years',
    focus: 'Civil Litigation',
  },
]

function PartnerCard({ member }) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <style>{`
        .partner-card {
          background: var(--cream);
          position: relative;
          overflow: hidden;
          transition: box-shadow 0.4s;
        }

        .partner-card:hover {
          box-shadow: 0 20px 60px rgba(10,22,40,0.1);
        }

        .partner-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0;
          width: 3px; height: 0;
          background: var(--gold);
          transition: height 0.5s ease;
        }

        .partner-card:hover::before { height: 100%; }

        .partner-main {
          padding: 52px 48px;
          display: flex;
          align-items: flex-start;
          gap: 36px;
        }

        .partner-avatar {
          width: 80px; height: 80px;
          border-radius: 50%;
          background: var(--navy);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .partner-avatar span {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 26px;
          font-weight: 300;
          color: var(--gold);
        }

        .partner-info { flex: 1; }

        .partner-name {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 34px;
          font-weight: 400;
          color: var(--navy);
          line-height: 1.1;
          margin-bottom: 6px;
        }

        .partner-title {
          font-family: 'Josefin Sans', sans-serif;
          font-size: 9px;
          font-weight: 300;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: var(--gold);
          margin-bottom: 20px;
        }

        .partner-meta {
          display: flex;
          gap: 20px;
          flex-wrap: wrap;
        }

        .partner-meta span {
          font-family: 'Josefin Sans', sans-serif;
          font-size: 9px;
          font-weight: 200;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: var(--slate);
        }

        .partner-toggle {
          background: none;
          border: 1px solid rgba(201,168,76,0.3);
          width: 36px; height: 36px;
          border-radius: 50%;
          cursor: pointer;
          font-size: 20px;
          color: var(--gold);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: all 0.3s;
          margin-top: 4px;
        }

        .partner-toggle:hover,
        .partner-toggle.open {
          background: var(--gold);
          color: var(--navy);
          border-color: var(--gold);
        }

        /* Expanded area */
        .partner-expand {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.5s ease, opacity 0.4s ease;
          opacity: 0;
        }

        .partner-expand.open {
          max-height: 800px;
          opacity: 1;
        }

        .partner-expand-inner {
          padding: 0 48px 52px 48px;
          border-top: 1px solid var(--cream-dark);
          display: grid;
          grid-template-columns: 1.4fr 1fr;
          gap: 48px;
          padding-top: 40px;
        }

        .partner-bio {
          font-family: 'EB Garamond', Georgia, serif;
          font-size: 17px;
          color: var(--slate);
          line-height: 1.85;
        }

        .partner-details { display: flex; flex-direction: column; gap: 28px; }

        .partner-detail-label {
          font-family: 'Josefin Sans', sans-serif;
          font-size: 9px;
          font-weight: 300;
          letter-spacing: 4px;
          text-transform: uppercase;
          color: var(--gold);
          margin-bottom: 8px;
        }

        .partner-detail-text {
          font-family: 'EB Garamond', Georgia, serif;
          font-size: 16px;
          color: var(--slate);
          line-height: 1.7;
        }

        .partner-expertise {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: 4px;
        }

        .partner-expertise span {
          font-family: 'Josefin Sans', sans-serif;
          font-size: 9px;
          font-weight: 200;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: var(--navy);
          border: 1px solid rgba(10,22,40,0.15);
          padding: 6px 14px;
        }

        @media (max-width: 768px) {
          .partner-main { flex-direction: column; gap: 24px; }
          .partner-expand-inner { grid-template-columns: 1fr; }
          .partner-main,
          .partner-expand-inner { padding-left: 28px; padding-right: 28px; }
        }
      `}</style>

      <div className="partner-card">
        <div className="partner-main">
          <div className="partner-avatar">
            <span>{member.initials}</span>
          </div>
          <div className="partner-info">
            <div className="partner-name">{member.name}</div>
            <div className="partner-title">{member.title}</div>
            <div className="partner-meta">
              <span>{member.years} experience</span>
              <span>·</span>
              <span>{member.focus}</span>
            </div>
          </div>
          <button
            className={`partner-toggle ${open ? 'open' : ''}`}
            onClick={() => setOpen(p => !p)}
            aria-label="Toggle profile"
          >
            {open ? '−' : '+'}
          </button>
        </div>

        <div className={`partner-expand ${open ? 'open' : ''}`}>
          <div className="partner-expand-inner">
            <p className="partner-bio">{member.bio}</p>
            <div className="partner-details">
              <div>
                <div className="partner-detail-label">Education</div>
                <div className="partner-detail-text">{member.education}</div>
              </div>
              <div>
                <div className="partner-detail-label">Bar Memberships</div>
                <div className="partner-detail-text">{member.bar}</div>
              </div>
              <div>
                <div className="partner-detail-label">Key Expertise</div>
                <div className="partner-expertise">
                  {member.expertise.map(e => <span key={e}>{e}</span>)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default function TeamGrid() {
  return (
    <>
      <style>{`
        .tg-section {
          background: var(--cream-dark);
          padding: var(--section-padding);
        }

        .tg-partners {
          display: flex;
          flex-direction: column;
          gap: 2px;
          margin-top: 56px;
        }

        .tg-associates-header {
          margin-top: 100px;
          margin-bottom: 40px;
        }

        .tg-associates-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 2px;
        }

        .tg-associate-card {
          background: var(--cream);
          padding: 40px 36px;
          position: relative;
          transition: transform 0.3s;
        }

        .tg-associate-card::after {
          content: '';
          position: absolute;
          bottom: 0; left: 0;
          width: 0; height: 2px;
          background: var(--gold);
          transition: width 0.4s;
        }

        .tg-associate-card:hover { transform: translateY(-4px); }
        .tg-associate-card:hover::after { width: 100%; }

        .tg-assoc-avatar {
          width: 56px; height: 56px;
          border-radius: 50%;
          background: var(--navy);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 24px;
        }

        .tg-assoc-avatar span {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 18px;
          font-weight: 300;
          color: var(--gold);
        }

        .tg-assoc-name {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 22px;
          font-weight: 400;
          color: var(--navy);
          margin-bottom: 4px;
        }

        .tg-assoc-title {
          font-family: 'Josefin Sans', sans-serif;
          font-size: 8px;
          font-weight: 300;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: var(--gold);
          margin-bottom: 16px;
        }

        .tg-assoc-meta {
          font-family: 'Josefin Sans', sans-serif;
          font-size: 9px;
          font-weight: 200;
          letter-spacing: 2px;
          color: var(--slate);
          text-transform: uppercase;
        }

        @media (max-width: 1024px) {
          .tg-associates-grid { grid-template-columns: repeat(2, 1fr); }
        }

        @media (max-width: 640px) {
          .tg-associates-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <section className="tg-section">
        <span className="section-tag">Partners</span>
        <h2 className="section-title">Our <em>Leadership</em></h2>

        <div className="tg-partners">
          {PARTNERS.map(m => <PartnerCard key={m.name} member={m} />)}
        </div>

        <div className="tg-associates-header">
          <span className="section-tag">Associates</span>
          <h2 className="section-title">The <em>Team</em></h2>
        </div>

        <div className="tg-associates-grid">
          {ASSOCIATES.map(a => (
            <div key={a.name} className="tg-associate-card">
              <div className="tg-assoc-avatar">
                <span>{a.initials}</span>
              </div>
              <div className="tg-assoc-name">{a.name}</div>
              <div className="tg-assoc-title">{a.title}</div>
              <div className="tg-assoc-meta">{a.years} · {a.focus}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}