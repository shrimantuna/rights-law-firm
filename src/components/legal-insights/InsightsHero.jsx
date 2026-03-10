export default function InsightsHero() {
  return (
    <>
      <style>{`
        .ih-hero {
          background: var(--navy);
          padding: 180px 80px 100px;
          position: relative;
          overflow: hidden;
        }

        .ih-hero::before {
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

        .ih-watermark {
          position: absolute;
          right: -40px;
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

        .ih-inner {
          max-width: 760px;
          position: relative;
          z-index: 1;
        }

        .ih-line {
          width: 1px;
          height: 64px;
          background: linear-gradient(to bottom, transparent, var(--gold));
          margin-bottom: 40px;
        }

        .ih-title {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: clamp(48px, 7vw, 96px);
          font-weight: 300;
          color: var(--cream);
          line-height: 1.0;
          margin-bottom: 32px;
        }

        .ih-title em {
          font-style: italic;
          color: var(--gold);
        }

        .ih-desc {
          font-family: 'EB Garamond', Georgia, serif;
          font-size: 19px;
          color: rgba(247, 245, 240, 0.45);
          line-height: 1.8;
          max-width: 560px;
          border-left: 1px solid rgba(201, 168, 76, 0.3);
          padding-left: 28px;
        }

        @media (max-width: 1024px) {
          .ih-hero { padding: 160px 40px 80px; }
        }
        @media (max-width: 640px) {
          .ih-hero { padding: 140px 24px 64px; }
        }
      `}</style>

      <section className="ih-hero">
        <div className="ih-watermark">Insight</div>
        <div className="ih-inner">
          <div className="ih-line" />
          <span className="section-tag">Knowledge & Perspective</span>
          <h1 className="ih-title">
            Legal<br /><em>Insights</em>
          </h1>
          <p className="ih-desc">
            Our attorneys share analysis, commentary, and practical guidance
            on the legal issues shaping business and personal life in Kenya
            and across East Africa. Written for clarity, not complexity.
          </p>
        </div>
      </section>
    </>
  )
}