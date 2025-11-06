import Link from 'next/link';

export function Nav() {
  return (
    <nav className="container nav">
      <div className="logo">Roop Solar ? AI Challenge</div>
      <div>
        <Link href="/">Home</Link>
        <Link href="/challenge" style={{ marginLeft: 12 }}>Challenge</Link>
        <Link href="/tools" style={{ marginLeft: 12 }}>Tools</Link>
      </div>
    </nav>
  );
}
