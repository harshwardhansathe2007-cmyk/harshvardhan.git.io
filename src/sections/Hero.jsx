import { motion } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';
import { profile, socials } from '../data/portfolioData.js';
import { brandIcon } from '../components/BrandIcons.jsx';

const fade = (delay) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: 'easeOut', delay },
});

function Portrait() {
  if (profile.photo) {
    return (
      <picture>
        {profile.photoWebp && <source srcSet={profile.photoWebp} type="image/webp" />}
        <img
          src={profile.photo}
          alt={`Portrait of ${profile.name}`}
          className="portrait__img"
          width="460"
          height="460"
          fetchpriority="high"
          decoding="async"
        />
      </picture>
    );
  }
  return (
    <div className="portrait__mono" aria-hidden="true">
      <span>{profile.initials}</span>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-name">
      <div className="container hero__grid">
        <div className="hero__copy">
          <motion.p className="hero__eyebrow" {...fade(0)}>
            <MapPin size={14} aria-hidden="true" /> {profile.locationShort}
          </motion.p>

          <motion.h1 id="hero-name" className="hero__name" {...fade(0.05)}>
            {profile.name}
          </motion.h1>

          <motion.p className="hero__role" {...fade(0.1)}>{profile.role}</motion.p>

          <motion.p className="hero__headline" {...fade(0.15)}>{profile.headline}</motion.p>

          <motion.p className="hero__intro" {...fade(0.2)}>{profile.intro}</motion.p>

          <motion.div className="hero__actions" {...fade(0.25)}>
            <a href="#projects" className="btn btn--primary">
              View My Projects <ArrowRight size={16} className="btn__arrow" aria-hidden="true" />
            </a>
            <a href="#contact" className="btn btn--ghost">Let's Connect</a>
            <ul className="hero__socials" aria-label="Profiles">
              {Object.entries(socials).map(([k, s]) => {
                const Icon = brandIcon[k];
                return (
                  <li key={k}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`${s.label} (opens in a new tab)`} title={s.label}>
                      <Icon size={17} />
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        </div>

        <motion.div className="portrait" {...fade(0.1)}>
          <Portrait />
        </motion.div>
      </div>
    </section>
  );
}
