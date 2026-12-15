import { useEffect, useRef, useState } from 'react'

export function usePageTurnSound() {
  const [enabled, setEnabled] = useState(() => { try { return localStorage.getItem('kk-page-sound-v1') !== 'off' } catch { return true } })
  const context = useRef<AudioContext | null>(null)
  const alive = useRef(true)
  const supported = typeof window.AudioContext !== 'undefined'

  useEffect(() => {
    alive.current = true
    return () => { alive.current = false; void context.current?.close().catch(() => {}); context.current = null }
  }, [])

  function toggle() {
    const next = !enabled
    setEnabled(next)
    try { localStorage.setItem('kk-page-sound-v1', next ? 'on' : 'off') } catch { /* Sound preferences are optional. */ }
    if (!next) void context.current?.suspend().catch(() => {})
  }

  async function play() {
    if (!enabled || !supported) return
    try {
      const audio = context.current ?? new AudioContext()
      context.current = audio
      await audio.resume()
      if (!alive.current || audio.state === 'closed') return
      const duration = .34
      const buffer = audio.createBuffer(1, Math.ceil(audio.sampleRate * duration), audio.sampleRate)
      const data = buffer.getChannelData(0)
      for (let index = 0; index < data.length; index++) {
        const time = index / audio.sampleRate
        const flutter = .5 + .5 * Math.sin(time * 100 + Math.sin(time * 49) * 2)
        data[index] = (Math.random() * 2 - 1) * (.3 + .7 * flutter)
      }
      const source = audio.createBufferSource()
      const filter = audio.createBiquadFilter()
      const gain = audio.createGain()
      const now = audio.currentTime
      source.buffer = buffer
      filter.type = 'bandpass'
      filter.Q.value = .65
      filter.frequency.setValueAtTime(950, now)
      filter.frequency.exponentialRampToValueAtTime(3300, now + .1)
      filter.frequency.exponentialRampToValueAtTime(650, now + duration)
      gain.gain.setValueAtTime(.001, now)
      gain.gain.exponentialRampToValueAtTime(.22, now + .035)
      gain.gain.exponentialRampToValueAtTime(.1, now + .15)
      gain.gain.exponentialRampToValueAtTime(.001, now + duration)
      source.connect(filter).connect(gain).connect(audio.destination)
      source.onended = () => { source.disconnect(); filter.disconnect(); gain.disconnect() }
      source.start(now)
      source.stop(now + duration)
    } catch { /* Reading remains available if browser audio is unavailable. */ }
  }

  return { enabled, supported, toggle, play }
}
