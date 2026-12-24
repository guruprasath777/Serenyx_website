import { INK, GREEN } from '../data/logo.js';

const SKIN = '#f3f8f6';
const SHADE = '#c9d8d3';

/** Serena, the chat bot. Her hair is cut from the logo's feather shapes. */
export default function Serena({ winking = false }) {
  return (
    <svg viewBox="0 0 120 120" className={`serena${winking ? ' is-nodding' : ''}`} aria-hidden="true">
      {/* shoulders, with the wordmark's bolt on her chest */}
      <path d="M16 120C18 101 34 94 60 94S102 101 104 120Z" fill={GREEN} />
      <path d="M62 101H68L64.5 107H69L58 119L61 110H56Z" fill={INK} />

      <g className="serena-head">
        {/* hair, behind */}
        <path
          d="M60 9C33 9 20 29 21 53C21 71 16 82 9 90C21 92 31 89 37 83H83C89 89 99 92 111 90C104 82 99 71 99 53C100 29 87 9 60 9Z"
          fill={INK}
        />
        <path d="M23 62C23 75 19 83 14 88C24 87 30 81 31 71Z" fill={GREEN} />
        <path d="M97 62C97 75 101 83 106 88C96 87 90 81 89 71Z" fill={GREEN} />

        {/* neck and face */}
        <path d="M51 80H69V95C69 99 51 99 51 95Z" fill={SHADE} />
        <path d="M31 47C31 33 43 27 60 27S89 33 89 47V60C89 77 76 88 60 88S31 77 31 60Z" fill={SKIN} />

        {/* the bot part: ear pieces and a jaw seam */}
        <rect x="24" y="51" width="9" height="17" rx="4.5" fill={GREEN} stroke={INK} strokeWidth="2.5" />
        <rect x="87" y="51" width="9" height="17" rx="4.5" fill={GREEN} stroke={INK} strokeWidth="2.5" />
        <path d="M35 69C38 72 41 73 44 73M85 69C82 72 79 73 76 73" stroke={SHADE} strokeWidth="2" fill="none" strokeLinecap="round" />

        {/* eyes and lashes */}
        {winking ? (
          <path d="M41 60C43.5 55 50.5 55 53 60" stroke={INK} strokeWidth="3" fill="none" strokeLinecap="round" />
        ) : (
          <>
            <ellipse cx="47" cy="58" rx="5.5" ry="7" fill={INK} />
            <circle cx="49" cy="55.5" r="2" fill={GREEN} />
          </>
        )}
        <ellipse cx="73" cy="58" rx="5.5" ry="7" fill={INK} />
        <circle cx="75" cy="55.5" r="2" fill={GREEN} />
        <path
          d="M40 53L36.5 50.5M42.5 50L40 46.5M80 53L83.5 50.5M77.5 50L80 46.5"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinecap="round"
        />

        <path d="M53 73C56 77.5 64 77.5 67 73" stroke={INK} strokeWidth="2.8" fill="none" strokeLinecap="round" />

        {/* fringe: three swept feathers */}
        <path d="M84 24C60 10 27 18 28 56C40 51 56 44 66 29C71 40 80 47 91 53C92 40 91 31 84 24Z" fill={INK} />
        <path d="M58 27C46 30 38 37 34 47C46 43 54 37 58 27Z" fill={GREEN} />
        <path d="M73 28C77 35 82 40 88 43C87 35 82 30 73 28Z" fill={GREEN} />
      </g>
    </svg>
  );
}
