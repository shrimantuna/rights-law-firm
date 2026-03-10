export default function CareersHero() {
  return (
    <>
      <style>{`
        .ch-hero {
          background: var(--navy);
          padding: 180px 80px 100px;
          position: relative;
          overflow: hidden;
        }

        .ch-hero::before {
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

        .ch-watermark {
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

        .ch-inner {
          max-width: 760px;
          position: relative;
          z-index: 1;
        }

        .ch-line {
          width: 1px;
          height: 64px;
          background: linear-gradient(to bottom, transparent, var(--gold));
          margin-bottom: 40px;
        }

        .ch-title {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: clamp(48px, 7vw, 96px);
          font-weight: 300;
          color: var(--cream);
          line-height: 1.0;
          margin-bottom: 32px;
        }

        .ch-title em {
          font-style: italic;
          color: var(--gold);
        }

        .ch-desc {
          font-family: 'EB Garamond', Georgia, serif;
          font-size: 19px;
          color: rgba(247, 245, 240, 0.45);
          line-height: 1.8;
          max-width: 560px;
          border-left: 1px solid rgba(201, 168, 76, 0.3);
          padding-left: 28px;
        }

        @media (max-width: 1024px) {
          .ch-hero { padding: 160px 40px 80px; }
        }
        @media (max-width: 640px) {
          .ch-hero { padding: 140px 24px 64px; }
        }
      `}</style>

      <section className="ch-hero">
        <div className="ch-watermark">Careers</div>
        <div className="ch-inner">
          <div className="ch-line" />
          <span className="section-tag">Join the Firm</span>
          <h1 className="ch-title">
            Build Your<br /><em>Career</em> Here
          </h1>
          <p className="ch-desc">
            Rights Law Firm is built on exceptional people. We are always
            looking for principled, driven attorneys and professionals who
            believe that the law is more than a career — it is a calling.
          </p>
        </div>
      </section>
    </>
  )
}