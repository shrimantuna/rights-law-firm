import Link from 'next/link'

const AREAS = [
  {
    num: '01',
    title: 'Corporate Law',
    desc: 'Advising businesses from formation through complex transactions, mergers, and governance matters.',
    href: '/practice-areas#corporate',
  },
  {
    num: '02',
    title: 'Civil Litigation',
    desc: 'Tenacious courtroom representation protecting your rights at every stage of dispute resolution.',
    href: '/practice-areas#litigation',
  },
  {
    num: '03',
    title: 'Family Law',
    desc: 'Compassionate counsel through divorce, custody, and estate matters handled with full discretion.',
    href: '/practice-areas#family',
  },
  {
    num: '04',
    title: 'Criminal Defence',
    desc: 'Unwavering advocacy for the accused. Every person deserves a vigorous and principled defence.',
    href: '/practice-areas#criminal',
  },
  {
    num: '05',
    title: 'Real Estate',
    desc: 'From acquisition to dispute resolution, guiding clients through complex property transactions.',
    href: '/practice-areas#realestate',
  },
  {
    num: '06',
    title: 'Employment Law',
    desc: 'Protecting workplace rights for both employers and employees with strategic legal precision.',
    href: '/practice-areas#employment',
  },
]

export default function PracticeAreas() {
  return (
    <>
      <style>{`
        .practice {
          background: var(--navy);
          padding: var(--section-padding);
        }

        .practice-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          margin-bottom: 70px;
        }

        .practice-all {
          font-family: 'Josefin Sans', sans-serif;
          font-size: 10px;
          font-weight: 300;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: rgba(247, 245, 240, 0.35);
          text-decoration: none;
          border-bottom: 1px solid rgba(201, 168, 76, 0.3);
          padding-bottom: 4px;
          transition: color 0.3s, border-color 0.3s;
        }

        .practice-all:hover {
          color: var(--gold);
          border-color: var(--gold);
        }

        .practice-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          border-top: 1px solid rgba(255, 255, 255, 0.07);
          border-left: 1px solid rgba(255, 255, 255, 0.07);
        }

        .practice-card {
          padding: 52px 44px;
          border-right: 1px solid rgba(255, 255, 255, 0.07);
          border-bottom: 1px solid rgba(255, 255, 255, 0.07);
          position: relative;
          overflow: hidden;
          text-decoration: none;
          display: block;
          transition: background 0.4s;
        }

        .practice-card::before {
          content: '';
          position: absolute;
          bottom: 0; left: 0;
          width: 0; height: 2px;
          background: var(--gold);
          transition: width 0.5s ease;
        }

        .practice-card:hover {
          background: rgba(201, 168, 76, 0.04);
        }

        .practice-card:hover::before {
          width: 100%;
        }

        .practice-num {
          font-family: 'Josefin Sans', sans-serif;
          font-size: 10px;
          font-weight: 200;
          letter-spacing: 3px;
          color: var(--gold);
          opacity: 0.7;
          margin-bottom: 28px;
          display: block;
        }

        .practice-name {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 28px;
          font-weight: 300;
          color: var(--cream);
          line-height: 1.2;
          margin-bottom: 18px;
        }

        .practice-desc {
          font-family: 'EB Garamond', Georgia, serif;
          font-size: 15px;
          color: rgba(247, 245, 240, 0.35);
          line-height: 1.75;
        }

        .practice-arrow {
          display: inline-block;
          margin-top: 32px;
          font-family: 'Josefin Sans', sans-serif;
          font-size: 9px;
          font-weight: 300;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: var(--gold);
          opacity: 0;
          transform: translateX(-8px);
          transition: opacity 0.3s, transform 0.3s;
        }

        .practice-card:hover .practice-arrow {
          opacity: 1;
          transform: translateX(0);
        }

        @media (max-width: 1024px) {
          .practice-grid { grid-template-columns: repeat(2, 1fr); }
        }

        @media (max-width: 640px) {
          .practice-grid { grid-template-columns: 1fr; }
          .practice-header { flex-direction: column; align-items: flex-start; gap: 20px; }
          .practice-card { padding: 40px 28px; }
        }
      `}</style>

      <section className="practice">
        <div className="practice-header">
          <div>
            <span className="section-tag">What We Do</span>
            <h2 className="section-title section-title--light">
              Areas of <em>Practice</em>
            </h2>
          </div>
          <Link href="/practice-areas" className="practice-all">
            All Practice Areas →
          </Link>
        </div>

        <div className="practice-grid">
          {AREAS.map(area => (
            <Link key={area.num} href={area.href} className="practice-card">
              <span className="practice-num">{area.num}</span>
              <div className="practice-name">{area.title}</div>
              <p className="practice-desc">{area.desc}</p>
              <span className="practice-arrow">Learn More →</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}