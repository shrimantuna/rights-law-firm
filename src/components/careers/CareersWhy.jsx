const REASONS = [
  {
    num: '01',
    title: 'Work That Matters',
    desc: 'Every case we take on has real consequences for real people. You will never wonder whether your work is meaningful — it always is.',
  },
  {
    num: '02',
    title: 'Learn From the Best',
    desc: 'Our senior partners have decades of experience across East Africa\'s most complex legal matters. Mentorship here is not a programme — it is how we work.',
  },
  {
    num: '03',
    title: 'Rewarded for Excellence',
    desc: 'We offer highly competitive compensation, performance bonuses, and a clear progression path. Exceptional work is recognised and rewarded without exception.',
  },
  {
    num: '04',
    title: 'A Culture of Respect',
    desc: 'We are a firm where every voice is heard, every contribution is valued, and every person is treated with the dignity they deserve.',
  },
]

export default function CareersWhy() {
  return (
    <>
      <style>{`
        .cw-section {
          background: var(--cream-dark);
          padding: var(--section-padding);
          display: grid;
          grid-template-columns: 1fr 1.5fr;
          gap: 100px;
          align-items: center;
        }

        .cw-left {}

        .cw-body {
          font-family: 'EB Garamond', Georgia, serif;
          font-size: 18px;
          color: var(--slate);
          line-height: 1.85;
          margin-top: 32px;
          border-left: 1px solid var(--gold);
          padding-left: 28px;
        }

        .cw-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2px;
        }

        .cw-card {
          background: var(--cream);
          padding: 44px 40px;
          position: relative;
          overflow: hidden;
          transition: background 0.3s;
        }

        .cw-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0;
          width: 0; height: 3px;
          background: var(--gold);
          transition: width 0.5s ease;
        }

        .cw-card:hover { background: var(--white); }
        .cw-card:hover::before { width: 100%; }

        .cw-num {
          font-family: 'Josefin Sans', sans-serif;
          font-size: 10px;
          font-weight: 200;
          letter-spacing: 4px;
          color: var(--gold);
          opacity: 0.7;
          margin-bottom: 20px;
        }

        .cw-title {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 24px;
          font-weight: 300;
          color: var(--navy);
          margin-bottom: 14px;
          line-height: 1.2;
        }

        .cw-desc {
          font-family: 'EB Garamond', Georgia, serif;
          font-size: 16px;
          color: var(--slate);
          line-height: 1.75;
        }

        @media (max-width: 1024px) {
          .cw-section {
            grid-template-columns: 1fr;
            gap: 60px;
          }
        }

        @media (max-width: 640px) {
          .cw-grid { grid-template-columns: 1fr; }
          .cw-card { padding: 36px 28px; }
        }
      `}</style>

      <section className="cw-section">
        <div className="cw-left">
          <span className="section-tag">Why Rights Law Firm</span>
          <h2 className="section-title">
            Where <em>Principle</em><br />Meets Purpose
          </h2>
          <p className="cw-body">
            We do not just offer jobs. We offer the chance to be part of a
            firm that takes its responsibilities to clients, to the profession,
            and to society seriously — every single day.
          </p>
        </div>

        <div className="cw-grid">
          {REASONS.map(r => (
            <div key={r.num} className="cw-card">
              <div className="cw-num">{r.num}</div>
              <div className="cw-title">{r.title}</div>
              <p className="cw-desc">{r.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}