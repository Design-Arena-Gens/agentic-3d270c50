import type { Metadata } from 'next';
import './globals.css';
import { Nav } from '@/components/Nav';

export const metadata: Metadata = {
  title: '28-Day AI Challenge ? Roop Solar',
  description:
    'Replace 15 minutes of scrolling with AI microlearning. Practical daily exercises for ChatGPT, Perplexity, Notion AI, Midjourney, and Canva.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Nav />
        <main className="container">{children}</main>
        <footer className="footer">
          <div className="container small">
            <p>? {new Date().getFullYear()} Roop Solar ? 28-Day AI Challenge</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
