"use client";

import { useEffect, useState } from 'react';

export function EmailSignup() {
  const storageKey = 'ai-challenge-subscriber-v1';
  const [email, setEmail] = useState('');
  const [saved, setSaved] = useState<string | null>(null);

  useEffect(() => {
    try {
      const e = localStorage.getItem(storageKey);
      if (e) setSaved(e);
    } catch {}
  }, []);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.includes('@')) return;
    try {
      localStorage.setItem(storageKey, email);
      setSaved(email);
      setEmail('');
    } catch {}
  }

  if (saved) {
    return (
      <div className="card success">
        <strong>You're in!</strong>
        <p className="muted">Updates will be sent to {saved} (saved on this device).</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="card stack">
      <h3>Join the challenge</h3>
      <p className="muted">Get reminders and templates. Zero spam.</p>
      <div className="form-row">
        <input
          className="input"
          type="email"
          placeholder="you@company.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button className="btn btn-primary" type="submit">Join</button>
      </div>
    </form>
  );
}
