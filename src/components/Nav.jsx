import { useEffect, useState } from 'react';
import { navLinks } from '../data/site.js';
import { Eagle, Wordmark } from './Logo.jsx';

export default function Nav() {
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  // Gets out of the way while reading down, returns as soon as you scroll up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 40);
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 400);
        last = y;
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const cls = ['nav', solid && 'is-solid', hidden && !open && 'is-hidden', open && 'is-open'];

  return (
    <header className={cls.filter(Boolean).join(' ')}>
      <a href="#home" className="nav-logo" aria-label="Serenyx, back to top" onClick={() => setOpen(false)}>
        <Eagle className="nav-eagle" />
        <Wordmark className="nav-word" />
      </a>

      <button
        type="button"
        className="nav-toggle"
        aria-expanded={open}
        aria-controls="site-menu"
        onClick={() => setOpen((o) => !o)}
      >
        {open ? 'Close' : 'Menu'}
      </button>

      <nav id="site-menu" className="nav-links" aria-label="Main">
        {navLinks.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
        <a href="#contact" className="btn btn-ink" onClick={() => setOpen(false)}>
          Start a project
        </a>
      </nav>
    </header>
  );
}
