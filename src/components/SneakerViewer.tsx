import { useEffect, useId, useRef, useState } from 'react'
import { themes } from '../data/worlds'
import { angleNames, turntableSheets } from '../data/turntables'
import type { ThemeId } from '../data/worlds'

type Props = { theme: ThemeId; className?: string; posterClassName?: string; posterSrc?: string; posterAlt?: string; compact?: boolean }
type Sheet = { src: string; width: number; height: number }
type View = { current: number | null; previous: number | null }
const cache = new Map<ThemeId, Promise<Sheet[]>>()

function loadSheets(theme: ThemeId) {
  let pending = cache.get(theme)
  if (!pending) {
    pending = Promise.all(turntableSheets(theme).map(src => new Promise<Sheet>((resolve, reject) => {
      const image = new Image()
      image.onload = () => resolve({ src, width: image.naturalWidth, height: image.naturalHeight })
      image.onerror = () => reject(new Error('Angle artwork could not be loaded'))
      image.src = src
    })))
    cache.set(theme, pending)
    void pending.catch(() => cache.delete(theme))
  }
  return pending
}

function AngleImage({ frame, sheets, previous = false }: { frame: number; sheets: Sheet[]; previous?: boolean }) {
  const clipId = useId()
  const sheet = sheets[Math.floor(frame / 4)]
  const cell = frame % 4, width = sheet.width / 2, height = sheet.height / 2
  return <svg className={`turntable-sprite ${previous ? 'turntable-previous' : 'turntable-current'}`} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="xMidYMid meet" aria-hidden="true" data-angle={frame}>
    <defs><clipPath id={clipId}><rect width={width} height={height} /></clipPath></defs>
    <g clipPath={`url(#${clipId})`}><image href={sheet.src} x={-(cell % 2) * width} y={-Math.floor(cell / 2) * height} width={sheet.width} height={sheet.height} /></g>
  </svg>
}

function AngleViewer({ theme, className = '', posterClassName = '', posterSrc, posterAlt, compact = false }: Props) {
  const alive = useRef(true)
  const [sheets, setSheets] = useState<Sheet[] | null>(null)
  const [status, setStatus] = useState<'idle' | 'loading' | 'unavailable'>('idle')
  const [view, setView] = useState<View>({ current: null, previous: null })
  const colourway = themes.find(item => item.id === theme)!
  const showing = sheets !== null && view.current !== null
  useEffect(() => { alive.current = true; return () => { alive.current = false } }, [])
  function prepare() {
    if (sheets || status === 'loading') return
    setStatus('loading')
    void loadSheets(theme).then(next => { if (alive.current) { setSheets(next); setStatus('idle') } }).catch(() => { if (alive.current) setStatus('unavailable') })
  }
  function select(next: number | null) {
    setView(old => old.current === next ? old : { current: next, previous: old.current })
  }
  return <div className={`sneaker-viewer ${compact ? 'is-compact' : ''} ${className}`} data-status={sheets ? 'ready' : status} data-colourway={theme} data-frame={showing ? view.current : 'original'}>
    <div className="sneaker-viewport" role="img" tabIndex={0} aria-label={`${colourway.name} KK sneaker, ${showing ? angleNames[view.current!] : 'original artwork'}. Move across it to explore eight illustrated angles, or swipe. Left and right arrows change the view; Home restores the original. Unseen angles are AI-assisted approximations.`} onFocus={prepare} onPointerEnter={event => { if (event.pointerType === 'mouse') prepare() }} onPointerMove={event => {
      if (event.pointerType !== 'mouse' && !event.currentTarget.hasPointerCapture(event.pointerId)) return
      prepare()
      const rect = event.currentTarget.getBoundingClientRect()
      const amount = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width))
      select(Math.round(amount * 8) % 8)
    }} onPointerDown={event => { if (event.pointerType !== 'mouse') { event.currentTarget.setPointerCapture(event.pointerId); prepare() } }} onPointerUp={event => { if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId) }} onPointerLeave={event => { if (event.pointerType === 'mouse') select(null) }} onKeyDown={event => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); prepare(); select(((view.current ?? 0) + (event.key === 'ArrowRight' ? 1 : 7)) % 8) }
      if (event.key === 'Home') { event.preventDefault(); select(null) }
    }}>
      <img className={`viewer-poster ${posterClassName}`} src={posterSrc ?? colourway.shoe} width="1200" height="800" alt={posterAlt ?? `KK ${colourway.name} original sneaker artwork`} aria-hidden="true" data-hidden={showing} />
      {showing ? <>{view.previous !== null ? <AngleImage key={`previous-${view.previous}-${view.current}`} frame={view.previous} sheets={sheets} previous /> : null}<AngleImage key={view.current} frame={view.current!} sheets={sheets} /></> : null}
      {status === 'unavailable' ? <span className="viewer-status" role="status">Additional angles are unavailable. Original artwork shown.</span> : null}
    </div>
    <p className="turntable-note">8 illustrated angles</p>
  </div>
}

export default function SneakerViewer(props: Props) { return <AngleViewer key={props.theme} {...props} /> }
