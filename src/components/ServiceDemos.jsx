import { useId, useState } from 'react';
import { Eagle } from './Logo.jsx';

/* One small working demo per service: each shows what the service does by
   letting the visitor do it. The businesses and orders in them are made up. */

function WebDemo() {
  const id = useId();
  const [width, setWidth] = useState(100);
  return (
    <div className="demo">
      <div className="demo-stage">
        <div className="mini-site" style={{ width: `${width}%` }} aria-hidden="true">
          <div className="mini-page">
            <div className="mini-bar"><b>Corner Bakery</b><i /><i /><i /></div>
            <div className="mini-hero">
              <strong>Bread out of the oven at six.</strong>
              <span>Order for pickup</span>
            </div>
            <div className="mini-grid"><i /><i /><i /></div>
          </div>
        </div>
      </div>
      <label htmlFor={id}>Drag to change the screen size</label>
      <input id={id} type="range" min="30" max="100" value={width} onChange={(e) => setWidth(+e.target.value)} />
    </div>
  );
}

const ORDERS = [
  ['Order 214', '₹1,240', 'Paid'],
  ['Order 215', '₹680', 'Packing'],
  ['Order 216', '₹2,150', 'Paid'],
  ['Order 217', '₹430', 'Waiting'],
  ['Order 218', '₹990', 'Paid'],
];

function SoftwareDemo() {
  const [sorted, setSorted] = useState(false);
  return (
    <div className="demo">
      <div className={`demo-stage slips${sorted ? ' is-sorted' : ''}`} aria-hidden="true">
        {ORDERS.map(([a, b, c], i) => (
          <div key={a} className="slip" style={{ '--i': i }}>
            <span>{a}</span>
            <span>{b}</span>
            <span>{c}</span>
          </div>
        ))}
      </div>
      <button type="button" className="btn btn-ink" aria-pressed={sorted} onClick={() => setSorted((s) => !s)}>
        {sorted ? 'Mess them up again' : 'Sort the orders'}
      </button>
    </div>
  );
}

function VideoDemo() {
  const id = useId();
  const [at, setAt] = useState(35);
  // Feathers apart at both ends, locked together through the middle clip.
  const scatter = at < 60 ? (1 - at / 60) ** 2 : ((at - 60) / 40) ** 2 * 0.8;
  return (
    <div className="demo">
      <div className="demo-stage video-frame">
        <Eagle scatter={scatter < 0.002 ? 0 : scatter} ink="#fff" />
      </div>
      <label htmlFor={id}>Scrub the timeline</label>
      <div className="timeline" style={{ '--at': at / 100 }}>
        <i style={{ flex: 3 }} />
        <i style={{ flex: 5 }} />
        <i style={{ flex: 2 }} />
        <input id={id} type="range" min="0" max="100" value={at} onChange={(e) => setAt(+e.target.value)} />
      </div>
    </div>
  );
}

const FORMATS = [
  { id: 'story', label: 'Story' },
  { id: 'post', label: 'Post' },
  { id: 'banner', label: 'Banner' },
];

function PosterDemo() {
  const [format, setFormat] = useState('story');
  return (
    <div className="demo">
      <div className="demo-stage poster-stage" aria-hidden="true">
        <div className={`poster poster-${format}`}>
          <Eagle />
          <strong>Now open Sundays</strong>
        </div>
      </div>
      <div className="formats" role="group" aria-label="Poster format">
        {FORMATS.map((f) => (
          <button key={f.id} type="button" aria-pressed={format === f.id} onClick={() => setFormat(f.id)}>
            {f.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export const demos = { web: WebDemo, software: SoftwareDemo, video: VideoDemo, design: PosterDemo };
