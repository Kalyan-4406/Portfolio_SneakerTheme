import { useEffect, useId, useRef, useState } from 'react'
import { Minus, Plus, RotateCcw } from 'lucide-react'
import { themes } from '../data/worlds'
import type { ThemeId } from '../data/worlds'
import type { SneakerStage, SneakerView } from '../three/SneakerStage'

const views: { id: SneakerView; label: string }[] = [{ id: 'overview', label: 'Overview' }, { id: 'side', label: 'Side' }, { id: 'front', label: 'Front' }, { id: 'heel', label: 'Heel' }, { id: 'top', label: 'Top' }, { id: 'sole', label: 'Sole' }]

export default function SneakerViewer({ theme, className = '', posterClassName = '', posterSrc, posterAlt, initiallyActive = false }: { theme: ThemeId; className?: string; posterClassName?: string; posterSrc?: string; posterAlt?: string; initiallyActive?: boolean }) {
  const host = useRef<HTMLDivElement>(null)
  const stage = useRef<SneakerStage | null>(null)
  const latestTheme = useRef(theme)
  const [active, setActive] = useState(initiallyActive)
  const [status, setStatus] = useState<'loading' | 'ready' | 'unavailable'>('loading')
  const [view, setView] = useState<SneakerView | 'custom'>('overview')
  const colourway = themes.find(item => item.id === theme)!
  const id = useId()
  useEffect(() => {
    if (!active) return
    let mounted = true
    void import('../three/SneakerStage').then(({ createSneakerStage }) => {
      if (!mounted || !host.current) return
      try { stage.current = createSneakerStage(host.current, latestTheme.current, setView); setStatus('ready') }
      catch { setStatus('unavailable') }
    }).catch(() => { if (mounted) setStatus('unavailable') })
    return () => { mounted = false; stage.current?.dispose(); stage.current = null }
  }, [active])
  useEffect(() => { latestTheme.current = theme; stage.current?.setTheme(theme) }, [theme])

  return <div className={`sneaker-viewer ${className}`} data-status={active ? status : 'artwork'} data-colourway={theme}>
    <div className="sneaker-viewport">
      <img className={`viewer-poster ${posterClassName}`} src={posterSrc ?? colourway.shoe} width="1200" height="800" alt={posterAlt ?? `KK ${colourway.name} sneaker artwork`} aria-hidden={active && status === 'ready'} />
      <div id={id} className="sneaker-canvas" ref={host} role="img" tabIndex={active && status === 'ready' ? 0 : -1} aria-hidden={!active} aria-label={`${colourway.name} KK sneaker in 3D. Drag to view every angle. Arrow keys orbit, plus and minus zoom, Home resets.`} onKeyDown={event => {
        const keys: Record<string, () => void> = { ArrowLeft: () => stage.current?.orbit(-Math.PI / 8, 0), ArrowRight: () => stage.current?.orbit(Math.PI / 8, 0), ArrowUp: () => stage.current?.orbit(0, -Math.PI / 10), ArrowDown: () => stage.current?.orbit(0, Math.PI / 10), '+': () => stage.current?.zoom(.85), '=': () => stage.current?.zoom(.85), '-': () => stage.current?.zoom(1.15), Home: () => stage.current?.setView('overview') }
        if (keys[event.key]) { event.preventDefault(); keys[event.key]() }
      }} />
      {active && status !== 'ready' ? <span className="viewer-status" role="status">{status === 'loading' ? 'Loading 3D view...' : '3D is unavailable in this browser. Sneaker artwork shown.'}</span> : null}
    </div>
    {!active ? <div className="viewer-invite"><button className="text-link" onClick={() => { setStatus('loading'); setActive(true) }}>Inspect in 360° <RotateCcw size={16} /></button><span>KK ORIGINALS / EVERY ANGLE</span></div> : <>
    <div className="sneaker-view-controls" role="group" aria-label="Sneaker viewing angles">{views.map(item => <button key={item.id} disabled={status !== 'ready'} aria-controls={id} aria-pressed={view === item.id} onClick={() => stage.current?.setView(item.id)}>{item.label}</button>)}</div>
    <div className="sneaker-view-footer"><span>{status === 'ready' ? 'Drag to inspect. Pinch or use + / - to zoom.' : 'KK ORIGINALS / 360 VIEW'}</span><div><button className="icon-button" disabled={status !== 'ready'} aria-label="Zoom in on sneaker" onClick={() => stage.current?.zoom(.85)}><Plus size={16} /></button><button className="icon-button" disabled={status !== 'ready'} aria-label="Zoom out from sneaker" onClick={() => stage.current?.zoom(1.15)}><Minus size={16} /></button><button className="icon-button" disabled={status !== 'ready'} aria-label="Reset 3D sneaker view" onClick={() => stage.current?.setView('overview')}><RotateCcw size={15} /></button></div></div>
    <div className="viewer-return"><span>Original KK sneaker model</span><button className="text-link" onClick={() => setActive(false)}>Back to artwork</button></div></>}
  </div>
}
