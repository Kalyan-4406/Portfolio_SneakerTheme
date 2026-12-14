import { useEffect, useRef, useState } from 'react'
import type { AlienSignal } from '../audio/AlienSignal'

export function useSoundtrack() {
  const engine = useRef<AlienSignal | null>(null)
  const [playing, setPlaying] = useState(false)
  const [busy, setBusy] = useState(false)
  const [volume, setVolume] = useState(22)
  const [error, setError] = useState('')
  const alive = useRef(true)
  useEffect(() => { alive.current = true; return () => { alive.current = false; engine.current?.destroy(); engine.current = null } }, [])
  async function toggle() {
    if (busy) return
    setBusy(true)
    try {
      if (!engine.current) { const { AlienSignal } = await import('../audio/AlienSignal'); if (!alive.current) return; engine.current = new AlienSignal(); engine.current.setVolume(volume / 100) }
      if (playing) await engine.current.pause(); else await engine.current.play()
      if (alive.current) { setPlaying(!playing); setError('') }
    } catch { if (alive.current) setError('Audio couldn’t start in this browser. Try the play button again.') }
    finally { if (alive.current) setBusy(false) }
  }
  function changeVolume(value: number) { setVolume(value); engine.current?.setVolume(value / 100) }
  return { playing, busy, volume, error, toggle, changeVolume }
}
export type SoundtrackState = ReturnType<typeof useSoundtrack>
