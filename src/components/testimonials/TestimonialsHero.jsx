export default function TestimonialsHero() {
  return (
    <>
      <style>{`
        .tsh-hero {
          background: var(--navy);
          padding: 180px 80px 100px;
          position: relative;
          overflow: hidden;
        }

        .tsh-hero::before {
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

        .tsh-watermark {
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

        .tsh-inner {
          max-width: 760px;
          position: relative;
          z-index: 1;
        }

        .tsh-line {
          width: 1px;
          height: 64px;
          background: linear-gradient(to bottom, transparent, var(--gold));
          margin-bottom: 40px;
        }

        .tsh-title {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: clamp(48px, 7vw, 96px);
          font-weight: 300;
          color: var(--cream);
          line-height: 1.0;
          margin-bottom: 32px;
        }

        .tsh-title em {
          font-style: italic;
          color: var(--gold);
        }

        .tsh-desc {
          font-family: 'EB Garamond', Georgia, serif;
          font-size: 19px;
          color: rgba(247, 245, 240, 0.45);
          line-height: 1.8;
          max-width: 560px;
          border-left: 1px solid rgba(201, 168, 76, 0.3);
          padding-left: 28px;
        }

        @media (max-width: 1024px) {
          .tsh-hero { padding: 160px 40px 80px; }
        }

        @media (max-width: 640px) {
          .tsh-hero { padding: 140px 24px 64px; }
        }
      `}</style>

      <section className="tsh-hero">
        <div className="tsh-watermark">Voices</div>
        <div className="tsh-inner">
          <div className="tsh-line" />
          <span className="section-tag">Client Voices</span>
          <h1 className="tsh-title">
            What Our<br /><em>Clients Say</em>
          </h1>
          <p className="tsh-desc">
            Our greatest measure of success is not the cases we win — it is
            the trust our clients place in us during the moments that matter
            most. Here are their stories, in their own words.
          </p>
        </div>
      </section>
    </>
  )
}