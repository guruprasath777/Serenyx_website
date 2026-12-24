import { useState } from 'react';

/* Portfolio artwork that answers the cursor. All three draw in a 600x380 box
   and share one pointer hook. They illustrate the job; they aren't screenshots. */
const W = 600;
const H = 380;

function usePointerIn(rest) {
  const [p, setP] = useState(rest);
  return [
    p,
    {
      onPointerMove(e) {
        const r = e.currentTarget.getBoundingClientRect();
        // The svg is drawn "slice", so undo its scale and centring.
        const k = Math.max(r.width / W, r.height / H);
        setP([
          (e.clientX - r.left - r.width / 2) / k + W / 2,
          (e.clientY - r.top - r.height / 2) / k + H / 2,
        ]);
      },
      onPointerLeave: () => setP(rest),
    },
  ];
}

const svgProps = {
  viewBox: `0 0 ${W} ${H}`,
  preserveAspectRatio: 'xMidYMid slice',
  className: 'scene',
  'aria-hidden': true,
};

const CAMERAS = [[90, 92], [300, 62], [510, 92]];
const CAMERA_REST = [330, 300];

function Cameras() {
  const [[x, y], handlers] = usePointerIn(CAMERA_REST);
  return (
    <svg {...svgProps} {...handlers}>
      <rect width={W} height={H} fill="#dfe9e5" />
      {CAMERAS.map(([cx, cy]) => {
        const a = (Math.atan2(y - cy, x - cx) * 180) / Math.PI;
        const reach = Math.hypot(x - cx, y - cy);
        return (
          <g key={cx} className="turn" style={{ transform: `translate(${cx}px, ${cy}px) rotate(${a}deg)` }}>
            <path d={`M34 0L${reach} ${-reach * 0.2 - 12}V${reach * 0.2 + 12}Z`} fill="#0ad884" opacity=".5" />
          </g>
        );
      })}
      <circle cx={x} cy={y} r="17" fill="#fff" className="glide" />
      <circle cx={x} cy={y} r="7" fill="#0c1b1f" className="glide" />
      {CAMERAS.map(([cx, cy]) => {
        const a = (Math.atan2(y - cy, x - cx) * 180) / Math.PI;
        return (
          <g key={cx}>
            <path d={`M${cx} ${cy}V0`} stroke="#0c1b1f" strokeWidth="9" />
            <g className="turn" style={{ transform: `translate(${cx}px, ${cy}px) rotate(${a}deg)` }}>
              <path d="M-36 -21H24L38 -13V13L24 21H-36Z" fill="#0c1b1f" />
              <circle cx="30" r="7" fill="#0ad884" />
            </g>
          </g>
        );
      })}
    </svg>
  );
}

const PEOPLE = Array.from({ length: 40 }, (_, i) => {
  const col = i % 8;
  const row = Math.floor(i / 8);
  return [
    48 + col * 72 + Math.sin(i * 12.9) * 21,
    44 + row * 73 + Math.cos(i * 7.7) * 19,
    9 + ((i * 7) % 5) * 1.8,
  ];
});
const CROWD_REST = [350, 170];

function Community() {
  const [[x, y], handlers] = usePointerIn(CROWD_REST);
  const near = PEOPLE.map(([px, py]) => Math.max(0, 1 - Math.hypot(px - x, py - y) / 170));
  return (
    <svg {...svgProps} {...handlers}>
      <rect width={W} height={H} fill="#00754a" />
      {PEOPLE.flatMap(([ax, ay], i) =>
        PEOPLE.slice(i + 1).map(([bx, by], k) => {
          const j = i + 1 + k;
          const pull = Math.min(near[i], near[j]);
          if (!pull || Math.hypot(ax - bx, ay - by) > 112) return null;
          return (
            <line key={`${i}-${j}`} x1={ax} y1={ay} x2={bx} y2={by} stroke="#0ad884" strokeWidth={1 + pull * 6} />
          );
        })
      )}
      {PEOPLE.map(([px, py, r], i) => (
        <circle key={i} cx={px} cy={py} r={r + near[i] * 12} fill={near[i] ? '#fff' : '#0c1b1f'} />
      ))}
    </svg>
  );
}

const SHEETS = ['#0c1b1f', '#ffffff', '#00754a', '#ffffff', '#0c1b1f'];
const SHEET_REST = [400, 190];

function Posters() {
  const [[x], handlers] = usePointerIn(SHEET_REST);
  const spread = 4 + (x / W) * 17;
  return (
    <svg {...svgProps} {...handlers}>
      <rect width={W} height={H} fill="#0ad884" />
      {SHEETS.map((fill, i) => {
        const leaf = fill === '#ffffff' ? '#00754a' : '#0ad884';
        return (
          <g
            key={i}
            className="turn"
            style={{ transform: `translate(300px, 470px) rotate(${(i - 2) * spread}deg)` }}
          >
            <rect x="-88" y="-405" width="176" height="256" fill={fill} />
            <path d="M-58 -190C-58 -300 -10 -360 58 -375C58 -270 20 -205 -58 -190Z" fill={leaf} />
            <path d="M-58 -190L30 -330" stroke={fill} strokeWidth="5" />
          </g>
        );
      })}
    </svg>
  );
}

export const scenes = { rr: Cameras, stem: Community, naturals: Posters };
