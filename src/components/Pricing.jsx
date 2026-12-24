import { packages } from '../data/site.js';
import { useSeen } from '../hooks/motion.js';

/** Four packages hung like flight feathers: the bigger the build, the longer
 *  the feather. They unfurl once, left to right, when the section arrives. */
export default function Pricing({ onChoose }) {
  const [ref, seen] = useSeen(0.15);

  return (
    <section id="pricing" className="pricing">
      <div className="wrap">
        <div className="pricing-head">
          <h2>Pick a package</h2>
          <p>Priced for businesses that are just getting started. Not sure? Choose the closest and tell us more.</p>
        </div>

        <div ref={ref} className={`feathers${seen ? ' is-seen' : ''}`}>
          {packages.map((p, i) => (
            <article key={p.id} className={`feather${p.featured ? ' is-featured' : ''}`} style={{ '--i': i }}>
              <h3>{p.name}</h3>
              {p.featured && <p className="popular">Most popular</p>}
              <p className="price">
                <strong>{p.price}</strong>
                {p.priceNote && <span>{p.priceNote}</span>}
              </p>
              <ul>
                {p.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <a href="#contact" className="btn" onClick={() => onChoose(p.name)}>
                Choose {p.name}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
