import { useRef } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'

export default function PageCorner({ side, label, onTurn, disabled }: { side: 'left' | 'right'; label: string; onTurn: () => void; disabled: boolean }) {
  const start = useRef<{ x: number; y: number } | null>(null)
  const suppressClick = useRef(false)
  return <button className={`page-corner page-corner-${side}`} aria-label={label} title={label} disabled={disabled}
    onPointerDown={event => { if (event.button !== 0) return; start.current = { x: event.clientX, y: event.clientY }; event.currentTarget.setPointerCapture(event.pointerId) }}
    onPointerMove={event => { if (!start.current) return; const amount = Math.min(1, Math.hypot(event.clientX - start.current.x, event.clientY - start.current.y) / 100); event.currentTarget.style.setProperty('--curl', String(amount)) }}
    onPointerUp={event => {
      if (!start.current) return
      const horizontal = side === 'right' ? start.current.x - event.clientX : event.clientX - start.current.x
      const vertical = start.current.y - event.clientY
      start.current = null
      event.currentTarget.style.removeProperty('--curl')
      if (horizontal > 35 || vertical > 35) {
        suppressClick.current = true
        window.setTimeout(() => { suppressClick.current = false }, 0)
        onTurn()
      }
    }}
    onPointerCancel={event => { start.current = null; event.currentTarget.style.removeProperty('--curl') }}
    onClick={() => { if (!suppressClick.current) onTurn() }}>
    {side === 'left' ? <ArrowLeft size={16} /> : <ArrowRight size={16} />}
  </button>
}
