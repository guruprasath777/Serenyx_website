import { faqs } from '../data/site.js';

export default function Faq() {
  return (
    <section id="questions" className="faq wrap">
      <h2>Questions people ask first</h2>
      <dl>
        {faqs.map((f) => (
          <div key={f.q}>
            <dt>{f.q}</dt>
            <dd>{f.a}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
