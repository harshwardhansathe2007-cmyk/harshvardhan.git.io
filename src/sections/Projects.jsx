import { motion } from 'framer-motion';
import { Globe } from 'lucide-react';
import { projects } from '../data/portfolioData.js';
import SectionHeader from '../components/SectionHeader.jsx';
import Reveal from '../components/Reveal.jsx';
import ArrowLink from '../components/ArrowLink.jsx';
import ProjectCover from '../components/ProjectCover.jsx';
import { GithubIcon } from '../components/BrandIcons.jsx';

function ProjectCard({ project, index }) {
  return (
    <Reveal as="article" className={`project project--${project.treatment}`} aria-labelledby={`p-${project.id}`}>
      <a href={project.url} target="_blank" rel="noopener noreferrer" className="project__media" tabIndex={-1} aria-hidden="true">
        <motion.div whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 260, damping: 24 }}>
          <ProjectCover project={project} index={index} />
        </motion.div>
      </a>

      <div className="project__info">
        <p className="project__kicker mono">
          <span>{String(index + 1).padStart(2, '0')}</span> {project.kicker}
        </p>
        <h3 id={`p-${project.id}`} className="project__title">{project.title}</h3>
        <p className="project__desc">{project.description}</p>

        {project.tech.length > 0 && (
          <ul className="tags" aria-label="Technologies used">
            {project.tech.map((t) => <li key={t}>{t}</li>)}
          </ul>
        )}

        <div className="project__actions">
          <ArrowLink href={project.url} icon={Globe} variant={project.treatment === 'dark' ? 'light' : 'primary'}>
            Live Project
          </ArrowLink>
          {project.repo && (
            <ArrowLink href={project.repo} icon={GithubIcon} variant="ghost">Source</ArrowLink>
          )}
        </div>
      </div>
    </Reveal>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeader label="Featured Projects" id="projects-title" title="Projects I have worked on.">
          Five websites and web applications I worked on, each deployed and reachable today.
        </SectionHeader>

        <div className="projects">
          {projects.map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}
        </div>
      </div>
    </section>
  );
}
