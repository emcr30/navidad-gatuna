/**
 * Música de fondo: una sola canción en bucle, bajito.
 * - No se descarga al abrir la página (no retrasa nada): empieza con el primer toque,
 *   porque los navegadores no dejan sonar audio antes de que la persona toque algo.
 * - Se pausa sola si ella cambia de pestaña o abre YouTube, y sigue al volver.
 * - Si la apaga con el botón, se recuerda para la próxima visita.
 */
const SRC = '/audio/navidad-song.mp3'
const VOLUME = 0.22
const KEY = 'christmas-cat-village:musica'

let audio = null
let started = false
let enabled = readEnabled()
const listeners = new Set()

function readEnabled() {
  try {
    return localStorage.getItem(KEY) !== 'off'
  } catch {
    return true
  }
}

function emit() {
  listeners.forEach((fn) => fn(enabled))
}

function ensureAudio() {
  if (audio) return audio
  audio = new Audio(SRC)
  audio.loop = true
  audio.preload = 'auto'
  audio.volume = 0
  audio.addEventListener('error', () => {}) // si falla, la página sigue igual
  return audio
}

/** Sube el volumen de a poquito para que no asuste. */
function fadeIn() {
  const a = audio
  let v = 0
  const step = () => {
    if (!a || a.paused) return
    v = Math.min(VOLUME, v + 0.02)
    a.volume = v
    if (v < VOLUME) setTimeout(step, 120)
  }
  step()
}

function play() {
  if (!enabled || document.hidden) return
  const a = ensureAudio()
  const p = a.play()
  if (p && typeof p.then === 'function') {
    p.then(() => {
      started = true
      fadeIn()
    }).catch(() => {}) // el navegador lo bloqueó: se intenta en el siguiente toque
  } else {
    started = true
    fadeIn()
  }
}

function pause() {
  if (audio && !audio.paused) audio.pause()
}

/** Se llama una vez al cargar la página. */
export function setupBackgroundMusic() {
  if (typeof window === 'undefined' || setupBackgroundMusic.done) return
  setupBackgroundMusic.done = true

  const firstTouch = () => {
    if (started) {
      window.removeEventListener('pointerdown', firstTouch, true)
      window.removeEventListener('keydown', firstTouch, true)
      return
    }
    play()
  }
  window.addEventListener('pointerdown', firstTouch, true)
  window.addEventListener('keydown', firstTouch, true)

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) pause()
    else if (started && enabled) play()
  })
}

export function isMusicOn() {
  return enabled
}

export function toggleMusic() {
  enabled = !enabled
  try {
    localStorage.setItem(KEY, enabled ? 'on' : 'off')
  } catch {
    /* sin localStorage: igual funciona en esta visita */
  }
  if (enabled) play()
  else pause()
  emit()
}

export function onMusicChange(fn) {
  listeners.add(fn)
  return () => listeners.delete(fn)
}
