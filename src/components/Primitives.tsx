import { useEffect, useRef, useState } from 'react'
import type { KeyboardEvent, MouseEvent, ReactNode } from 'react'
import { X } from 'lucide-react'

export function Star({ className = '' }: { className?: string }) {
  return <svg className={className} viewBox="0 0 100 100" aria-hidden="true"><path d="m50 1 10 30 28-17-13 31 25 8-29 12 13 29-29-16-14 22-5-31-31 5 23-23L7 26l31 10Z" fill="currentColor" /></svg>
}

export function SectionLabel({ number, children }: { number: string; children: ReactNode }) {
  return <div className="section-label"><span className="section-number">{number}</span><span>/ {children}</span><span className="section-rule" /></div>
}

export function Tilt({ children, className = '' }: { children: ReactNode; className?: string }) {
  const [spinning, setSpinning] = useState(false)
  function spin() {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) setSpinning(true)
  }
  return <div className={`tilt ${className} ${spinning ? 'is-spinning' : ''}`} onPointerEnter={event => { if (event.pointerType === 'mouse') spin() }} onPointerDown={event => { if (event.pointerType !== 'mouse') spin() }} onFocusCapture={spin} onAnimationEnd={event => { if (event.target === event.currentTarget) setSpinning(false) }}>{children}</div>
}

export function Modal({ children, titleId, onClose, className = '' }: { children: ReactNode; titleId: string; onClose: () => void; className?: string }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current!
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const oldOverflow = document.body.style.overflow
    dialog.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      dialog.close()
      document.body.style.overflow = oldOverflow
      if (opener?.isConnected) opener.focus({ preventScroll: true })
    }
  }, [])
  function backdropClick(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) {
      const rect = event.currentTarget.getBoundingClientRect()
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) onClose()
    }
  }
  function keepFocus(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key !== 'Tab') return
    const controls = Array.from(event.currentTarget.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')).filter(element => element.getClientRects().length > 0)
    const first = controls[0]
    const last = controls[controls.length - 1]
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus() }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus() }
  }
  return <dialog ref={ref} className={`modal ${className}`} aria-labelledby={titleId} onClick={backdropClick} onKeyDown={keepFocus} onCancel={event => { event.preventDefault(); onClose() }}>
    <button className="close-button" aria-label="Close dialog" onClick={onClose} autoFocus><X size={22} /></button>
    {children}
  </dialog>
}
