import { motion } from 'framer-motion';

const ease = [0.22, 1, 0.36, 1];

/** Fades and lifts children into view once, the first time they scroll on screen. */
export default function Reveal({ children, delay = 0, y = 14, as = 'div', className, ...rest }) {
  const M = motion[as];
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.5, ease, delay }}
      {...rest}
    >
      {children}
    </M>
  );
}
