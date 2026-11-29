import { socials } from '../data/portfolioData.js';
import SectionHeader from '../components/SectionHeader.jsx';
import Reveal from '../components/Reveal.jsx';
import ArrowLink from '../components/ArrowLink.jsx';
import { brandIcon } from '../components/BrandIcons.jsx';

const order = ['github', 'leetcode', 'linkedin'];

export default function Profiles() {
  return (
    <section id="profiles" className="section section--tint" aria-labelledby="profiles-title">
      <div className="container">
        <SectionHeader label="Coding Profiles" id="profiles-title" title="Find me online." />

        <div className="profiles">
          {order.map((k, i) => {
            const s = socials[k];
            const Icon = brandIcon[k];
            return (
              <Reveal as="article" key={k} delay={i * 0.06} className={`profile profile--${k}`}>
                <div className="profile__top">
                  <span className="profile__icon"><Icon size={26} /></span>
                  <span className="mono profile__handle">@{s.handle}</span>
                </div>
                <h3 className="profile__name">{s.label}</h3>
                <p className="profile__blurb">{s.blurb}</p>
                <ArrowLink href={s.url} variant="ghost" className="profile__btn">{s.cta}</ArrowLink>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
