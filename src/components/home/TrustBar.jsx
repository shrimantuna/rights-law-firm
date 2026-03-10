import React from 'react'

const STATS = [
  { number: '35+',   label: 'Years Experience' },
  { number: '1,200+', label: 'Cases Won' },
  { number: '98%',   label: 'Client Satisfaction' },
  { number: '12',    label: 'Practice Areas' },
]

export default function TrustBar() {
  return (
    <>
      <style>{`
        .trust {
          background: var(--gold);
          padding: 36px 80px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .trust-item {
          display: flex; flex-direction: column;
          align-items: center; gap: 6px; flex: 1;
        }
        .trust-number {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 42px; font-weight: 300;
          color: var(--navy); line-height: 1;
        }
        .trust-label {
          font-family: 'Josefin Sans', sans-serif;
          font-size: 9px; font-weight: 300;
          letter-spacing: 3px; text-transform: uppercase;
          color: rgba(10,22,40,0.6);
        }
        .trust-divider {
          width: 1px; height: 44px;
          background: rgba(10,22,40,0.15); flex-shrink: 0;
        }
        @media (max-width: 1024px) { .trust { padding: 32px 40px; } }
        @media (max-width: 640px) {
          .trust { padding: 32px 24px; display: grid; grid-template-columns: 1fr 1fr; gap: 28px; }
          .trust-divider { display: none; }
          .trust-item { align-items: flex-start; padding-left: 16px; }
        }
      `}</style>

      <div className="trust">
        {STATS.map((stat, i) => (
          <React.Fragment key={stat.label}>
            {i > 0 && <div className="trust-divider" />}
            <div className="trust-item">
              <span className="trust-number">{stat.number}</span>
              <span className="trust-label">{stat.label}</span>
            </div>
          </React.Fragment>
        ))}
      </div>
    </>
  )
}