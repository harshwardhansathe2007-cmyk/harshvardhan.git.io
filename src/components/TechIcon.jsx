import {
  siC, siCplusplus, siOpenjdk, siPython, siJavascript, siHtml5, siCss, siReact, siVite,
  siReactrouter, siNodedotjs, siExpress, siMongodb, siPostgresql, siMysql, siGit, siGithub,
  siDocker, siRedis, siJsonwebtokens,
} from 'simple-icons';
import { Cloud, Workflow, Braces } from 'lucide-react';

const simple = {
  c: siC, cplusplus: siCplusplus, openjdk: siOpenjdk, python: siPython, javascript: siJavascript,
  html5: siHtml5, css: siCss, react: siReact, vite: siVite, reactrouter: siReactrouter,
  nodedotjs: siNodedotjs, express: siExpress, mongodb: siMongodb, postgresql: siPostgresql,
  mysql: siMysql, git: siGit, github: siGithub, docker: siDocker, redis: siRedis,
  jsonwebtokens: siJsonwebtokens,
};
const lucide = { cloud: Cloud, cicd: Workflow, api: Braces };

/** Brand colour that is too dark to show on the dark hover state falls back to ink. */
function brandColor(hex) {
  const n = parseInt(hex, 16);
  const lum = 0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255);
  return lum < 40 ? 'var(--ink)' : `#${hex}`;
}

export default function TechIcon({ icon, name, size = 22 }) {
  const si = simple[icon];
  if (si) {
    return (
      <span className="tech-icon" style={{ '--brand': brandColor(si.hex) }} aria-hidden="true">
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d={si.path} /></svg>
      </span>
    );
  }
  const L = lucide[icon];
  if (L) {
    return (
      <span className="tech-icon" style={{ '--brand': 'var(--accent)' }} aria-hidden="true">
        <L size={size} strokeWidth={1.6} />
      </span>
    );
  }
  return <span className="tech-icon tech-icon--mono" aria-hidden="true">{name.slice(0, 2)}</span>;
}
