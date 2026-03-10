'use client'

import { useState } from 'react'
import Link from 'next/link'

const POSITIONS = [
  {
    title: 'Senior Associate — Corporate Law',
    type: 'Full Time',
    level: 'Senior Associate',
    location: 'Nairobi, Kenya',
    dept: 'Corporate',
    desc: 'We are seeking an experienced corporate lawyer with 5–8 years of post-admission experience to join our corporate division. The ideal candidate will have deep experience in M&A, corporate governance, and cross-border transactions.',
    requirements: [
      'LLB from a recognised institution',
      '5–8 years post-admission experience',
      'Strong M&A and transactional background',
      'Excellent drafting and negotiation skills',
      'Admitted to the Kenyan Bar',
    ],
  },
  {
    title: 'Associate — Family Law',
    type: 'Full Time',
    level: 'Associate',
    location: 'Nairobi, Kenya',
    dept: 'Family Law',
    desc: 'An exciting opportunity for a passionate family lawyer to join our growing family law practice under the supervision of Priya Nair. You will handle a diverse caseload of divorce, custody, and estate matters.',
    requirements: [
      'LLB from a recognised institution',
      '2–4 years post-admission experience',
      'Experience in family or matrimonial law',
      'Empathetic and client-focused approach',
      'Admitted to the Kenyan Bar',
    ],
  },
  {
    title: 'Junior Associate — Civil Litigation',
    type: 'Full Time',
    level: 'Junior Associate',
    location: 'Nairobi, Kenya',
    dept: 'Litigation',
    desc: 'We are looking for a sharp, motivated junior lawyer to join our litigation team. This is an excellent opportunity for someone eager to develop their advocacy skills under the mentorship of Marcus Reid.',
    requirements: [
      'LLB from a recognised institution',
      '0–2 years post-admission experience',
      'Strong research and writing skills',
      'Genuine passion for courtroom advocacy',
      'Admitted or eligible for admission to the Kenyan Bar',
    ],
  },
  {
    title: 'Legal Intern — 6 Month Programme',
    type: 'Internship',
    level: 'Intern',
    location: 'Nairobi, Kenya',
    dept: 'All Departments',
    desc: 'Our structured internship programme offers final-year law students and recent graduates hands-on exposure to real legal work across all our practice areas. Interns are treated as junior members of the team from day one.',
    requirements: [
      'Currently enrolled in or recently completed an LLB',
      'Strong academic record',
      'Demonstrated interest in legal practice',
      'Excellent communication skills',
      'Available for 6 months full time',
    ],
  },
]

function PositionCard({ position }) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <style>{`
        .pos-card {
          background: var(--cream);
          position: relative;
          overflow: hidden;
          transition: box-shadow 0.3s;
        }

        .pos-card:hover {
          box-shadow: 0 12px 40px rgba(10,22,40,0.08);
        }

        .pos-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0;
          width: 3px; height: 0;
          background: var(--gold);
          transition: height 0.5s;
        }

        .pos-card:hover::before { height: 100%; }

        .pos-header {
          padding: 44px 48px;
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 24px;
          cursor: pointer;
        }

        .pos-info { flex: 1; }

        .pos-badges {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
          margin-bottom: 16px;
        }

    

        .pos-badge {
          font-family: 'Josefin Sans', sans-serif;
          font-size: 8px;
          font-weight: 300;
          letter-spacing: 3px;
          text-transform: uppercase;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          height: 28px;
          padding: 0 12px;
          line-height: 1;
        }

        .pos-badge-dept {
          color: var(--navy);
          background: rgba(201,168,76,0.2);
        }

        .pos-badge-type {
          color: var(--slate);
          border: 1px solid rgba(10,22,40,0.12);
        }

        .pos-badge-location {
          color: var(--slate);
          border: 1px solid rgba(10,22,40,0.12);
        }

        .pos-title {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 28px;
          font-weight: 400;
          color: var(--navy);
          margin-bottom: 8px;
          line-height: 1.2;
        }

        .pos-level {
          font-family: 'Josefin Sans', sans-serif;
          font-size: 9px;
          font-weight: 200;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: var(--slate);
        }

        .pos-toggle {
          width: 36px; height: 36px;
          border-radius: 50%;
          border: 1px solid rgba(201,168,76,0.3);
          background: none;
          cursor: pointer;
          font-size: 20px;
          color: var(--gold);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: all 0.3s;
        }

        .pos-toggle:hover,
        .pos-toggle.open {
          background: var(--gold);
          color: var(--navy);
          border-color: var(--gold);
        }

        .pos-expand {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.5s ease, opacity 0.4s ease;
          opacity: 0;
        }

        .pos-expand.open {
          max-height: 800px;
          opacity: 1;
        }

        .pos-expand-inner {
          padding: 0 48px 48px;
          border-top: 1px solid var(--cream-dark);
          padding-top: 36px;
          display: grid;
          grid-template-columns: 1.4fr 1fr;
          gap: 48px;
        }

        .pos-desc {
          font-family: 'EB Garamond', Georgia, serif;
          font-size: 17px;
          color: var(--slate);
          line-height: 1.85;
        }

        .pos-req-title {
          font-family: 'Josefin Sans', sans-serif;
          font-size: 9px;
          font-weight: 300;
          letter-spacing: 4px;
          text-transform: uppercase;
          color: var(--gold);
          margin-bottom: 20px;
        }

        .pos-req-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .pos-req-item {
          font-family: 'EB Garamond', Georgia, serif;
          font-size: 16px;
          color: var(--slate);
          display: flex;
          align-items: flex-start;
          gap: 12px;
          line-height: 1.5;
        }

        .pos-req-item::before {
          content: '';
          width: 4px; height: 4px;
          border-radius: 50%;
          background: var(--gold);
          flex-shrink: 0;
          margin-top: 8px;
        }

        .pos-apply {
          display: inline-block;
          margin-top: 32px;
          font-family: 'Josefin Sans', sans-serif;
          font-size: 10px;
          font-weight: 300;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: var(--cream);
          background: var(--navy);
          padding: 16px 36px;
          text-decoration: none;
          border: 1px solid var(--navy);
          transition: all 0.3s;
        }

        .pos-apply:hover {
          background: transparent;
          color: var(--navy);
        }

        @media (max-width: 768px) {
          .pos-header { padding: 36px 28px; }
          .pos-expand-inner {
            grid-template-columns: 1fr;
            padding: 0 28px 36px;
          }
        }
      `}</style>

      <div className="pos-card">
        <div className="pos-header" onClick={() => setOpen(p => !p)}>
          <div className="pos-info">
            <div className="pos-badges">
              <span className="pos-badge pos-badge-dept">{position.dept}</span>
              <span className="pos-badge pos-badge-type">{position.type}</span>
              <span className="pos-badge pos-badge-location">{position.location}</span>
            </div>
            <div className="pos-title">{position.title}</div>
            <div className="pos-level">{position.level}</div>
          </div>
          <button
            className={`pos-toggle ${open ? 'open' : ''}`}
            aria-label="Toggle position"
          >
            {open ? '−' : '+'}
          </button>
        </div>

        <div className={`pos-expand ${open ? 'open' : ''}`}>
          <div className="pos-expand-inner">
            <div>
              <p className="pos-desc">{position.desc}</p>
              <Link href="/contact" className="pos-apply">
                Apply for This Role
              </Link>
            </div>
            <div>
              <div className="pos-req-title">Requirements</div>
              <ul className="pos-req-list">
                {position.requirements.map(r => (
                  <li key={r} className="pos-req-item">{r}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default function CareersPositions() {
  return (
    <>
      <style>{`
        .cp-section {
          background: var(--navy);
          padding: var(--section-padding);
        }

        .cp-positions {
          display: flex;
          flex-direction: column;
          gap: 2px;
          margin-top: 56px;
        }

        .cp-empty {
          padding: 80px 48px;
          background: rgba(255,255,255,0.03);
          text-align: center;
        }

        .cp-empty p {
          font-family: 'EB Garamond', Georgia, serif;
          font-size: 18px;
          color: rgba(247,245,240,0.3);
          font-style: italic;
        }
      `}</style>

      <section className="cp-section">
        <span className="section-tag">Open Roles</span>
        <h2 className="section-title section-title--light">
          Current <em>Opportunities</em>
        </h2>

        <div className="cp-positions">
          {POSITIONS.map(p => (
            <PositionCard key={p.title} position={p} />
          ))}
        </div>
      </section>
    </>
  )
}