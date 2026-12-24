import { Wordmark } from './Logo.jsx';
import { contact, navLinks } from '../data/site.js';
import { useSeen } from '../hooks/motion.js';

export default function Footer() {
  const [ref, seen] = useSeen(0.4);
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <address>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <a href={contact.phoneHref}>{contact.phone}</a>
            <span>{contact.location}</span>
          </address>
          <nav aria-label="Footer">
            <a href="#home">Home</a>
            {navLinks.map((l) => (
              <a key={l.href} href={l.href}>{l.label}</a>
            ))}
          </nav>
        </div>
        {/* The bolt strikes and the letters light up around it. */}
        <div ref={ref} className={`strike${seen ? ' is-seen' : ''}`}>
          <Wordmark ink="#fff" />
        </div>
        <p className="legal">
          © {new Date().getFullYear()} Serenyx. MSME Udyam certified enterprise. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
