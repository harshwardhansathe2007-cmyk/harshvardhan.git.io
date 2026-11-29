import { ArrowUpRight } from 'lucide-react';

/** External link styled as a button. Always opens in a new tab safely. */
export default function ArrowLink({ href, children, variant = 'primary', icon: Icon, className = '', ...rest }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`btn btn--${variant} ${className}`} {...rest}>
      {Icon && <Icon size={16} />}
      <span>{children}</span>
      <ArrowUpRight size={16} className="btn__arrow" aria-hidden="true" />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
