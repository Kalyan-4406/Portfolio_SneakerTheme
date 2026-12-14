import { useEffect, useRef, useState } from 'react'

export function useNarration() {
  const [speaking, setSpeaking] = useState(false)
  const [error, setError] = useState('')
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null)
  const supported = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window
  useEffect(() => () => { utteranceRef.current = null; window.speechSynthesis?.cancel() }, [])
  function stop() { utteranceRef.current = null; window.speechSynthesis?.cancel(); setSpeaking(false) }
  function read(text: string) {
    if (speaking) { stop(); return }
    if (!supported) return
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    utteranceRef.current = utterance
    utterance.lang = 'en-IN'
    utterance.rate = 0.95
    utterance.onend = () => { if (utteranceRef.current === utterance) { setSpeaking(false); utteranceRef.current = null } }
    utterance.onerror = () => { if (utteranceRef.current === utterance) { setSpeaking(false); setError('Voice playback is unavailable. The full chapter is available to read.'); utteranceRef.current = null } }
    setError(''); setSpeaking(true); window.speechSynthesis.speak(utterance)
  }
  return { speaking, supported, error, read, stop }
}
