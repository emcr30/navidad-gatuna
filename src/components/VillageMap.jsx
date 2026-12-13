import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import MapBackdrop from './MapBackdrop.jsx'
import { LockIcon, PawIcon } from './icons.jsx'
import { peekWalkRequest, takeWalkRequest } from '../hooks/walkRequest.js'
import { places, placeById, route, bridges, mapDecor, WORLD } from '../data/places.js'
import { cats } from '../data/assets.js'
import { useProgress } from '../hooks/useProgress.jsx'
import { useReducedMotion } from '../hooks/useReducedMotion.js'

const { width: W, height: H } = WORLD
const SPEED = 320 // unidades del mapa por segundo
const MAX_WALK = 3.2 // segundos como máximo por caminata

/** Curva suave (Catmull-Rom) que pasa exactamente por cada punto. */
function smoothPath(points) {
  let d = `M${points[0].x} ${points[0].y}`
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] || points[i]
    const p1 = points[i]
    const p2 = points[i + 1]
    const p3 = points[i + 2] || p2
    d += ` C${p1.x + (p2.x - p0.x) / 6} ${p1.y + (p2.y - p0.y) / 6} ${p2.x - (p3.x - p1.x) / 6} ${p2.y - (p3.y - p1.y) / 6} ${p2.x} ${p2.y}`
  }
  return d
}

function branchPath(from, to) {
  const mx = (from.x + to.x) / 2 + 50
  const my = (from.y + to.y) / 2
  return `M${from.x} ${from.y} Q${mx} ${my} ${to.x} ${to.y}`
}

/**
 * Distancia a lo largo del camino donde queda cada parada.
 * Se calcula UNA sola vez (se guarda en `cache`): primero a saltos grandes
 * y luego se afina cerca del mejor punto. Antes era lo que más trababa el mapa.
 */
const cache = {}
function lengthsAt(pathEl, nodes, key) {
  if (cache[key]) return cache[key]
  const total = pathEl.getTotalLength()
  const dist = (l, n) => {
    const p = pathEl.getPointAtLength(l)
    return (p.x - n.x) ** 2 + (p.y - n.y) ** 2
  }
  const out = {}
  nodes.forEach((n) => {
    let best = 0
    let bestD = Infinity
    for (let l = 0; l <= total; l += 24) {
      const d = dist(l, n)
      if (d < bestD) {
        bestD = d
        best = l
      }
    }
    const from = Math.max(0, best - 24)
    const to = Math.min(total, best + 24)
    for (let l = from; l <= to; l += 1) {
      const d = dist(l, n)
      if (d < bestD) {
        bestD = d
        best = l
      }
    }
    out[n.id] = best
  })
  cache[key] = out
  return out
}

/** Puente de madera con tablitas y cuerdas. */
function Bridge({ a, b }) {
  const dx = b.x - a.x
  const dy = b.y - a.y
  const len = Math.hypot(dx, dy)
  const angle = (Math.atan2(dy, dx) * 180) / Math.PI
  const planks = Math.floor(len / 9)
  return (
    <g transform={`translate(${a.x} ${a.y}) rotate(${angle})`}>
      <rect x="-6" y="-17" width={len + 12} height="34" rx="4" fill="#a8774f" stroke="#6e4a31" strokeWidth="2.5" />
      {Array.from({ length: planks }, (_, i) => (
        <rect key={i} x={i * 9 - 2} y="-15" width="6" height="30" rx="1.5" fill={i % 2 ? '#d8a878' : '#cf9d6c'} />
      ))}
      <path d={`M-6 -19 Q${len / 2} -11 ${len + 6} -19 M-6 19 Q${len / 2} 27 ${len + 6} 19`} stroke="#6e4a31" strokeWidth="2.5" fill="none" />
      {[-6, len + 6].map((px) => (
        <g key={px}>
          <rect x={px - 3} y="-24" width="6" height="10" rx="2" fill="#6e4a31" />
          <rect x={px - 3} y="14" width="6" height="10" rx="2" fill="#6e4a31" />
        </g>
      ))}
    </g>
  )
}


export default function VillageMap({ onArrive, onFirstMove, onWalkStart, secretUnlocked, active = true }) {
  const { position, setPosition, isFound, isUnlocked, nextStop, blockerOf, say } = useProgress()
  const reduced = useReducedMotion()
  const scrollerRef = useRef(null)
  const mainRef = useRef(null)
  const branchRef = useRef(null)
  const lengths = useRef({ main: {}, branch: 0 })
  const walking = useRef(false)
  const drag = useRef(null)
  const avatarEl = useRef(null)
  const avatarImg = useRef(null)

  const start = placeById[position] || places[0]
  const [avatar, setAvatar] = useState({ x: start.x, y: start.y, flip: false, moving: false })

  const secret = places.find((p) => p.branchFrom)
  const visible = places.filter((p) => !p.branchFrom || secretUnlocked)

  const routePoints = useMemo(() => route.map((r) => (typeof r === 'string' ? placeById[r] : r)), [])
  const mainStops = useMemo(() => route.filter((r) => typeof r === 'string').map((id) => placeById[id]), [])
  const mainD = useMemo(() => smoothPath(routePoints), [routePoints])
  const branchD = useMemo(
    () => (secret ? branchPath(placeById[secret.branchFrom], secret) : ''),
    [secret],
  )

  useLayoutEffect(() => {
    if (mainRef.current) lengths.current.main = lengthsAt(mainRef.current, mainStops, 'main')
    if (branchRef.current) lengths.current.branch = branchRef.current.getTotalLength()
  }, [mainStops])

  /** Mueve la "cámara" (el scroll horizontal) para que se vea a Mandarina. */
  const follow = useCallback((x, smooth = false) => {
    const el = scrollerRef.current
    if (!el) return
    const px = (x / W) * el.scrollWidth
    const left = Math.max(0, Math.min(px - el.clientWidth / 2, el.scrollWidth - el.clientWidth))
    el.scrollTo({ left, behavior: smooth ? 'smooth' : 'instant' })
  }, [])

  // Cuando el mapa vuelve a mostrarse, centrar la vista en Mandarina.
  useLayoutEffect(() => {
    if (active) follow(avatar.x)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active])

  // Si la posición cambia desde el menú (sin caminar), Mandarina aparece ahí.
  useEffect(() => {
    if (walking.current) return
    const p = placeById[position]
    if (p && (p.x !== avatar.x || p.y !== avatar.y)) setAvatar({ x: p.x, y: p.y, flip: false, moving: false })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [position])

  /** Tramos de camino para ir de una parada a otra. */
  const segmentsTo = useCallback((fromId, toId) => {
    const L = lengths.current
    const seg = []
    const onBranch = (id) => !!placeById[id]?.branchFrom
    let from = fromId
    if (onBranch(from)) {
      seg.push({ el: branchRef.current, a: L.branch, b: 0 })
      from = placeById[from].branchFrom
    }
    const mainTarget = onBranch(toId) ? placeById[toId].branchFrom : toId
    if (from !== mainTarget) seg.push({ el: mainRef.current, a: L.main[from], b: L.main[mainTarget] })
    if (onBranch(toId)) seg.push({ el: branchRef.current, a: 0, b: L.branch })
    return seg.filter((s) => s.el && s.a !== undefined && s.b !== undefined)
  }, [])

  const walkTo = useCallback(
    (id) => {
      if (walking.current) return
      onFirstMove?.()
      const target = placeById[id]
      if (id === position || reduced) {
        setAvatar({ x: target.x, y: target.y, flip: false, moving: false })
        setPosition(id)
        onArrive(id)
        return
      }
      onWalkStart?.(id) // empieza a cargar la parada mientras camina
      const segs = segmentsTo(position, id)
      const dist = segs.reduce((s, g) => s + Math.abs(g.b - g.a), 0)
      const duration = Math.min(MAX_WALK, Math.max(0.6, dist / SPEED)) * 1000
      walking.current = true
      const t0 = performance.now()
      let lastX = avatar.x
      let flip = avatar.flip

      const frame = (now) => {
        const t = Math.min(1, (now - t0) / duration)
        const eased = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2
        let travelled = eased * dist
        let point = { x: target.x, y: target.y }
        for (const g of segs) {
          const len = Math.abs(g.b - g.a)
          if (travelled <= len) {
            point = g.el.getPointAtLength(g.a + Math.sign(g.b - g.a) * travelled)
            break
          }
          travelled -= len
        }
        if (Math.abs(point.x - lastX) > 0.4) flip = point.x < lastX
        lastX = point.x
        // Solo se mueve Mandarina (sin redibujar todo el mapa en cada cuadro).
        const el = avatarEl.current
        if (el) {
          el.style.left = `${(point.x / W) * 100}%`
          el.style.top = `${(point.y / H) * 100}%`
          el.classList.add('is-moving')
        }
        if (avatarImg.current) avatarImg.current.style.transform = flip ? 'scaleX(-1)' : 'none'
        follow(point.x)
        if (t < 1) {
          requestAnimationFrame(frame)
        } else {
          walking.current = false
          el?.classList.remove('is-moving')
          setAvatar({ x: point.x, y: point.y, flip, moving: false })
          setPosition(id)
          setTimeout(() => onArrive(id), 280)
        }
      }
      requestAnimationFrame(frame)
    },
    [position, reduced, segmentsTo, setPosition, onArrive, onFirstMove, onWalkStart, avatar.x, avatar.flip, follow],
  )

  /** Toca una huellita: si la parada todavía está cerrada, solo avisa. */
  const tryWalk = (id) => {
    if (!isUnlocked(id)) {
      const b = blockerOf(id)
      say(b ? `Primero termina «${b.short}» ♡` : 'Todavía no se puede ♡')
      return
    }
    walkTo(id)
  }

  // "Seguir a la siguiente parada": al volver al mapa, Mandarina camina sola.
  const walkRef = useRef(walkTo)
  walkRef.current = walkTo
  // La orden se "usa" recién cuando Mandarina empieza a caminar (antes se perdía a veces).
  useEffect(() => {
    if (!active || !peekWalkRequest()) return
    let t
    const tryStart = (tries) => {
      t = setTimeout(() => {
        const ready = Object.keys(lengths.current.main).length > 0
        if ((walking.current || !ready) && tries < 10) return tryStart(tries + 1)
        const id = takeWalkRequest()
        if (id) walkRef.current(id)
      }, tries === 0 ? 450 : 150)
    }
    tryStart(0)
    return () => clearTimeout(t)
  }, [active])

  // Arrastrar el mapa con el mouse (en celular se desliza con el dedo de forma nativa).
  const onPointerDown = (e) => {
    if (e.pointerType !== 'mouse') return
    drag.current = { x: e.clientX, left: scrollerRef.current.scrollLeft, moved: false }
  }
  const onPointerMove = (e) => {
    if (!drag.current) return
    const dx = e.clientX - drag.current.x
    if (Math.abs(dx) > 4) drag.current.moved = true
    scrollerRef.current.scrollLeft = drag.current.left - dx
  }
  const endDrag = () => {
    setTimeout(() => (drag.current = null), 0)
  }
  const guardClick = (fn) => () => {
    if (drag.current?.moved) return
    fn()
  }

  const pct = (x, y) => ({ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` })

  return (
    <div
      className="map-scroller"
      ref={scrollerRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerLeave={endDrag}
    >
      <div className="map" role="region" aria-label="Mapa del pueblo">
        <MapBackdrop />

        <svg className="map__paths" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
          <path d={mainD} className="road road--edge" />
          <path d={mainD} className="road road--top" />
          <path d={mainD} className="road road--dots" ref={mainRef} />
          {secret && (
            <g className={secretUnlocked ? 'secret-road is-open' : 'secret-road is-hidden'}>
              <path d={branchD} className="road road--edge" />
              <path d={branchD} className="road road--top" />
              <path d={branchD} className="road road--secret" ref={branchRef} />
            </g>
          )}
          {bridges.map(([a, b], i) => (
            <Bridge key={i} a={a} b={b} />
          ))}
        </svg>

        {mapDecor.map((d, i) => (
          <img
            key={i}
            className="decor"
            src={d.img}
            alt=""
            style={{ ...pct(d.x, d.y), width: d.size, animationDelay: `${(i * 0.7) % 4}s` }}
            draggable="false"
          />
        ))}

        {visible.map((p) => {
          const visited = isFound(`lugar:${p.id}`)
          const here = p.id === position
          const locked = !isUnlocked(p.id)
          const isNext = p.id === nextStop
          return (
            <button
              key={p.id}
              type="button"
              className={`node ${visited ? 'is-visited' : ''} ${here ? 'is-here' : ''} ${p.branchFrom ? 'node--secret' : ''} ${locked ? 'is-locked' : ''} ${isNext ? 'is-next' : ''}`}
              style={pct(p.x, p.y)}
              onClick={guardClick(() => tryWalk(p.id))}
              aria-label={`${p.name}${locked ? ' (cerrado)' : visited ? ' (visitado)' : ''}`}
            >
              {p.art && (
                <img className="node__art" src={p.art} alt="" style={{ width: p.artSize || 72 }} draggable="false" />
              )}
              {isNext && (
                <span className="node__start">{p.id === 'inicio' ? '¡Empieza aquí!' : '¡Sigue aquí!'}</span>
              )}
              <span className="node__dot">{locked ? <LockIcon /> : <PawIcon />}</span>
              <span className="node__label">
                {visited || !p.branchFrom ? p.short : '???'}
              </span>
            </button>
          )
        })}

        <div ref={avatarEl} className="avatar" style={pct(avatar.x, avatar.y)} aria-hidden="true">
          <img ref={avatarImg} src={cats.naranjaSueter} alt="" style={{ transform: avatar.flip ? 'scaleX(-1)' : 'none' }} />
        </div>
      </div>
    </div>
  )
}
