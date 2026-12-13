import { useEffect, useRef, useState } from 'react'
import PlaceScene from '../../components/PlaceScene.jsx'
import Snowfall from '../../components/Snowfall.jsx'
import { placeById } from '../../data/places.js'
import { stop10, LETTER_PAGE } from '../../data/story.js'
import { messages } from '../../data/messages.js'
import { navigate } from '../../hooks/useHashRoute.js'
import { useProgress } from '../../hooks/useProgress.jsx'
import { useReducedMotion } from '../../hooks/useReducedMotion.js'

function Pine({ x, y, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-4" y="-10" width="8" height="14" rx="2" fill="#8f6248" />
      <path d="M0 -70 L26 -30 L-26 -30Z M0 -50 L34 -4 L-34 -4Z" fill="#4f9a78" stroke="#3f8166" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M0 -70 L9 -56 Q0 -52 -9 -56Z" fill="#fff" />
      <path d="M-22 -30 Q0 -24 22 -30 M-30 -5 Q0 2 30 -5" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" />
      {[[-12, -40], [10, -20], [-6, -14], [14, -42]].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="3" fill={i % 2 ? '#ffd97a' : '#e0566f'} className="twinkle" style={{ animationDelay: `${i * 0.4}s` }} />
      ))}
    </g>
  )
}

const STARS = [[60, 40], [140, 80], [230, 30], [330, 70], [470, 40], [560, 90], [650, 30], [740, 70], [100, 150], [700, 150], [420, 20], [280, 130]]

/** El castillo dibujado (SVG). La puerta es el botón para entrar. */
function CastleScene({ open, canEnter, onDoor }) {
  const tower = (x, h) => (
    <g transform={`translate(${x} 480)`}>
      <rect x="-48" y={-h} width="96" height={h} fill="#f6ead9" stroke="#9c7b62" strokeWidth="4" />
      <path d={`M-48 ${-h} l14 -40 l20 40 M48 ${-h} l-14 -40 l-20 40`} fill="#f6ead9" stroke="#9c7b62" strokeWidth="4" strokeLinejoin="round" />
      <path d={`M-40 ${-h - 4} l6 -24 l10 24 M40 ${-h - 4} l-6 -24 l-10 24`} fill="#f4a6bd" />
      <path d={`M-50 ${-h} h100`} stroke="#fff" strokeWidth="12" strokeLinecap="round" />
      <rect x="-16" y={-h + 40} width="32" height="40" rx="16" fill="#ffd97a" className="twinkle-soft" />
      <rect x="-16" y={-h + 110} width="32" height="40" rx="16" fill="#ffd97a" className="twinkle-soft" style={{ animationDelay: '1s' }} />
    </g>
  )
  return (
    <svg className="castle__svg" viewBox="0 0 800 500" preserveAspectRatio="xMidYMax slice" aria-hidden={!canEnter}>
      <defs>
        <radialGradient id="castleGlow">
          <stop offset="0" stopColor="#ffd97a" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ffd97a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="night" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#234a7d" />
          <stop offset="0.7" stopColor="#4f8fd0" />
          <stop offset="1" stopColor="#a9d2f2" />
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="url(#night)" />
      {STARS.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 3 ? 1.6 : 2.4} fill="#fff" className="twinkle" style={{ animationDelay: `${(i * 0.37) % 2}s` }} />
      ))}
      <circle cx="680" cy="80" r="26" fill="#fff6dd" />
      <circle cx="400" cy="320" r="260" fill="url(#castleGlow)" className="twinkle-soft" />

      {/* Castillo */}
      {tower(250, 260)}
      {tower(550, 260)}
      <rect x="290" y="250" width="220" height="230" fill="#f1e2ce" stroke="#9c7b62" strokeWidth="4" />
      <path d="M290 250 h220" stroke="#fff" strokeWidth="14" strokeLinecap="round" />
      {tower(400, 330)}
      <path d="M400 150 V100" stroke="#9c7b62" strokeWidth="4" />
      <path d="M400 100 l40 12 l-40 12z" fill="#c8476e" />
      {/* guirnalda con luces */}
      <path d="M290 280 q55 24 110 0 q55 24 110 0" stroke="#4f9a78" strokeWidth="6" fill="none" />
      {Array.from({ length: 11 }, (_, i) => (
        <circle key={i} cx={296 + i * 21} cy={284 + Math.sin((i / 10) * Math.PI * 2) * 8 + 4} r="5" fill={['#ffd97a', '#e0566f', '#a9d2f2'][i % 3]} className="twinkle" style={{ animationDelay: `${i * 0.2}s` }} />
      ))}

      {/* Puerta grande (se toca para entrar) */}
      <g
        className={`castle__door ${open ? 'is-open' : ''} ${canEnter ? 'is-ready' : 'is-locked'}`}
        onClick={canEnter ? onDoor : undefined}
        role={canEnter ? 'button' : undefined}
        tabIndex={canEnter ? 0 : -1}
        aria-label="Entrar al castillo"
        onKeyDown={(e) => canEnter && (e.key === 'Enter' || e.key === ' ') && onDoor()}
      >
        <path d="M338 480 V378 a62 62 0 0 1 124 0 V480z" fill="#ffe8a8" />
        <path d="M338 480 V378 a62 62 0 0 1 124 0 V480z" fill="#fff6dd" className="castle__light" />
        <g className="castle__leaf castle__leaf--l">
          <path d="M338 480 V378 a62 62 0 0 1 62 -62 V480z" fill="#a0715b" stroke="#6e4a31" strokeWidth="4" />
          <circle cx="388" cy="420" r="5" fill="#ffd97a" />
        </g>
        <g className="castle__leaf castle__leaf--r">
          <path d="M462 480 V378 a62 62 0 0 0 -62 -62 V480z" fill="#a0715b" stroke="#6e4a31" strokeWidth="4" />
          <circle cx="412" cy="420" r="5" fill="#ffd97a" />
        </g>
        <circle cx="400" cy="345" r="18" fill="none" stroke="#4f9a78" strokeWidth="7" />
        <circle cx="400" cy="327" r="4" fill="#e0566f" />
      </g>

      {/* Nieve y pinos */}
      <path d="M0 470 Q200 440 400 470 Q600 500 800 462 L800 500 L0 500Z" fill="#fdfcf9" />
      <Pine x={90} y={482} s={1.3} />
      <Pine x={170} y={490} s={0.9} />
      <Pine x={640} y={488} s={1.1} />
      <Pine x={720} y={480} s={1.35} />
    </svg>
  )
}

/** Parada final · El Castillo: reunir las 9 páginas y leer la carta. */
export default function StarLookout() {
  const place = placeById.secreto
  const { isFound } = useProgress()
  const reduced = useReducedMotion()
  const [phase, setPhase] = useState('arrive') // arrive | opening | gather | letter | farewell | end
  const [layout, setLayout] = useState(null)
  const [readKey, setReadKey] = useState(0)
  const stageRef = useRef(null)
  const topRef = useRef(null)

  const missing = stop10.pages.filter((p) => p.id && !isFound(p.id))
  const canEnter = missing.length === 0

  const fragments = stop10.letter.fragments.filter((f) => f && f.trim())
  const paragraphs = fragments.length ? fragments : messages.finalLetter

  const go = (next) => {
    setPhase(next)
    setTimeout(() => topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50)
  }

  const enter = () => {
    if (phase !== 'arrive') return
    if (reduced) return go('letter')
    setPhase('opening')
    setTimeout(() => go('gather'), 1400)
  }

  // Calcula a dónde vuela cada página (flotar y luego armar la carta 3 × 3).
  useEffect(() => {
    if (phase !== 'gather') return
    const r = stageRef.current.getBoundingClientRect()
    const w = Math.min(r.width * 0.26, 150)
    const h = w * 0.75
    const gx = (r.width - (w * 3 + 8)) / 2
    const gy = (r.height - (h * 3 + 8)) / 2
    setLayout(
      stop10.pages.map((_, i) => ({
        w,
        h,
        sx: r.width / 2 - w / 2,
        sy: r.height - h * 0.6,
        fx: 10 + Math.random() * (r.width - w - 20),
        fy: 20 + Math.random() * (r.height * 0.55),
        tx: gx + (i % 3) * (w + 4),
        ty: gy + Math.floor(i / 3) * (h + 4),
        rot: (Math.random() - 0.5) * 50,
        delay: i * 0.18,
      })),
    )
    const t = setTimeout(() => go('letter'), 7600)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase])

  const reread = () => {
    setReadKey((k) => k + 1)
    go('letter')
  }

  return (
    <PlaceScene place={place} hideHero wide>
      <div ref={topRef} />

      {(phase === 'arrive' || phase === 'opening') && (
        <section className={`castle ${phase === 'opening' ? 'is-opening' : ''}`}>
          <CastleScene open={phase === 'opening'} canEnter={canEnter} onDoor={enter} />
          <Snowfall count={30} className="castle__snow" />
          <img className="castle__mandarina" src={stop10.mandarina} alt="Mandarina" />
          <div className="castle__talk">
            <p className="post__bubble">{stop10.arrive}</p>
            {canEnter ? (
              <button type="button" className="btn-primary castle__enter" onClick={enter}>
                {stop10.doorHint}
              </button>
            ) : (
              <div className="castle__missing">
                <p>{stop10.missing}</p>
                <ul>
                  {missing.map((m) => (
                    <li key={m.id}>{m.from}</li>
                  ))}
                </ul>
                <button type="button" className="btn-back" onClick={() => navigate('/pueblo')}>
                  Volver al mapa
                </button>
              </div>
            )}
          </div>
          {phase === 'opening' && <div className="castle__flash" aria-hidden="true" />}
        </section>
      )}

      {phase === 'gather' && (
        <section className="gather" ref={stageRef} aria-label={stop10.gathering}>
          <p className="gather__text">{stop10.gathering}</p>
          <div className="gather__album" aria-hidden="true">
            <span />
          </div>
          {layout &&
            layout.map((l, i) => (
              <img
                key={i}
                className="gather__page"
                src={LETTER_PAGE}
                alt=""
                style={{
                  width: l.w,
                  height: l.h,
                  '--sx': `${l.sx}px`,
                  '--sy': `${l.sy}px`,
                  '--fx': `${l.fx}px`,
                  '--fy': `${l.fy}px`,
                  '--tx': `${l.tx}px`,
                  '--ty': `${l.ty}px`,
                  '--rot': `${l.rot}deg`,
                  animationDelay: `${l.delay}s`,
                }}
              />
            ))}
          <div className="gather__sparkles" aria-hidden="true">
            {Array.from({ length: 16 }, (_, k) => (
              <span key={k} style={{ left: `${(k * 6.3 + 4) % 96}%`, top: `${(k * 13.7) % 90}%`, animationDelay: `${(k % 8) * 0.4}s` }}>
                ✦
              </span>
            ))}
          </div>
          <div className="gather__merge" aria-hidden="true" />
          <button type="button" className="gather__skip" onClick={() => go('letter')}>
            Saltar
          </button>
        </section>
      )}

      {phase === 'letter' && (
        <section className="final-letter-wrap" key={readKey}>
          <article className="final-letter">
            <img className="final-letter__cats" src={stop10.couple} alt="" />
            <span className="final-letter__holly final-letter__holly--l" aria-hidden="true" />
            <span className="final-letter__holly final-letter__holly--r" aria-hidden="true" />
            {paragraphs.map((p, i) => (
              <p key={i} className="final-letter__p" style={{ animationDelay: `${0.3 + i * 0.45}s` }}>
                {p}
              </p>
            ))}
            {stop10.letter.signature && (
              <p className="final-letter__sign" style={{ animationDelay: `${0.3 + paragraphs.length * 0.45}s` }}>
                {stop10.letter.signature}
              </p>
            )}
            <span className="final-letter__seal" style={{ animationDelay: `${0.6 + paragraphs.length * 0.45}s` }}>
              ♡
            </span>
          </article>
          <div className="final-actions">
            <button type="button" className="btn-back" onClick={reread}>
              Leer otra vez
            </button>
            <button type="button" className="btn-primary" onClick={() => go('farewell')}>
              Continuar ♡
            </button>
          </div>
        </section>
      )}

      {phase === 'farewell' && (
        <section className="farewell">
          <div className="farewell__party" aria-hidden="true">
            {stop10.partyCats.map((src, i) => (
              <img key={src} src={src} alt="" style={{ animationDelay: `${i * 0.15}s` }} />
            ))}
          </div>
          <img className="farewell__mandarina" src={stop10.mandarinaWave} alt="Mandarina se despide" />
          <p className="post__bubble farewell__bubble">{stop10.farewell}</p>
          <button type="button" className="btn-primary" onClick={() => go('end')}>
            Continuar ♡
          </button>
        </section>
      )}

      {phase === 'end' && (
        <section className="the-end">
          <Snowfall count={30} className="castle__snow" />
          <img className="the-end__cats" src={stop10.couple} alt="" />
          <h2 className="the-end__title">{stop10.endTitle}</h2>
          <p className="the-end__text">{stop10.endText}</p>
          <div className="final-actions">
            <button type="button" className="btn-back" onClick={() => navigate('/pueblo')}>
              {stop10.again}
            </button>
            <button type="button" className="btn-primary" onClick={reread}>
              {stop10.reread}
            </button>
          </div>
        </section>
      )}
    </PlaceScene>
  )
}
