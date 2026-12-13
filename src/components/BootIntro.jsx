import { useEffect, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { Monogram } from './Icons';

const INTRO_MS = 2450;
const EXIT_MS = 1000;

/**
 * Cinematic entrance sequence. Plays once per mount, tap anywhere to skip.
 * Reduced-motion users get a shortened, static version.
 */
export function BootIntro() {
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState(reduced ? 'done' : 'enter');

  useEffect(() => {
    if (reduced) return;
    const t1 = setTimeout(() => setPhase('exit'), INTRO_MS);
    const t2 = setTimeout(() => setPhase('done'), INTRO_MS + EXIT_MS);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [reduced]);

  if (phase === 'done') return null;

  return (
    <div
      className={`boot-intro boot-intro--${phase}`}
      onClick={() => setPhase('done')}
      role="presentation"
    >
      <div className="boot-intro__inner">
        <Monogram className="boot-intro__mark" />
        <div className="boot-intro__line" />
        <p className="boot-intro__label">PORTFOLIO ARCHIVE</p>
      </div>
    </div>
  );
}
