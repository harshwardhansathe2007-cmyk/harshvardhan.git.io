import { Award } from 'lucide-react';
import { achievements } from '../data/portfolioData.js';
import SectionHeader from '../components/SectionHeader.jsx';
import Reveal from '../components/Reveal.jsx';

export default function Achievements() {
  return (
    <section id="achievements" className="section section--ink" aria-labelledby="achievements-title">
      <div className="container">
        <SectionHeader label="Achievements" id="achievements-title" title="Academic and internship achievements." />

        <ol className="ach">
          {achievements.map((a, i) => (
            <Reveal as="li" key={a.title} delay={i * 0.05} className="ach__row">
              <span className="mono ach__idx">{String(i + 1).padStart(2, '0')}</span>
              <span className="ach__value">{a.value}</span>
              <span className="ach__text">
                <span className="ach__title">{a.title}</span>
                <span className="ach__context">{a.context}</span>
              </span>
              <Award size={18} className="ach__icon" aria-hidden="true" />
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
