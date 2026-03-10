export default function PracticeHero() {
  return (
    <>
      <style>{`
        .pa-hero {
          background: var(--navy);
          padding: 180px 80px 100px;
          position: relative;
          overflow: hidden;
        }

        .pa-hero::before {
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

        .pa-hero-watermark {
          position: absolute;
          right: -40px;
          bottom: -60px;
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 22vw;
          font-weight: 300;
          color: rgba(255, 255, 255, 0.02);
          line-height: 1;
          pointer-events: none;
          user-select: none;
          letter-spacing: -10px;
        }

        .pa-hero-inner {
          max-width: 760px;
          position: relative;
          z-index: 1;
        }

        .pa-hero-line {
          width: 1px;
          height: 64px;
          background: linear-gradient(to bottom, transparent, var(--gold));
          margin-bottom: 40px;
        }

        .pa-hero-title {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: clamp(48px, 7vw, 96px);
          font-weight: 300;
          color: var(--cream);
          line-height: 1.0;
          margin-bottom: 32px;
        }

        .pa-hero-title em {
          font-style: italic;
          color: var(--gold);
        }

        .pa-hero-desc {
          font-family: 'EB Garamond', Georgia, serif;
          font-size: 19px;
          color: rgba(247, 245, 240, 0.45);
          line-height: 1.8;
          max-width: 560px;
          border-left: 1px solid rgba(201, 168, 76, 0.3);
          padding-left: 28px;
        }

        @media (max-width: 1024px) {
          .pa-hero { padding: 160px 40px 80px; }
        }

        @media (max-width: 640px) {
          .pa-hero { padding: 140px 24px 64px; }
        }
      `}</style>

      <section className="pa-hero">
        <div className="pa-hero-watermark">Law</div>
        <div className="pa-hero-inner">
          <div className="pa-hero-line" />
          <span className="section-tag">What We Do</span>
          <h1 className="pa-hero-title">
            Areas of<br /><em>Practice</em>
          </h1>
          <p className="pa-hero-desc">
            From boardroom disputes to courtroom battles, Rights Law Firm
            brings precision, principle, and relentless dedication to every
            matter we undertake. Our practice spans twelve areas of law,
            each led by specialists with deep domain expertise.
          </p>
        </div>
      </section>
    </>
  )
}