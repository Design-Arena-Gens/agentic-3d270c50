"use client";

import { useEffect, useMemo, useState } from 'react';
import { ProgressTracker } from '@/components/ProgressTracker';

export default function ChallengePage() {
  const storageKey = 'ai-challenge-progress-v1';
  type Day = { id: number; title: string; tool: string; summary: string };

  const days: Day[] = useMemo(
    () => [
      { id: 1, title: 'Account setup + prompt basics', tool: 'ChatGPT', summary: 'Create account, learn system/user messages, copy a brand brief.' },
      { id: 2, title: 'Tone and style transfer', tool: 'ChatGPT', summary: 'Rewrite a website paragraph in 3 tones.' },
      { id: 3, title: 'Content outline generator', tool: 'ChatGPT', summary: 'Create outline for a rooftop solar blog.' },
      { id: 4, title: 'FAQ drafting', tool: 'ChatGPT', summary: 'Draft 5 FAQs from customer emails.' },
      { id: 5, title: 'Cold email variations', tool: 'ChatGPT', summary: 'Generate 3 versions targeting HOAs.' },

      { id: 6, title: 'Competitive scan', tool: 'Perplexity', summary: 'Find 3 differentiators vs. local installers.' },
      { id: 7, title: 'Source-backed stat hunt', tool: 'Perplexity', summary: 'Pull 5 stats with citations.' },
      { id: 8, title: 'Policy watch', tool: 'Perplexity', summary: 'Summarize a new incentive in your state.' },
      { id: 9, title: 'Customer persona quickstart', tool: 'Perplexity', summary: 'Draft a suburban homeowner persona.' },
      { id: 10, title: 'Myth-busting listicle', tool: 'Perplexity', summary: 'Outline 7 myths about solar payback.' },

      { id: 11, title: 'Habit tracker setup', tool: 'Notion AI', summary: 'Create a daily 15-min tracker with streaks.' },
      { id: 12, title: 'Weekly content calendar', tool: 'Notion AI', summary: 'Plan 1 blog + 2 posts.' },
      { id: 13, title: 'Proposal checklist', tool: 'Notion AI', summary: 'Build reusable pre-install checklist.' },
      { id: 14, title: 'Meeting notes template', tool: 'Notion AI', summary: 'Auto-summarize sales call notes.' },
      { id: 15, title: 'Email library', tool: 'Notion AI', summary: 'Collect best-performing email snippets.' },

      { id: 16, title: 'Hero image concept', tool: 'Midjourney', summary: 'Prompt 4 concepts for rooftop installs.' },
      { id: 17, title: 'Before/after visual', tool: 'Midjourney', summary: 'Create transformation visuals.' },
      { id: 18, title: 'Ad creative variants', tool: 'Midjourney', summary: '3 ad backgrounds for A/B tests.' },
      { id: 19, title: 'Icon set', tool: 'Midjourney', summary: 'Generate 6 clean solar icons.' },
      { id: 20, title: 'Lifestyle imagery', tool: 'Midjourney', summary: 'Homeowners with panels ? 4 styles.' },

      { id: 21, title: 'Infographic template', tool: 'Canva', summary: 'Turn stats into a one-pager.' },
      { id: 22, title: 'Case study card', tool: 'Canva', summary: 'Single-slide customer story.' },
      { id: 23, title: 'Proposal cover', tool: 'Canva', summary: 'Brand-aligned cover page.' },
      { id: 24, title: 'Social post set', tool: 'Canva', summary: 'Square + story + LinkedIn.' },
      { id: 25, title: 'Website banner', tool: 'Canva', summary: 'Responsive hero banner variants.' },

      { id: 26, title: 'Review response helper', tool: 'ChatGPT', summary: 'Draft polite responses to reviews.' },
      { id: 27, title: 'Objection handling', tool: 'ChatGPT', summary: 'Scripts for price and payback concerns.' },
      { id: 28, title: 'Wrap-up + next steps', tool: 'All', summary: 'Ship one asset. Reflect and plan.' }
    ],
    []
  );

  const [checked, setChecked] = useState<Record<number, boolean>>({});

  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) setChecked(JSON.parse(raw));
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(checked));
    } catch {}
  }, [checked]);

  const completed = Object.values(checked).filter(Boolean).length;
  const total = days.length;

  return (
    <div className="stack-xl">
      <header className="stack">
        <h1 className="title">Your 28-Day Plan</h1>
        <p className="lede">Check off one practical task every day.</p>
        <ProgressTracker completed={completed} total={total} />
      </header>

      <div className="grid-3">
        {days.map((d) => (
          <label key={d.id} className={`card day ${checked[d.id] ? 'done' : ''}`}>
            <div className="day-head">
              <input
                aria-label={`Mark day ${d.id} complete`}
                type="checkbox"
                checked={!!checked[d.id]}
                onChange={(e) => setChecked((prev) => ({ ...prev, [d.id]: e.target.checked }))}
              />
              <span className="pill">Day {d.id}</span>
              <span className="pill pill-muted">{d.tool}</span>
            </div>
            <h3>{d.title}</h3>
            <p className="muted">{d.summary}</p>
          </label>
        ))}
      </div>

      <section className="card stack">
        <h3>Tip: 15-Minute Method</h3>
        <ul className="bullets">
          <li><strong>3 min</strong>: Read the task and example</li>
          <li><strong>10 min</strong>: Do the work (no perfection)</li>
          <li><strong>2 min</strong>: Save output and check off</li>
        </ul>
      </section>
    </div>
  );
}
