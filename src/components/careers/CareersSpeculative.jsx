import Link from 'next/link'

export default function CareersSpeculative() {
  return (
    <>
      <style>{`
        .cs-section {
          background: var(--gold);
          padding: 100px 80px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 60px;
          position: relative;
          overflow: hidden;
        }

        .cs-section::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: repeating-linear-gradient(
            -60deg,
            transparent,
            transparent 80px,
            rgba(10,22,40,0.03) 80px,
            rgba(10,22,40,0.03) 81px
          );
          pointer-events: none;
        }

        .cs-text { position: relative; z-index: 1; }

        .cs-label {
          font-family: 'Josefin Sans', sans-serif;
          font-size: 9px;
          font-weight: 300;
          letter-spacing: 5px;
          text-transform: uppercase;
          color: rgba(10,22,40,0.5);
          display: block;
          margin-bottom: 20px;
        }

        .cs-title {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: clamp(32px, 4vw, 56px);
          font-weight: 300;
          color: var(--navy);
          line-height: 1.1;
          max-width: 600px;
        }

        .cs-title em { font-style: italic; }

        .cs-body {
          font-family: 'EB Garamond', Georgia, serif;
          font-size: 17px;
          color: rgba(10,22,40,0.55);
          line-height: 1.75;
          margin-top: 20px;
          max-width: 500px;
        }

        .cs-btn {
          font-family: 'Josefin Sans', sans-serif;
          font-size: 10px;
          font-weight: 300;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: var(--cream);
          background: var(--navy);
          padding: 20px 48px;
          text-decoration: none;
          white-space: nowrap;
          border: 1px solid var(--navy);
          transition: all 0.3s;
          flex-shrink: 0;
          position: relative;
          z-index: 1;
        }

        .cs-btn:hover {
          background: transparent;
          color: var(--navy);
        }

        @media (max-width: 1024px) {
          .cs-section {
            flex-direction: column;
            align-items: flex-start;
            padding: 80px 60px;
            gap: 40px;
          }
        }

        @media (max-width: 640px) {
          .cs-section { padding: 64px 24px; }
        }
      `}</style>

      <div className="cs-section">
        <div className="cs-text">
          <span className="cs-label">Don't See the Right Role?</span>
          <h2 className="cs-title">
            Send Us a <em>Speculative</em> Application
          </h2>
          <p className="cs-body">
            If you believe you have something exceptional to offer Rights Law
            Firm, we want to hear from you — even if there is no current
            opening that fits. Send us your CV and a covering letter.
          </p>
        </div>
        <Link href="/contact" className="cs-btn">
          Get in Touch
        </Link>
      </div>
    </>
  )
}