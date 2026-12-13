import { useEffect, useState } from 'react';

/** Animated counter for stat cards — respects reduced motion. */
export function useCountUp(target, duration = 950) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (typeof target !== 'number' || target <= 0) {
      setValue(target || 0);
      return;
    }
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setValue(target);
      return;
    }
    let start = null;
    let frame;
    const step = (ts) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      setValue(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [target, duration]);

  return value;
}
