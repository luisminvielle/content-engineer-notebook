import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'The Content Engineering Notebook — Luis Minvielle',
  description:
    'Long-form notes on technical writing, content pipelines, and the agent workflows that ship them.',
};

function Masthead() {
  const date = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <header className="masthead">
      <h1>The Content Engineering Notebook</h1>
      <p className="tagline">
        &ldquo;The technical writer who codes, and the pipeline that ships the writing.&rdquo;
      </p>
      <div className="dateline">
        <span>Vol. I · No. 1</span>
        <span>{date}</span>
        <span>Est. 2026</span>
      </div>
    </header>
  );
}

function TopNav() {
  return (
    <nav className="topnav">
      <a href="/">Front Page</a>
      <a href="/posts/claude-code-pipeline/">Pipelines</a>
      <a href="/posts/what-is-content-engineering/">Essays</a>
      <a href="/colophon/">Colophon</a>
    </nav>
  );
}

function Footer() {
  return (
    <footer className="colophon">
      <p>Set in Source Serif and Courier Prime. Printed in plain HTML.</p>
      <p>
        &copy; 2026 Luis Minvielle ·{' '}
        <a href="https://luisminvielle.github.io">luisminvielle.github.io</a> ·{' '}
        <a href="https://linkedin.com/in/luisminv">LinkedIn</a>
      </p>
    </footer>
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <main>
          <Masthead />
          <TopNav />
          {children}
          <Footer />
        </main>
      </body>
    </html>
  );
}
