import { about, education } from '../data/portfolioData.js';
import SectionHeader from '../components/SectionHeader.jsx';
import Reveal from '../components/Reveal.jsx';

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <SectionHeader label="About" id="about-title" title="Engineering student, practical builder." />

        <div className="about__grid">
          <div className="about__text">
            {about.paragraphs.map((p, i) => (
              <Reveal as="p" key={i} delay={i * 0.06} className={i === 0 ? 'about__lead' : ''}>
                {p}
              </Reveal>
            ))}
          </div>

          <aside className="about__side">
            <Reveal className="facts">
              <dl>
                {about.facts.map((f) => (
                  <div key={f.label} className="facts__row">
                    <dt className="mono">{f.label}</dt>
                    <dd>{f.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={0.1} className="edu">
              <h3 className="mono edu__label">Education</h3>
              <ol>
                {education.map((e) => (
                  <li key={e.title} className="edu__item">
                    <span className={`edu__status ${e.status === 'Pursuing' ? 'is-live' : ''}`}>{e.status}</span>
                    <p className="edu__title">{e.title}</p>
                    <p className="edu__inst">{e.institute}, {e.place}</p>
                    <p className="edu__detail mono">{e.detail}</p>
                  </li>
                ))}
              </ol>
            </Reveal>
          </aside>
        </div>
      </div>
    </section>
  );
}
