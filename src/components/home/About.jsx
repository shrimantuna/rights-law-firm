import Link from 'next/link'

export default function About() {
  return (
    <>
      <style>{`
        .about {
          padding: var(--section-padding);
          background: var(--cream);
        }

        .about-inner {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 100px;
          align-items: center;
        }

        /* ── Text side ── */
        .about-body {
          font-family: 'EB Garamond', Georgia, serif;
          font-size: 18px;
          color: var(--slate);
          line-height: 1.85;
          margin-top: 40px;
          border-left: 1px solid var(--gold);
          padding-left: 32px;
        }

        .about-quote {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 26px;
          font-weight: 300;
          font-style: italic;
          color: var(--navy);
          line-height: 1.45;
          margin-top: 48px;
          position: relative;
          padding-left: 32px;
        }

        .about-quote::before {
          content: '"';
          position: absolute;
          left: 0;
          top: -8px;
          font-size: 72px;
          line-height: 1;
          color: var(--gold);
          opacity: 0.35;
          font-family: 'Cormorant Garamond', Georgia, serif;
        }

        .about-link {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          margin-top: 48px;
          font-family: 'Josefin Sans', sans-serif;
          font-size: 10px;
          font-weight: 300;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: var(--navy);
          text-decoration: none;
          border-bottom: 1px solid var(--gold);
          padding-bottom: 4px;
          transition: color 0.3s, gap 0.3s;
        }

        .about-link:hover {
          color: var(--gold);
          gap: 20px;
        }

        /* ── Visual side ── */
        .about-visual {
          position: relative;
          height: 580px;
        }

        .about-box-main {
          position: absolute;
          top: 0; right: 0;
          width: 84%; height: 84%;
          background: linear-gradient(145deg, var(--navy) 0%, var(--navy-soft) 60%, #0d1f35 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .about-box-main::before {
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

        .about-est-text {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 11px;
          font-weight: 300;
          letter-spacing: 8px;
          color: var(--gold);
          text-transform: uppercase;
          opacity: 0.6;
          position: relative;
          z-index: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
        }

        .about-est-year {
          font-size: 96px;
          letter-spacing: -4px;
          opacity: 0.12;
          color: var(--gold-light);
          font-weight: 300;
          line-height: 1;
        }

        .about-box-accent {
          position: absolute;
          bottom: 0; left: 0;
          width: 52%; height: 52%;
          border: 1px solid var(--gold);
          opacity: 0.2;
        }

        .about-box-dot {
          position: absolute;
          bottom: 52%;
          left: 52%;
          width: 10px; height: 10px;
          border-radius: 50%;
          background: var(--gold);
          opacity: 0.5;
          transform: translate(-50%, 50%);
        }

        /* ── Responsive ── */
        @media (max-width: 1024px) {
          .about-inner {
            grid-template-columns: 1fr;
            gap: 64px;
          }
          .about-visual {
            height: 360px;
          }
        }

        @media (max-width: 640px) {
          .about-visual { height: 280px; }
          .about-body   { font-size: 16px; }
          .about-quote  { font-size: 21px; }
        }
      `}</style>

      <section className="about">
        <div className="about-inner">

          {/* Text */}
          <div>
            <span className="section-tag">Our Philosophy</span>
            <h2 className="section-title">
              The Law Is a<br /><em>Living Shield</em>
            </h2>

            <p className="about-body">
              Founded on the belief that every person deserves fearless,
              principled representation, Rights Law Firm has stood as a pillar
              of legal excellence for over three decades. We do not simply
              practise law — we pursue justice with precision and purpose,
              treating every case as if the outcome defines a life.
            </p>

            <p className="about-quote">
              Where the law ends, tyranny begins. We exist to ensure it never ends.
            </p>

            <Link href="/our-team" className="about-link">
              Meet Our Attorneys →
            </Link>
          </div>

          {/* Visual */}
          <div className="about-visual">
            <div className="about-box-accent" />
            <div className="about-box-dot" />
            <div className="about-box-main">
              <div className="about-est-text">
                <span>Est.</span>
                <span className="about-est-year">1991</span>
                <span>Kathmandu, Nepal</span>
              </div>
            </div>
          </div>

        </div>
      </section>
    </>
  )
}