import {
  eagleParts, wordmarkParts, EAGLE_VIEWBOX, WORDMARK_VIEWBOX, INK, GREEN,
} from '../data/logo.js';

// Where each group sits when the flat eagle is taken apart: [x, y, degrees].
const APART = {
  wing1: [-120, -260, -50], wing2: [-330, -60, -35], wing3: [-300, 160, 40],
  head: [300, -240, 45], body: [60, 40, 90], tail: [-120, 330, -60], ball: [280, 260, 180],
};

/** The eagle as flat SVG. `scatter` 0 = the logo, 1 = feathers apart. */
export function Eagle({ scatter = 0, winking = false, ink = INK, className, title }) {
  return (
    <svg
      viewBox={EAGLE_VIEWBOX}
      className={className}
      fillRule="evenodd"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {eagleParts.map((p, i) => {
        const [x, y, r] = APART[p.g === 'eye' ? 'head' : p.g];
        const move = scatter
          ? `translate(${x * scatter} ${y * scatter}) rotate(${r * scatter} 540 460)`
          : undefined;
        return (
          <g key={i} transform={move}>
            <path
              d={p.d}
              fill={p.tone === 'green' ? GREEN : ink}
              className={p.g === 'eye' ? `eye${winking ? ' is-winking' : ''}` : undefined}
            />
          </g>
        );
      })}
    </svg>
  );
}

const bustParts = eagleParts.filter((p) => ['head', 'eye', 'body', 'wing3', 'wing2'].includes(p.g));

/** Head and shoulder, for the chat. Drawn for green: the logo's green goes white. */
export function EagleBust({ winking = false }) {
  return (
    <svg
      viewBox="432 262 345 310"
      className={`bust${winking ? ' is-nodding' : ''}`}
      fillRule="evenodd"
      aria-hidden="true"
    >
      {bustParts.map((p, i) => (
        <path
          key={i}
          d={p.d}
          fill={p.tone === 'green' ? '#fff' : INK}
          className={p.g === 'eye' ? `eye${winking ? ' is-winking' : ''}` : undefined}
        />
      ))}
    </svg>
  );
}

export function Wordmark({ ink = INK, className }) {
  return (
    <svg viewBox={WORDMARK_VIEWBOX} className={className} role="img" aria-label="Serenyx">
      {wordmarkParts.map((p, i) => (
        <path
          key={i}
          d={p.d}
          fill={p.id === 'bolt' ? GREEN : ink}
          className={p.id === 'bolt' ? 'bolt' : 'letter'}
          style={{ '--i': i }}
        />
      ))}
    </svg>
  );
}
