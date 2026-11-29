/**
 * Project preview. Shows the real screenshot when `project.image` is set;
 * otherwise a typographic cover inside a browser frame showing the live domain.
 */
export default function ProjectCover({ project, index }) {
  return (
    <div className={`cover cover--${project.id}`}>
      <div className="cover__chrome" aria-hidden="true">
        <span /><span /><span />
        <p className="cover__url mono">{project.domain}</p>
      </div>
      <div className="cover__body">
        {project.image ? (
          <img src={project.image} alt={`Screenshot of the ${project.title} website`} loading="lazy" decoding="async" />
        ) : project.modules ? (
          <div className="cover__modules" aria-hidden="true">
            <p className="cover__label mono">Application modules</p>
            <ul>
              {project.modules.map((m, i) => (
                <li key={m} style={{ '--i': i }}>
                  <span className="mono">{String(i + 1).padStart(2, '0')}</span>
                  {m}
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="cover__art" aria-hidden="true">
            <span className="cover__num">{String(index + 1).padStart(2, '0')}</span>
            <span className="cover__title">{project.title}</span>
            <span className="cover__kicker mono">{project.kicker}</span>
          </div>
        )}
      </div>
    </div>
  );
}
