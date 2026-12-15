import { useEffect, useRef, useState } from 'react'
import { themes } from '../data/worlds'
import type { ThemeId } from '../data/worlds'
import type { SneakerStage } from '../three/SneakerStage'

export default function SneakerViewer({ theme, className = '', posterClassName = '', posterSrc, posterAlt, compact = false }: { theme: ThemeId; className?: string; posterClassName?: string; posterSrc?: string; posterAlt?: string; compact?: boolean }) {
  const host = useRef<HTMLDivElement>(null)
  const stage = useRef<SneakerStage | null>(null)
  const latestTheme = useRef(theme)
  const [status, setStatus] = useState<'loading' | 'ready' | 'unavailable'>('loading')
  const colourway = themes.find(item => item.id === theme)!
  useEffect(() => {
    let mounted = true, started = false
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting) || started) return
      started = true; observer.disconnect()
      void import('../three/SneakerStage').then(async ({ createSneakerStage }) => {
        if (!mounted || !host.current) return
        const next = await createSneakerStage(host.current, latestTheme.current)
        if (!mounted) { next.dispose(); return }
        stage.current = next; next.setTheme(latestTheme.current); setStatus('ready')
      }).catch(() => { if (mounted) setStatus('unavailable') })
    }, { rootMargin: '120px' })
    if (host.current) observer.observe(host.current)
    return () => { mounted = false; observer.disconnect(); stage.current?.dispose(); stage.current = null }
  }, [])
  useEffect(() => { latestTheme.current = theme; stage.current?.setTheme(theme) }, [theme])
  return <div className={`sneaker-viewer ${compact ? 'is-compact' : ''} ${className}`} data-status={status} data-colourway={theme}>
    <div className="sneaker-viewport">
      <img className={`viewer-poster ${posterClassName}`} src={posterSrc ?? colourway.shoe} width="1200" height="800" alt={posterAlt ?? `KK ${colourway.name} sneaker artwork`} aria-hidden={status === 'ready'} />
      <div className="sneaker-canvas" ref={host} role="img" tabIndex={status === 'ready' ? 0 : -1} aria-label={`${colourway.name} 3D KK sneaker. Move your cursor across the shoe to turn it through 360 degrees, or swipe. Arrow keys turn the shoe; Home resets.`} onPointerMove={event => {
        if (event.pointerType !== 'mouse' && !event.currentTarget.hasPointerCapture(event.pointerId)) return
        const rect = event.currentTarget.getBoundingClientRect()
        stage.current?.point((event.clientX - rect.left) / rect.width, (event.clientY - rect.top) / rect.height)
      }} onPointerDown={event => { if (event.pointerType !== 'mouse') event.currentTarget.setPointerCapture(event.pointerId) }} onPointerUp={event => { if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId) }} onPointerLeave={event => { if (event.pointerType === 'mouse') stage.current?.reset() }} onKeyDown={event => {
        const keys: Record<string, () => void> = { ArrowLeft: () => stage.current?.orbit(-Math.PI / 4, 0), ArrowRight: () => stage.current?.orbit(Math.PI / 4, 0), ArrowUp: () => stage.current?.orbit(0, -.2), ArrowDown: () => stage.current?.orbit(0, .2), Home: () => stage.current?.reset() }
        if (keys[event.key]) { event.preventDefault(); keys[event.key]() }
      }} />
      {status === 'unavailable' ? <span className="viewer-status" role="status">3D is unavailable in this browser. Sneaker artwork shown.</span> : null}
    </div>
    <a className="sneaker-credit" href={`${import.meta.env.BASE_URL}licenses/sneaker-model.txt`} target="_blank" rel="noopener noreferrer">3D model: Shopify / CC BY 4.0</a>
  </div>
}
