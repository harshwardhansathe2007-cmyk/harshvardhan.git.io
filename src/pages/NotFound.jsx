import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { profile } from '../data/portfolioData.js';

export default function NotFound() {
  useEffect(() => {
    const prev = document.title;
    document.title = `Page not found | ${profile.name}`;
    return () => { document.title = prev; };
  }, []);

  return (
    <main className="notfound">
      <p className="mono">Error 404</p>
      <h1>This page <em>doesn&rsquo;t exist.</em></h1>
      <p>The link may be broken, or the page may have moved.</p>
      <Link to="/" className="btn btn--primary btn--large"><ArrowLeft size={16} /> Back to home</Link>
    </main>
  );
}
