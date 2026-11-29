import { skillGroups } from '../data/portfolioData.js';
import SectionHeader from '../components/SectionHeader.jsx';
import Reveal from '../components/Reveal.jsx';
import TechIcon from '../components/TechIcon.jsx';

export default function Skills() {
  return (
    <section id="skills" className="section section--tint" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeader label="Skills & Technologies" id="skills-title" title="The tools I build with.">
          Grouped by where they sit in the stack, from languages learned in coursework to the tools I use to ship web applications.
        </SectionHeader>

        <div className="skills__grid">
          {skillGroups.map((g, gi) => (
            <Reveal key={g.id} delay={gi * 0.05} className={`skill-card skill-card--${g.id}`}>
              <div className="skill-card__head">
                <span className="mono skill-card__index">{String(gi + 1).padStart(2, '0')}</span>
                <h3>{g.title}</h3>
                <p>{g.note}</p>
              </div>
              <ul className="skill-card__list">
                {g.items.map((s) => (
                  <li key={s.name} className="chip">
                    <TechIcon icon={s.icon} name={s.name} size={18} />
                    <span>{s.name}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
