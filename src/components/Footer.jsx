import { ArrowUp } from 'lucide-react';
import { navLinks, profile, socials } from '../data/portfolioData.js';
import { brandIcon } from './BrandIcons.jsx';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div>
            <p className="footer__name">{profile.name}</p>
            <p className="footer__loc mono">{profile.locationShort}</p>
          </div>
          <nav className="footer__nav" aria-label="Footer">
            {navLinks.map((l) => (
              <a key={l.id} href={`#${l.id}`}>{l.label}</a>
            ))}
          </nav>
          <div className="footer__socials">
            {Object.entries(socials).map(([k, s]) => {
              const Icon = brandIcon[k];
              return (
                <a key={k} href={s.url} target="_blank" rel="noopener noreferrer">
                  <Icon size={16} /> {s.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              );
            })}
          </div>
        </div>
        <div className="footer__bottom">
          <p>© {year} {profile.name}. All rights reserved.</p>
          <a href="#home" className="footer__top-link">
            Back to top <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
