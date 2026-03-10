import Link from 'next/link'

const ARTICLES = [
  {
    tag: 'Employment',
    date: 'February 2026',
    readTime: '5 min read',
    title: 'The Changing Landscape of Remote Work Contracts in 2026',
    excerpt: 'As hybrid and remote work become permanent fixtures, employers face new legal obligations around contracts, equipment, data protection, and working hours.',
    author: 'Amina Mwenda',
    slug: 'remote-work-contracts-2026',
  },
  {
    tag: 'Litigation',
    date: 'January 2026',
    readTime: '8 min read',
    title: 'When to Settle and When to Fight: A Strategic Legal Overview',
    excerpt: 'Not every dispute should end in court. Our litigation team outlines the framework we use to assess whether negotiation or litigation better serves your interests.',
    author: 'Marcus Reid',
    slug: 'settle-vs-fight-strategy',
  },
  {
    tag: 'Real Estate',
    date: 'January 2026',
    readTime: '6 min read',
    title: 'Land Title Due Diligence: The Checklist Every Buyer Needs',
    excerpt: 'Purchasing property in Kenya without thorough due diligence is one of the most common and costly legal mistakes. Here is what to check before you sign anything.',
    author: 'James Otieno',
    slug: 'land-title-due-diligence',
  },
  {
    tag: 'Family Law',
    date: 'December 2025',
    readTime: '5 min read',
    title: 'Prenuptial Agreements in Kenya: What the Law Actually Says',
    excerpt: 'Prenuptial agreements are widely misunderstood in Kenya. We clarify what they can and cannot do, and why more couples are choosing to have them.',
    author: 'Priya Nair',
    slug: 'prenuptial-agreements-kenya',
  },
  {
    tag: 'Corporate',
    date: 'November 2025',
    readTime: '7 min read',
    title: 'Directors\' Duties Under the Companies Act: A Practical Guide',
    excerpt: 'Company directors carry significant personal liability. Understanding your duties under the Companies Act 2015 is not optional — it is essential.',
    author: 'Eleanor Voss',
    slug: 'directors-duties-companies-act',
  },
  {
    tag: 'Criminal',
    date: 'October 2025',
    readTime: '6 min read',
    title: 'Your Rights During Police Arrest: What Every Kenyan Should Know',
    excerpt: 'The Constitution guarantees specific rights at the moment of arrest. Knowing them could be the most important legal knowledge you ever have.',
    author: 'Marcus Reid',
    slug: 'rights-during-police-arrest',
  },
]

export default function InsightsGrid() {
  return (
    <>
      <style>{`
        .ig-section {
          background: var(--cream);
          padding: var(--section-padding);
        }

        .ig-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          margin-bottom: 64px;
        }

        .ig-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2px;
        }

        .ig-card {
          background: var(--cream-dark);
          padding: 48px 40px;
          display: flex;
          flex-direction: column;
          position: relative;
          overflow: hidden;
          text-decoration: none;
          color: inherit;
          transition: background 0.4s, transform 0.3s;
        }

        .ig-card::after {
          content: '';
          position: absolute;
          bottom: 0; left: 0;
          width: 0; height: 2px;
          background: var(--gold);
          transition: width 0.5s ease;
        }

        .ig-card:hover {
          background: var(--white);
          transform: translateY(-4px);
        }

        .ig-card:hover::after { width: 100%; }

        .ig-card-meta {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 24px;
        }

        .ig-tag {
          font-family: 'Josefin Sans', sans-serif;
          font-size: 8px;
          font-weight: 300;
          letter-spacing: 4px;
          text-transform: uppercase;
          color: var(--navy);
          background: rgba(201,168,76,0.25);
          padding: 4px 12px;
        }

        .ig-date {
          font-family: 'Josefin Sans', sans-serif;
          font-size: 9px;
          font-weight: 200;
          letter-spacing: 2px;
          color: var(--slate);
        }

        .ig-title {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 24px;
          font-weight: 400;
          color: var(--navy);
          line-height: 1.35;
          margin-bottom: 16px;
          flex: 1;
        }

        .ig-excerpt {
          font-family: 'EB Garamond', Georgia, serif;
          font-size: 15px;
          color: var(--slate);
          line-height: 1.75;
          margin-bottom: 32px;
        }

        .ig-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 24px;
          border-top: 1px solid rgba(10,22,40,0.08);
          margin-top: auto;
        }

        .ig-author-row {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .ig-author {
          font-family: 'Josefin Sans', sans-serif;
          font-size: 9px;
          font-weight: 300;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: var(--navy);
        }

        .ig-read-time {
          font-family: 'Josefin Sans', sans-serif;
          font-size: 8px;
          font-weight: 200;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: var(--slate);
        }

        .ig-arrow {
          font-size: 20px;
          color: var(--gold);
          transition: transform 0.3s;
        }

        .ig-card:hover .ig-arrow {
          transform: translateX(6px);
        }

        @media (max-width: 1024px) {
          .ig-grid { grid-template-columns: repeat(2, 1fr); }
          .ig-header { flex-direction: column; align-items: flex-start; gap: 20px; }
        }

        @media (max-width: 640px) {
          .ig-grid { grid-template-columns: 1fr; }
          .ig-card { padding: 36px 28px; }
        }
      `}</style>

      <section className="ig-section">
        <div className="ig-header">
          <div>
            <span className="section-tag">All Articles</span>
            <h2 className="section-title">Latest <em>Thinking</em></h2>
          </div>
        </div>

        <div className="ig-grid">
          {ARTICLES.map(a => (
            <Link
              key={a.slug}
              href={`/legal-insights/${a.slug}`}
              className="ig-card"
            >
              <div className="ig-card-meta">
                <span className="ig-tag">{a.tag}</span>
                <span className="ig-date">{a.date}</span>
              </div>
              <h3 className="ig-title">{a.title}</h3>
              <p className="ig-excerpt">{a.excerpt}</p>
              <div className="ig-footer">
                <div className="ig-author-row">
                  <span className="ig-author">{a.author}</span>
                  <span className="ig-read-time">{a.readTime}</span>
                </div>
                <span className="ig-arrow">→</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}