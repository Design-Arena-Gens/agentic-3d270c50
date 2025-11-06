import Link from 'next/link';

export function CTA() {
  return (
    <section className="hero">
      <div className="stack">
        <h2>Replace 15 minutes of scrolling with progress</h2>
        <p className="muted">Start today. Finish with a portfolio of usable assets.</p>
        <div className="cta-row">
          <Link className="btn btn-primary" href="/challenge">Tap to start</Link>
          <Link className="btn" href="/tools">See how it works</Link>
        </div>
      </div>
    </section>
  );
}
