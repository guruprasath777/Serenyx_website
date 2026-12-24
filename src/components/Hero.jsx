import { useEffect, useRef, useState } from 'react';
import { Eagle } from './Logo.jsx';
import { prefersReducedMotion } from '../hooks/motion.js';

export default function Hero() {
  const canvasRef = useRef(null);
  const perchRef = useRef(null);
  const eagleRef = useRef(null);
  // The flat logo stands in under reduced motion or when WebGL won't start.
  const [flat, setFlat] = useState(prefersReducedMotion);
  const [winking, setWinking] = useState(false);
  // On a slow phone the flat logo also holds the space until the 3D one is ready.
  const [holding, setHolding] = useState(false);

  useEffect(() => {
    if (flat) return undefined;
    let cancelled = false;
    let late = false;
    const timer = setTimeout(() => {
      late = true;
      setHolding(true);
    }, 900);
    const onReady = () => {
      clearTimeout(timer);
      setHolding(false);
      return late;
    };
    import('../three/eagle.js')
      .then(({ createEagle }) => {
        if (!cancelled) eagleRef.current = createEagle(canvasRef.current, perchRef.current, onReady);
      })
      .catch(() => !cancelled && setFlat(true));
    return () => {
      cancelled = true;
      clearTimeout(timer);
      eagleRef.current?.dispose();
      eagleRef.current = null;
    };
  }, [flat]);

  function wink() {
    eagleRef.current?.wink();
    if (flat) {
      setWinking(true);
      setTimeout(() => setWinking(false), 350);
    }
  }

  return (
    <section id="home" className="hero">
      {!flat && <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />}

      <div className="hero-inner">
        <button
          type="button"
          ref={perchRef}
          className="perch"
          onClick={wink}
          aria-label="Make the Serenyx eagle wink"
        >
          {(flat || holding) && <Eagle winking={winking} />}
        </button>

        <div className="hero-copy">
          <h1>Your brand deserves a website that winks back.</h1>
          <p>
            Serenyx builds websites, software, video and print for startups and creators, at prices
            a new business can afford.
          </p>
          <div className="hero-actions">
            <a href="#contact" className="btn btn-ink">Start a project</a>
            <a href="#pricing" className="btn btn-line">See prices</a>
          </div>
        </div>
      </div>
    </section>
  );
}
