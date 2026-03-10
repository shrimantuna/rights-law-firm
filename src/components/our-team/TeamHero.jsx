export default function TeamHero() {
  return (
    <>
      <style>{`
        .th-hero {
          background: var(--navy);
          padding: 180px 80px 100px;
          position: relative;
          overflow: hidden;
        }

        .th-hero::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: repeating-linear-gradient(
            -45deg,
            transparent,
            transparent 60px,
            rgba(201, 168, 76, 0.012) 60px,
            rgba(201, 168, 76, 0.012) 61px
          );
          pointer-events: none;
        }

        .th-hero-watermark {
          position: absolute;
          right: -60px;
          bottom: -80px;
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 22vw;
          font-weight: 300;
          color: rgba(255, 255, 255, 0.02);
          line-height: 1;
          pointer-events: none;
          user-select: none;
          letter-spacing: -10px;
        }

        .th-hero-inner {
          max-width: 760px;
          position: relative;
          z-index: 1;
        }

        .th-hero-line {
          width: 1px;
          height: 64px;
          background: linear-gradient(to bottom, transparent, var(--gold));
          margin-bottom: 40px;
        }

        .th-hero-title {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: clamp(48px, 7vw, 96px);
          font-weight: 300;
          color: var(--cream);
          line-height: 1.0;
          margin-bottom: 32px;
        }

        .th-hero-title em {
          font-style: italic;
          color: var(--gold);
        }

        .th-hero-desc {
          font-family: 'EB Garamond', Georgia, serif;
          font-size: 19px;
          color: rgba(247, 245, 240, 0.45);
          line-height: 1.8;
          max-width: 560px;
          border-left: 1px solid rgba(201, 168, 76, 0.3);
          padding-left: 28px;
        }

        @media (max-width: 1024px) {
          .th-hero { padding: 160px 40px 80px; }
        }

        @media (max-width: 640px) {
          .th-hero { padding: 140px 24px 64px; }
        }
      `}</style>

      <section className="th-hero">
        <div className="th-hero-watermark">Team</div>
        <div className="th-hero-inner">
          <div className="th-hero-line" />
          <span className="section-tag">The People</span>
          <h1 className="th-hero-title">
            Meet Our<br /><em>Attorneys</em>
          </h1>
          <p className="th-hero-desc">
            Behind every case is a person, and behind every person at Rights
            Law Firm is a lifetime of dedication to the law. Our team combines
            decades of experience with a shared belief that justice is not
            just a profession — it is a calling.
          </p>
        </div>
      </section>
    </>
  )
}