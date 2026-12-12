import { assets } from '../data/assets'
import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Volume2, Square } from 'lucide-react'
import { topics } from '../data/portfolio'
import type { TopicId } from '../data/portfolio'
import { Modal, Tilt } from './Primitives'

export default function AvatarGuide({ initialTopic, onClose }: { initialTopic: TopicId; onClose: () => void }) {
  const [topicId, setTopicId] = useState(initialTopic)
  const [speaking, setSpeaking] = useState(false)
  const [speechError, setSpeechError] = useState('')
  const currentUtterance = useRef<SpeechSynthesisUtterance | null>(null)
  const topic = topics.find(item => item.id === topicId)!
  const canSpeak = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window

  useEffect(() => () => {
    currentUtterance.current = null
    if ('speechSynthesis' in window) window.speechSynthesis.cancel()
  }, [])

  function stop() {
    currentUtterance.current = null
    if (canSpeak) window.speechSynthesis.cancel()
    setSpeaking(false)
  }
  function choose(id: TopicId) {
    stop()
    setSpeechError('')
    setTopicId(id)
  }
  function readAloud() {
    if (!canSpeak) return
    if (speaking) { stop(); return }
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(`${topic.body} ${topic.detail}`)
    utterance.lang = 'en-IN'
    utterance.rate = 0.95
    currentUtterance.current = utterance
    utterance.onend = () => {
      if (currentUtterance.current === utterance) { setSpeaking(false); currentUtterance.current = null }
    }
    utterance.onerror = () => {
      if (currentUtterance.current === utterance) {
        setSpeaking(false)
        setSpeechError('Voice playback isn’t available right now. You can read the full introduction below.')
        currentUtterance.current = null
      }
    }
    setSpeechError('')
    setSpeaking(true)
    window.speechSynthesis.speak(utterance)
  }
  function close() { stop(); onClose() }
  const nextTopic = topics[(topics.findIndex(item => item.id === topicId) + 1) % topics.length]

  return <Modal titleId="avatar-dialog-title" onClose={close} className="avatar-modal">
    <div className="avatar-guide-heading"><span className="mono">THE PERSON BEHIND THE PIXELS</span><span className="avatar-guide-counter mono">{String(topics.findIndex(item => item.id === topicId) + 1).padStart(2, '0')} / 08</span></div>
    <div className="avatar-guide-layout">
      <div className={`avatar-guide-portrait ${speaking ? 'is-speaking' : ''}`}><Tilt><div className="portrait-disc" aria-hidden="true" /><img src={assets.avatar} width="800" height="731" alt="Friendly illustrated avatar guide" /></Tilt><span className="avatar-caption mono">{speaking ? 'INTRODUCING MY WORLD…' : 'A LITTLE MORE ME.'}</span></div>
      <div className="avatar-guide-copy">
        <div className="guide-topics" role="group" aria-label="Avatar introduction modes">{topics.map(item => <button key={item.id} onClick={() => choose(item.id)} aria-pressed={topicId === item.id}>{item.label}</button>)}</div>
        <div aria-live="polite" aria-atomic="true" className="guide-story"><p className="mono red">{topic.accent}</p><h2 id="avatar-dialog-title">{topic.heading}</h2><p>{topic.body}</p><p>{topic.detail}</p></div>
        <div className="guide-controls"><button className="button" onClick={readAloud} disabled={!canSpeak}>{speaking ? <Square size={16} /> : <Volume2 size={18} />}{speaking ? 'Stop reading' : 'Read aloud'}</button><button className="text-link" onClick={() => choose(nextTopic.id)}>Next mode <ArrowRight size={18} /></button></div>
        <p className="speech-note" role="status">{speechError || (canSpeak ? 'Voice uses your browser’s available text-to-speech. Play it when you like.' : 'Your browser doesn’t support text-to-speech. All introductions are available as text.')}</p>
      </div>
    </div>
  </Modal>
}
