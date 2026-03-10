import Link from 'next/link'

export default function InsightsFeatured() {
  return (
    <>
      <style>{`
        .if-section {
          background: var(--cream-dark);
          padding: var(--section-padding);
        }

        .if-card {
          background: var(--navy);
          display: grid;
          grid-template-columns: 1fr 1fr;
          overflow: hidden;
          position: relative;
        }

        .if-visual {
          background: linear-gradient(145deg, #0A1628 0%, #1a2f4a 60%, #0d1f35 100%);
          min-height: 480px;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
        }

        .if-visual::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: repeating-linear-gradient(
            -45deg,
            transparent,
            transparent 40px,
            rgba(201,168,76,0.04) 40px,
            rgba(201,168,76,0.04) 41px
          );
        }

        .if-visual-text {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 120px;
          font-weight: 300;
          color: rgba(201,168,76,0.08);
          line-height: 1;
          position: relative;
          z-index: 1;
          user-select: none;
        }

        .if-content {
          padding: 64px 60px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .if-featured-label {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 32px;
        }

        .if-featured-dot {
          width: 6px; height: 6px;
          border-radius: 50%;
          background: var(--gold);
        }

        .if-featured-text {
          font-family: 'Josefin Sans', sans-serif;
          font-size: 9px;
          font-weight: 200;
          letter-spacing: 4px;
          text-transform: uppercase;
          color: var(--gold);
        }

        .if-tag {
          display: inline-block;
          font-family: 'Josefin Sans', sans-serif;
          font-size: 8px;
          font-weight: 300;
          letter-spacing: 4px;
          text-transform: uppercase;
          color: var(--navy);
          background: var(--gold);
          padding: 5px 14px;
          margin-bottom: 24px;
        }

        .if-title {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: clamp(28px, 3vw, 42px);
          font-weight: 300;
          color: var(--cream);
          line-height: 1.25;
          margin-bottom: 24px;
        }

        .if-excerpt {
          font-family: 'EB Garamond', Georgia, serif;
          font-size: 17px;
          color: rgba(247,245,240,0.45);
          line-height: 1.8;
          margin-bottom: 40px;
        }

        .if-meta {
          display: flex;
          align-items: center;
          gap: 20px;
          margin-bottom: 40px;
        }

        .if-author {
          font-family: 'Josefin Sans', sans-serif;
          font-size: 9px;
          font-weight: 300;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: rgba(247,245,240,0.35);
        }

        .if-meta-dot {
          width: 3px; height: 3px;
          border-radius: 50%;
          background: var(--gold);
          opacity: 0.5;
        }

        .if-read-link {
          font-family: 'Josefin Sans', sans-serif;
          font-size: 10px;
          font-weight: 300;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: var(--gold);
          text-decoration: none;
          border-bottom: 1px solid rgba(201,168,76,0.3);
          padding-bottom: 4px;
          display: inline-block;
          transition: border-color 0.3s, gap 0.3s;
        }

        .if-read-link:hover {
          border-color: var(--gold);
        }

        @media (max-width: 1024px) {
          .if-card { grid-template-columns: 1fr; }
          .if-visual { min-height: 280px; }
          .if-content { padding: 48px 40px; }
        }

        @media (max-width: 640px) {
          .if-content { padding: 40px 28px; }
        }
      `}</style>

      <section className="if-section">
        <span className="section-tag">Featured Article</span>
        <h2 className="section-title" style={{marginBottom: '48px'}}>
          Editor's <em>Pick</em>
        </h2>

        <div className="if-card">
          <div className="if-visual">
            <span className="if-visual-text">法</span>
          </div>
          <div className="if-content">
            <div className="if-featured-label">
              <div className="if-featured-dot" />
              <span className="if-featured-text">Featured</span>
            </div>
            <span className="if-tag">Corporate Law</span>
            <h3 className="if-title">
              What Every Startup Must Know Before Signing an Investment Agreement
            </h3>
            <p className="if-excerpt">
              Investment agreements are among the most consequential documents
              a founder will ever sign. Yet most founders sign them without
              fully understanding the long-term implications. Our corporate
              team breaks down the five clauses that matter most.
            </p>
            <div className="if-meta">
              <span className="if-author">Eleanor Voss</span>
              <div className="if-meta-dot" />
              <span className="if-author">March 2026</span>
              <div className="if-meta-dot" />
              <span className="if-author">6 min read</span>
            </div>
            <Link href="/legal-insights/startup-investment-agreements" className="if-read-link">
              Read Article →
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}