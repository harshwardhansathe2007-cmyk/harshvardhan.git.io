import { Briefcase, Check } from 'lucide-react';
import { experience } from '../data/portfolioData.js';
import SectionHeader from '../components/SectionHeader.jsx';
import Reveal from '../components/Reveal.jsx';

export default function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className="container">
        <SectionHeader label="Experience" id="experience-title" title="Where I have worked." />

        <div className="exp">
          {experience.map((x) => (
            <Reveal as="article" key={x.company} className="exp__item">
              <div className="exp__aside">
                <span className="exp__icon" aria-hidden="true"><Briefcase size={20} strokeWidth={1.6} /></span>
                <div>
                  <p className="mono exp__role">{x.role}</p>
                  {x.period && <p className="exp__period">{x.period}</p>}
                  {x.location && <p className="exp__period">{x.location}</p>}
                </div>
              </div>

              <div className="exp__body">
                <h3 className="exp__company">{x.company}</h3>
                <p className="exp__summary">{x.summary}</p>
                <ul className="exp__highlights">
                  {x.highlights.map((h) => (
                    <li key={h}><Check size={16} aria-hidden="true" /> <span>{h}</span></li>
                  ))}
                </ul>
                <ul className="tags" aria-label="Technologies">
                  {x.stack.map((t) => <li key={t}>{t}</li>)}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
