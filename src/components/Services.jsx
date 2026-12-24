import { useState } from 'react';
import { services } from '../data/site.js';
import { demos } from './ServiceDemos.jsx';

export default function Services() {
  const [open, setOpen] = useState('web');

  return (
    <section id="services" className="services wrap">
      <h2>Four things we make. Try each one.</h2>
      <div className="service-list">
        {services.map((s) => {
          const Demo = demos[s.id];
          const isOpen = open === s.id;
          return (
            <div key={s.id} className={`service${isOpen ? ' is-open' : ''}`}>
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`service-${s.id}`}
                  onClick={() => setOpen(isOpen ? null : s.id)}
                >
                  {s.title}
                  <span className="cross" aria-hidden="true" />
                </button>
              </h3>
              <div id={`service-${s.id}`} className="service-body">
                <div>
                  <div className="service-inner">
                    <p>{s.body}</p>
                    <Demo />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
