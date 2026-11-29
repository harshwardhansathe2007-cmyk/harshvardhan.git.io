import Reveal from './Reveal.jsx';

export default function SectionHeader({ label, title, children, id }) {
  return (
    <Reveal as="header" className="section-header">
      <p className="section-header__label">{label}</p>
      <h2 className="section-header__title" id={id}>{title}</h2>
      {children && <p className="section-header__lede">{children}</p>}
    </Reveal>
  );
}
