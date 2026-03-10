const STATS = [
  { number: '98%',    label: 'Client Satisfaction Rate' },
  { number: '1,200+', label: 'Cases Successfully Resolved' },
  { number: '35+',    label: 'Years of Combined Excellence' },
  { number: '4.9',    label: 'Average Client Rating' },
]

export default function TestimonialsStats() {
  return (
    <>
      <style>{`
        .ts-stats {
          background: var(--navy);
          padding: 80px;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          border-top: 1px solid rgba(255,255,255,0.06);
          border-bottom: 1px solid rgba(255,255,255,0.06);
        }

        .ts-stat {
          padding: 40px;
          text-align: center;
          border-right: 1px solid rgba(255,255,255,0.06);
        }

        .ts-stat:last-child { border-right: none; }

        .ts-stat-num {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 56px;
          font-weight: 300;
          color: var(--gold);
          line-height: 1;
          margin-bottom: 12px;
        }

        .ts-stat-label {
          font-family: 'Josefin Sans', sans-serif;
          font-size: 9px;
          font-weight: 200;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: rgba(247,245,240,0.35);
        }

        @media (max-width: 1024px) {
          .ts-stats {
            grid-template-columns: repeat(2, 1fr);
            padding: 60px 40px;
          }
          .ts-stat:nth-child(2) { border-right: none; }
          .ts-stat:nth-child(3) { border-right: 1px solid rgba(255,255,255,0.06); }
          .ts-stat:nth-child(3),
          .ts-stat:nth-child(4) { border-top: 1px solid rgba(255,255,255,0.06); }
        }

        @media (max-width: 640px) {
          .ts-stats {
            grid-template-columns: 1fr 1fr;
            padding: 40px 24px;
          }
        }
      `}</style>

      <div className="ts-stats">
        {STATS.map(s => (
          <div key={s.label} className="ts-stat">
            <div className="ts-stat-num">{s.number}</div>
            <div className="ts-stat-label">{s.label}</div>
          </div>
        ))}
      </div>
    </>
  )
}