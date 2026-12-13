import { memo } from 'react'

/**
 * El paisaje del mapa: mar, islas nevadas con acantilados, lago congelado,
 * pinos, girasoles, castillo… todo dibujado con SVG (sin imágenes de IA).
 * Mide 1600 × 900, igual que las coordenadas de data/places.js.
 */

const C = {
  sea: '#8ccbeb',
  seaDeep: '#6fb4e0',
  foam: '#e9f6ff',
  snow: '#fdfcf9',
  snowLine: '#a9bfd6',
  snowShade: '#e6eef8',
  cliff: '#d7a77a',
  cliffDark: '#b07d55',
  cliffLine: '#7d5538',
  pine: '#4f9a78',
  pineDark: '#3f8166',
  trunk: '#8f6248',
  light: '#ffd97a',
  cherry: '#e0566f',
  pink: '#f4a6bd',
  raspberry: '#c8476e',
  lilac: '#c9b8ec',
  ice: '#cfe6fb',
  petal: '#f7c437',
  petalDark: '#e5a51d',
}

/** Curva cerrada y suave que pasa por los puntos (para las islas). */
function blob(points) {
  const n = points.length
  let d = `M${points[0][0]} ${points[0][1]}`
  for (let i = 0; i < n; i++) {
    const p0 = points[(i - 1 + n) % n]
    const p1 = points[i]
    const p2 = points[(i + 1) % n]
    const p3 = points[(i + 2) % n]
    d += ` C${p1[0] + (p2[0] - p0[0]) / 6} ${p1[1] + (p2[1] - p0[1]) / 6} ${p2[0] - (p3[0] - p1[0]) / 6} ${p2[1] - (p3[1] - p1[1]) / 6} ${p2[0]} ${p2[1]}`
  }
  return d + 'Z'
}

const ISLANDS = [
  // inicio (abajo a la izquierda)
  [[60, 450], [200, 405], [300, 455], [335, 600], [310, 770], [170, 812], [55, 760], [30, 600]],
  // cafetería y bosque (arriba a la izquierda)
  [[335, 175], [520, 140], [705, 170], [728, 330], [650, 425], [480, 445], [345, 395], [305, 270]],
  // lago y recuerdos (centro abajo)
  [[430, 525], [640, 502], [870, 530], [912, 690], [840, 812], [620, 838], [452, 800], [408, 660]],
  // el gran árbol (centro arriba)
  [[760, 118], [895, 84], [1025, 130], [1035, 300], [972, 400], [826, 412], [752, 330], [738, 200]],
  // girasoles y correo (derecha abajo)
  [[962, 505], [1150, 470], [1300, 520], [1314, 690], [1232, 815], [1030, 828], [945, 742], [930, 600]],
  // estación y castillo (extremo derecho)
  [[1335, 140], [1480, 108], [1572, 180], [1574, 420], [1548, 625], [1400, 660], [1338, 545], [1312, 330]],
]

function Island({ pts }) {
  const d = blob(pts)
  return (
    <g>
      <path d={d} transform="translate(0 40)" fill="none" stroke={C.foam} strokeWidth="18" opacity="0.7" />
      <path d={d} transform="translate(0 38)" fill={C.cliffDark} stroke={C.cliffLine} strokeWidth="4" />
      <path d={d} transform="translate(0 20)" fill={C.cliff} />
      <path d={d} fill={C.snow} stroke={C.snowLine} strokeWidth="3.5" />
    </g>
  )
}

function Pine({ x, y, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cy="4" rx="16" ry="5" fill={C.snowShade} />
      <rect x="-3.5" y="-8" width="7" height="12" rx="2" fill={C.trunk} />
      <path d="M0 -58 C14 -50 24 -30 22 -14 C20 -4 -20 -4 -22 -14 C-24 -30 -14 -50 0 -58Z" fill={C.pine} stroke={C.pineDark} strokeWidth="2.5" />
      <path d="M0 -58 C9 -53 15 -44 16 -36 C8 -40 -8 -40 -16 -36 C-15 -44 -9 -53 0 -58Z" fill="#fff" />
      <path d="M-18 -20 q6 4 12 0 q6 4 12 0 q6 4 12 0" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.85" />
    </g>
  )
}

function Sunflower({ x, y, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0 V-22" stroke="#5f9e5a" strokeWidth="3" />
      <path d="M0 -10 q-9 -4 -10 2 q7 3 10 -2" fill="#6fae63" />
      <circle cy="-28" r="10" fill={C.petal} stroke={C.petalDark} strokeWidth="5" strokeDasharray="4 2.3" />
      <circle cy="-28" r="5" fill="#7a4b2a" />
    </g>
  )
}

function Mushroom({ x, y, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-3" y="-8" width="6" height="9" rx="2" fill="#fff4e6" stroke="#c9b199" />
      <path d="M-10 -7 Q0 -22 10 -7Z" fill={C.cherry} stroke="#a33a50" strokeWidth="1.5" />
      <circle cx="-3" cy="-12" r="1.8" fill="#fff" />
      <circle cx="4" cy="-10" r="1.4" fill="#fff" />
    </g>
  )
}

function Gift({ x, y, c = C.cherry, r = '#fff', s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-9" y="-16" width="18" height="16" rx="2" fill={c} stroke="#7a4b55" strokeWidth="1.5" />
      <rect x="-2" y="-16" width="4" height="16" fill={r} />
      <path d="M0 -16 q-8 -8 -8 -2 q0 3 8 2 q8 1 8 -2 q0 -6 -8 2" fill={r} stroke="#7a4b55" strokeWidth="1" />
    </g>
  )
}

function Yarn({ x, y, r = 30, c = C.pink }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cy={r * 0.85} rx={r * 1.1} ry={r * 0.25} fill="#b7d3ee" opacity="0.6" />
      <circle r={r} fill={c} stroke={C.raspberry} strokeWidth="3" />
      <path d={`M${-r * 0.8} ${-r * 0.3} Q0 ${-r * 0.9} ${r * 0.8} ${-r * 0.2} M${-r * 0.9} ${r * 0.1} Q0 ${-r * 0.4} ${r * 0.9} ${r * 0.25} M${-r * 0.6} ${r * 0.6} Q0 ${r * 0.1} ${r * 0.7} ${r * 0.6}`} stroke={C.raspberry} strokeWidth="2.5" fill="none" />
      <path d={`M${-r * 0.3} ${-r} q-8 -10 -4 -16`} stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity="0.9" />
      <path d={`M${r * 0.9} ${r * 0.5} q30 10 50 -4 q14 -8 28 4`} stroke={c} strokeWidth="3" fill="none" />
    </g>
  )
}

function Snowman({ x, y }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cy="-12" r="13" fill="#fff" stroke={C.snowLine} strokeWidth="2" />
      <circle cy="-33" r="9" fill="#fff" stroke={C.snowLine} strokeWidth="2" />
      <path d="M-9 -26 h18 v4 h-18z" fill={C.cherry} />
      <path d="M-8 -42 l-1 -6 4 4 M8 -42 l1 -6 -4 4" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      <path d="M-8 -42 l-1 -6 4 4 M8 -42 l1 -6 -4 4" stroke={C.snowLine} strokeWidth="1.5" fill="none" />
      <circle cx="-3" cy="-35" r="1.4" fill="#4a3a4f" />
      <circle cx="3" cy="-35" r="1.4" fill="#4a3a4f" />
      <path d="M0 -32 l6 1.5 -6 1.5z" fill="#f29a4a" />
    </g>
  )
}

function Fish({ x, y, c = '#f4a0b4', flip = false }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`} opacity="0.85">
      <ellipse rx="9" ry="5" fill={c} />
      <path d="M8 0 l7 -5 v10z" fill={c} />
      <circle cx="-4" cy="-1" r="1.2" fill="#4a3a4f" />
    </g>
  )
}

function Rock({ x, y, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cy="6" rx="26" ry="7" fill={C.foam} opacity="0.8" />
      <path d="M-20 6 Q-22 -10 -6 -14 Q10 -18 20 -4 Q24 6 18 8Z" fill="#c9d0db" stroke="#8d97a8" strokeWidth="2" />
      <path d="M-14 -8 Q-4 -16 10 -12 Q4 -8 -14 -8Z" fill="#fff" />
    </g>
  )
}

function Lamp({ x, y, delay = 0 }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="15" cy="-30" fill={C.light} opacity="0.3" className="twinkle-soft" style={{ animationDelay: `${delay}s` }} />
      <rect x="-1.5" y="-28" width="3" height="30" rx="1.5" fill="#6d5a7d" />
      <rect x="-5" y="-38" width="10" height="11" rx="3" fill={C.light} stroke="#6d5a7d" strokeWidth="2" />
    </g>
  )
}

function Castle({ x, y }) {
  const tower = (tx, h) => (
    <g transform={`translate(${tx} 0)`}>
      <rect x="-20" y={-h} width="40" height={h} fill="#f6ead9" stroke="#9c7b62" strokeWidth="2.5" />
      {/* orejitas de gato en la torre */}
      <path d={`M-20 ${-h} l6 -18 l8 18 M20 ${-h} l-6 -18 l-8 18`} fill="#f6ead9" stroke="#9c7b62" strokeWidth="2.5" strokeLinejoin="round" />
      <path d={`M-16 ${-h - 2} l2 -9 l4 9 M16 ${-h - 2} l-2 -9 l-4 9`} fill={C.pink} />
      <path d={`M-20 ${-h} h40`} stroke="#fff" strokeWidth="6" strokeLinecap="round" />
      <rect x="-6" y={-h + 16} width="12" height="14" rx="6" fill={C.light} className="twinkle-soft" />
    </g>
  )
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cy="4" rx="96" ry="14" fill={C.snowShade} />
      {tower(-58, 96)}
      {tower(58, 96)}
      <rect x="-42" y="-74" width="84" height="74" fill="#f1e2ce" stroke="#9c7b62" strokeWidth="2.5" />
      <path d="M-42 -74 h84" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
      {tower(0, 126)}
      <path d="M0 -126 V-160" stroke="#9c7b62" strokeWidth="2.5" />
      <path d="M0 -160 l24 7 l-24 7z" fill={C.raspberry} />
      <path d="M-16 0 v-24 a16 16 0 0 1 32 0 v24z" fill="#a0715b" stroke="#7d5538" strokeWidth="2" />
      <circle cx="0" cy="-44" r="9" fill={C.raspberry} />
      <path d="M0 -40 l-4 -4 a2.6 2.6 0 0 1 4 -3 a2.6 2.6 0 0 1 4 3z" fill="#fff" />
      <path d="M-42 -40 q21 10 42 0 q21 10 42 0" stroke={C.light} strokeWidth="2" fill="none" />
      {[-34, -20, -6, 8, 22, 36].map((lx, i) => (
        <circle key={i} cx={lx} cy={-36 + (i % 2) * 4} r="3" fill={i % 2 ? C.pink : C.light} className="twinkle" style={{ animationDelay: `${i * 0.3}s` }} />
      ))}
    </g>
  )
}

function Station({ x, y }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {/* vías */}
      <path d="M-84 0 H96 M-84 12 H96" stroke="#a48b7b" strokeWidth="3" />
      {Array.from({ length: 10 }, (_, i) => (
        <rect key={i} x={-80 + i * 18} y="-4" width="5" height="20" rx="1.5" fill="#c9ad98" />
      ))}
      {/* trencito */}
      <g transform="translate(40 -6)">
        <rect x="-26" y="-26" width="44" height="24" rx="5" fill={C.raspberry} stroke="#8e3050" strokeWidth="2" />
        <rect x="10" y="-40" width="18" height="38" rx="4" fill={C.cherry} stroke="#8e3050" strokeWidth="2" />
        <rect x="-20" y="-20" width="10" height="9" rx="2" fill={C.light} />
        <rect x="-4" y="-20" width="10" height="9" rx="2" fill={C.light} />
        <path d="M-26 -26 q22 -8 44 0" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
        <circle cx="-16" cy="0" r="6" fill="#5b4a5e" />
        <circle cx="4" cy="0" r="6" fill="#5b4a5e" />
        <circle cx="20" cy="0" r="6" fill="#5b4a5e" />
        <circle cx="34" cy="-48" r="6" fill="#fff" opacity="0.8" />
        <circle cx="44" cy="-58" r="8" fill="#fff" opacity="0.6" />
      </g>
    </g>
  )
}

function Dock({ x, y }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-4" y="0" width="8" height="34" fill="#8f6248" />
      <rect x="66" y="0" width="8" height="34" fill="#8f6248" />
      <rect x="-14" y="-8" width="100" height="22" rx="3" fill="#c08a62" stroke="#7d5538" strokeWidth="2" />
      {[8, 28, 48, 68].map((px) => (
        <path key={px} d={`M${px} -8 v22`} stroke="#7d5538" strokeWidth="1.5" />
      ))}
      <path d="M-14 -8 h100" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.9" />
    </g>
  )
}

const WAVES = [
  [380, 60], [640, 70], [1120, 60], [1260, 120], [1080, 420], [720, 470], [380, 490],
  [200, 860], [380, 850], [900, 865], [1340, 820], [1470, 760], [1580, 860], [40, 300],
  [180, 130], [1210, 330], [1250, 420], [880, 470],
]

function MapBackdrop() {
  return (
    <svg className="map__backdrop" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={C.seaDeep} />
          <stop offset="1" stopColor={C.sea} />
        </linearGradient>
        <radialGradient id="lakeIce" cx="0.4" cy="0.35">
          <stop offset="0" stopColor="#eef7ff" />
          <stop offset="1" stopColor="#b9d8f3" />
        </radialGradient>
        <radialGradient id="glow">
          <stop offset="0" stopColor={C.light} stopOpacity="0.5" />
          <stop offset="1" stopColor={C.light} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Mar */}
      <rect width="1600" height="900" fill="url(#sea)" />
      {WAVES.map(([x, y], i) => (
        <path key={i} d={`M${x} ${y} q8 -7 16 0 q8 -7 16 0`} stroke="#fff" strokeWidth="2.5" fill="none" opacity="0.55" strokeLinecap="round" />
      ))}
      <Fish x={300} y={110} />
      <Fish x={330} y={128} c="#f7c28c" flip />
      <Fish x={1110} y={440} c="#f7c28c" />
      <Fish x={720} y={880} />
      <Fish x={1500} y={700} flip />
      <Rock x={110} y={170} s={0.9} />
      <Rock x={690} y={475} s={0.7} />
      <Rock x={1250} y={140} />
      <Rock x={1590} y={760} s={0.8} />
      <Rock x={930} y={880} s={0.7} />
      {/* placas de hielo */}
      <ellipse cx="1180" cy="60" rx="34" ry="10" fill="#fff" opacity="0.85" />
      <ellipse cx="40" cy="880" rx="28" ry="8" fill="#fff" opacity="0.85" />

      {/* Islas */}
      {ISLANDS.map((pts, i) => (
        <Island key={i} pts={pts} />
      ))}

      {/* Lago congelado con ovillo */}
      <ellipse cx="700" cy="682" rx="118" ry="58" fill="url(#lakeIce)" stroke="#8fb7dd" strokeWidth="3" />
      <path d="M640 670 q20 -10 40 0 M712 700 q18 -8 36 0 M650 705 q12 -6 24 0" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" />
      <Yarn x={712} y={668} r={26} />

      {/* Isla de inicio */}
      <Dock x={92} y={828} />
      <Pine x={70} y={560} s={0.9} />
      <Pine x={290} y={610} s={0.85} />
      <Pine x={262} y={790} s={0.7} />
      <Mushroom x={110} y={770} />
      <Mushroom x={126} y={780} s={0.7} />
      <Gift x={300} y={690} />
      <Lamp x={160} y={630} delay={0.4} />

      {/* Isla de la cafetería y el bosque (muchos pinos) */}
      <Pine x={520} y={210} />
      <Pine x={560} y={190} s={0.8} />
      <Pine x={690} y={215} s={0.95} />
      <Pine x={700} y={315} s={0.85} />
      <Pine x={668} y={392} s={0.75} />
      <Pine x={380} y={245} s={0.75} />
      <Pine x={470} y={410} s={0.8} />
      <Pine x={520} y={320} s={0.65} />
      <Lamp x={360} y={330} delay={1.2} />

      {/* Isla del lago */}
      <Snowman x={455} y={585} />
      <Pine x={880} y={680} s={0.85} />
      <Pine x={838} y={790} s={0.7} />
      <Pine x={560} y={800} s={0.75} />
      <Mushroom x={620} y={790} />
      <Gift x={820} y={610} c={C.lilac} r={C.raspberry} />
      <Lamp x={612} y={560} delay={0.8} />

      {/* Isla del árbol */}
      <circle cx="885" cy="250" r="140" fill="url(#glow)" className="twinkle-soft" />
      <Pine x={790} y={170} s={0.8} />
      <Pine x={995} y={175} s={0.75} />
      <Pine x={1000} y={340} s={0.7} />
      <Gift x={800} y={390} c={C.pink} r={C.raspberry} />
      <Gift x={960} y={404} c={C.cherry} s={0.8} />

      {/* Isla de los girasoles */}
      {[
        [1090, 600], [1112, 622], [1135, 598], [1160, 640], [1185, 690], [1210, 660], [1238, 690],
        [1100, 690], [1070, 715], [1210, 790], [1180, 770], [1040, 790], [1265, 640], [1290, 660],
        [1020, 560], [1060, 540], [985, 640], [970, 690],
      ].map(([x, y], i) => (
        <Sunflower key={i} x={x} y={y} s={0.9 + (i % 3) * 0.12} />
      ))}
      <Pine x={1270} y={540} s={0.7} />
      <Lamp x={1125} y={565} delay={1.5} />

      {/* Isla de la estación y el castillo */}
      <Station x={1446} y={598} />
      <Castle x={1462} y={238} />
      <Pine x={1360} y={300} s={0.8} />
      <Pine x={1550} y={330} s={0.75} />
      <Pine x={1370} y={420} s={0.65} />
      <Pine x={1545} y={460} s={0.7} />
      <Snowman x={1540} y={400} />
    </svg>
  )
}

export default memo(MapBackdrop)
