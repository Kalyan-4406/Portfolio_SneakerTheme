import { Pause, Play, X } from 'lucide-react'
import type { SoundtrackState } from '../hooks/useSoundtrack'
export type { SoundtrackState } from '../hooks/useSoundtrack'

export default function Soundtrack({ sound, onClose, compact = false }: { sound: SoundtrackState; onClose?: () => void; compact?: boolean }) {
  return <div className={`sound-deck ${compact ? 'compact' : ''}`}>
    <button className="sound-play" disabled={sound.busy} onClick={() => void sound.toggle()} aria-label={sound.playing ? 'Pause soundtrack' : 'Play soundtrack'}>{sound.playing ? <Pause size={22} /> : <Play size={22} />}</button>
    <div className="sound-title"><strong>ALIEN SIGNAL</strong><span>Original sci-fi action loop · 118 BPM</span></div>
    <span className={`sound-bars ${sound.playing ? 'playing' : ''}`} aria-hidden="true"><i /><i /><i /><i /></span>
    <label className="volume-control">Volume <input type="range" min="0" max="100" value={sound.volume} onChange={event => sound.changeVolume(Number(event.target.value))} /><output>{sound.volume}%</output></label>
    <span className="sound-status" role="status">{sound.error || (sound.playing ? 'Playing' : 'Sound off')}</span>
    {onClose ? <button className="icon-button" onClick={onClose} aria-label="Close soundtrack controls"><X size={18} /></button> : null}
  </div>
}
