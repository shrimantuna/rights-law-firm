import Link from 'next/link'

const INSIGHTS = [
  {
    tag: 'Corporate',
    date: 'March 2026',
    title: 'What Every Startup Must Know Before Signing an Investment Agreement',
    slug: 'startup-investment-agreements',
    readTime: '6 min read',
  },
  {
    tag: 'Employment',
    date: 'February 2026',
    title: 'The Changing Landscape of Remote Work Contracts in 2026',
    slug: 'remote-work-contracts-2026',
    readTime: '5 min read',
  },
  {
    tag: 'Litigation',
    date: 'January 2026',
    title: 'When to Settle and When to Fight: A Strategic Legal Overview',
    slug: 'settle-vs-fight-strategy',
    readTime: '8 min read',
  },
]

export default function Insights() {
  return (
    <>
      <style>{`
        .insights {
          background: var(--cream);
          padding: var(--section-padding);
        }

        .insights-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          margin-bottom: 70px;
        }

        .insights-more {
          font-family: 'Josefin Sans', sans-serif;
          font-size: 10px;
          font-weight: 300;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: var(--navy);
          text-decoration: none;
          border-bottom: 1px solid var(--gold);
          padding-bottom: 4px;
          transition: color 0.3s;
        }

        .insights-more:hover { color: var(--gold); }

        .insights-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2px;
        }

        .insight-card {
          background: var(--cream-dark);
          padding: 52px 44px;
          position: relative;
          overflow: hidden;
          transition: background 0.4s, transform 0.4s;
          text-decoration: none;
          display: flex;
          flex-direction: column;
          color: inherit;
        }

        .insight-card::after {
          content: '';
          position: absolute;
          bottom: 0; left: 0;
          width: 0; height: 2px;
          background: var(--gold);
          transition: width 0.5s ease;
        }

        .insight-card:hover {
          background: var(--white);
          transform: translateY(-4px);
        }

        .insight-card:hover::after { width: 100%; }

        .insight-meta {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 28px;
        }

        .insight-tag {
          font-family: 'Josefin Sans', sans-serif;
          font-size: 8px;
          font-weight: 300;
          letter-spacing: 4px;
          text-transform: uppercase;
          color: var(--navy);
          background: var(--gold);
          padding: 4px 12px;
          opacity: 0.85;
        }

        .insight-date {
          font-family: 'Josefin Sans', sans-serif;
          font-size: 9px;
          font-weight: 200;
          letter-spacing: 2px;
          color: var(--slate);
        }

        .insight-title {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 24px;
          font-weight: 400;
          color: var(--navy);
          line-height: 1.4;
          flex: 1;
        }

        .insight-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: 40px;
          padding-top: 24px;
          border-top: 1px solid rgba(10,22,40,0.08);
        }

        .insight-read {
          font-family: 'Josefin Sans', sans-serif;
          font-size: 9px;
          font-weight: 200;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: var(--slate);
        }

        .insight-arrow {
          font-size: 20px;
          color: var(--gold);
          transition: transform 0.3s;
        }

        .insight-card:hover .insight-arrow {
          transform: translateX(6px);
        }

        @media (max-width: 1024px) {
          .insights-grid { grid-template-columns: 1fr; max-width: 560px; }
          .insights-header { flex-direction: column; align-items: flex-start; gap: 20px; }
        }

        @media (max-width: 640px) {
          .insight-card { padding: 40px 28px; }
        }
      `}</style>

      <section className="insights">
        <div className="insights-header">
          <div>
            <span className="section-tag">Knowledge &amp; Perspective</span>
            <h2 className="section-title">Legal <em>Insights</em></h2>
          </div>
          <Link href="/legal-insights" className="insights-more">
            View All Articles →
          </Link>
        </div>

        <div className="insights-grid">
          {INSIGHTS.map(article => (
            <Link
              key={article.slug}
              href={`/legal-insights/${article.slug}`}
              className="insight-card"
            >
              <div className="insight-meta">
                <span className="insight-tag">{article.tag}</span>
                <span className="insight-date">{article.date}</span>
              </div>

              <h3 className="insight-title">{article.title}</h3>

              <div className="insight-footer">
                <span className="insight-read">{article.readTime}</span>
                <span className="insight-arrow">→</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}