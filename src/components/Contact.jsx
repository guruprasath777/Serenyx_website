import { useState } from 'react';
import { contact, packageOptions } from '../data/site.js';
import { Eagle } from './Logo.jsx';

/**
 * There is no backend. The static version silently reloaded the page and threw
 * the message away; in a SPA that would blank the whole app, so submit is
 * intercepted and handed to the visitor's mail client pre-filled.
 *
 * This is a stopgap, not a solution — it needs a configured mail client and
 * gives no delivery guarantee. Replace with Formspree / Netlify Forms / a small
 * API route when there's somewhere to POST to.
 */
export default function Contact({ chosen, onChoose }) {
  const [status, setStatus] = useState(null);
  const [winking, setWinking] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = (data.get('name') || '').toString().trim();
    const email = (data.get('email') || '').toString().trim();
    const pkg = (data.get('package') || '').toString().trim();
    const message = (data.get('message') || '').toString().trim();

    const subject = `Website inquiry${pkg ? `: ${pkg}` : ''}`;
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      pkg ? `Package: ${pkg}` : null,
      '',
      message,
    ]
      .filter((l) => l !== null)
      .join('\n');

    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    setWinking(true);
    setTimeout(() => setWinking(false), 450);
    setStatus(
      `Opening your email app with the message pre-filled. If nothing happens, write to ${contact.email} directly.`
    );
  }

  return (
    <section id="contact" className="contact">
      <div className="wrap contact-grid">
        <div className="contact-intro">
          <h2>Tell us what you are building</h2>
          <p>
            Or write to <a href={`mailto:${contact.email}`}>{contact.email}</a>. We reply within 48
            hours, Monday to Saturday.
          </p>
          <Eagle className="contact-eagle" winking={winking} />
        </div>

        <form onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="cf-name">Name</label>
            <input id="cf-name" name="name" type="text" autoComplete="name" required />
          </div>
          <div className="field">
            <label htmlFor="cf-email">Email</label>
            <input id="cf-email" name="email" type="email" autoComplete="email" required />
          </div>
          <div className="field field-wide">
            <label htmlFor="cf-package">Package</label>
            <select
              id="cf-package"
              name="package"
              value={chosen}
              onChange={(e) => onChoose(e.target.value)}
            >
              <option value="">Not sure yet</option>
              {packageOptions.map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>
          </div>
          <div className="field field-wide">
            <label htmlFor="cf-message">Your project</label>
            <textarea
              id="cf-message"
              name="message"
              rows="4"
              required
              placeholder="What you are building, and roughly when you need it."
            />
          </div>
          <button type="submit" className="btn btn-ink">
            Write the email
          </button>
          <p role="status" aria-live="polite" className="form-status">
            {status}
          </p>
        </form>
      </div>
    </section>
  );
}
