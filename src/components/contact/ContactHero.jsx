export default function ContactHero() {
  return (
    <>
      <style>{`
        .coh-hero {
          background: var(--navy);
          padding: 180px 80px 100px;
          position: relative;
          overflow: hidden;
        }

        .coh-hero::before {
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

        .coh-watermark {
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

        .coh-inner {
          max-width: 760px;
          position: relative;
          z-index: 1;
        }

        .coh-line {
          width: 1px;
          height: 64px;
          background: linear-gradient(to bottom, transparent, var(--gold));
          margin-bottom: 40px;
        }

        .coh-title {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: clamp(48px, 7vw, 96px);
          font-weight: 300;
          color: var(--cream);
          line-height: 1.0;
          margin-bottom: 32px;
        }

        .coh-title em {
          font-style: italic;
          color: var(--gold);
        }

        .coh-desc {
          font-family: 'EB Garamond', Georgia, serif;
          font-size: 19px;
          color: rgba(247, 245, 240, 0.45);
          line-height: 1.8;
          max-width: 560px;
          border-left: 1px solid rgba(201, 168, 76, 0.3);
          padding-left: 28px;
        }

        @media (max-width: 1024px) {
          .coh-hero { padding: 160px 40px 80px; }
        }
        @media (max-width: 640px) {
          .coh-hero { padding: 140px 24px 64px; }
        }
      `}</style>

      <section className="coh-hero">
        <div className="coh-watermark">Talk</div>
        <div className="coh-inner">
          <div className="coh-line" />
          <span className="section-tag">Get In Touch</span>
          <h1 className="coh-title">
            Let's <em>Talk</em>
          </h1>
          <p className="coh-desc">
            Whether you need urgent legal advice, want to explore how we can
            help your business, or simply have a question — we are here.
            Every enquiry is treated with complete confidentiality.
          </p>
        </div>
      </section>
    </>
  )
}