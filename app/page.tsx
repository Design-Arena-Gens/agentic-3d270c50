"use client";

import { CTA } from '@/components/CTA';
import { EmailSignup } from '@/components/EmailSignup';
import Link from 'next/link';

export default function Page() {
  return (
    <div className="stack-xl">
      <section className="hero">
        <div className="stack">
          <h1 className="title">28-Day AI Challenge</h1>
          <p className="lede">
            For beginners and busy pros over 40. Trade 15 minutes of scrolling for
            microlearning that actually moves your business forward.
          </p>
          <div className="cta-row">
            <Link className="btn btn-primary" href="/challenge">Start the challenge</Link>
            <Link className="btn" href="/tools">Explore the tools</Link>
          </div>
          <p className="note">Covers ChatGPT, Perplexity, Notion AI, Midjourney, and Canva.</p>
        </div>
      </section>

      <section className="grid-3">
        <div className="card">
          <h3>Microlearning</h3>
          <p>One focused task per day. Real outcomes in 15 minutes.</p>
        </div>
        <div className="card">
          <h3>Built for Roop Solar</h3>
          <p>Prompts and templates tailored for solar marketing and ops.</p>
        </div>
        <div className="card">
          <h3>Track Progress</h3>
          <p>Check off days and see your streak ? saved on your device.</p>
        </div>
      </section>

      <CTA />
      <EmailSignup />
    </div>
  );
}
