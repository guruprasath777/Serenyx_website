import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../hooks/motion.js';

const TEXT =
  'We are an MSME-certified digital studio. We build it, launch it, and then stay on for the fixes, updates and new features your business needs next.';

/** Reads itself in: words ink up as the paragraph crosses the screen. */
export default function Statement() {
  const ref = useRef(null);
  const words = TEXT.split(' ');

  useEffect(() => {
    const el = ref.current;
    if (prefersReducedMotion()) return undefined;
    const onScroll = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = (vh * 0.88 - r.top) / (r.height + vh * 0.38);
      el.style.setProperty('--p', Math.min(1.1, Math.max(0, p)).toFixed(3));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section className="statement wrap">
      <p ref={ref}>
        {words.map((w, i) => (
          <span key={i} style={{ '--at': (i / words.length).toFixed(3) }}>
            {w}{' '}
          </span>
        ))}
      </p>
    </section>
  );
}
