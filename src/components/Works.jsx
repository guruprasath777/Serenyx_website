import { works } from '../data/site.js';
import { scenes } from './WorkScenes.jsx';

export default function Works() {
  return (
    <section id="works" className="works">
      <div className="wrap">
        <h2>Work we have done</h2>
        <div className="work-grid">
          {works.map((w) => {
            const Scene = scenes[w.id];
            return (
              <article key={w.id} className={`work work-${w.id}`}>
                <div className="work-art">
                  <Scene />
                </div>
                <div className="work-text">
                  <h3>{w.title}</h3>
                  <p className="work-kind">{w.chip}</p>
                  <p>{w.body}</p>
                  {w.href && (
                    <a href={w.href} target="_blank" rel="noopener noreferrer">
                      Visit the {w.title} site
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
