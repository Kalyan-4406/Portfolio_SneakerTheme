import { assets } from '../data/assets'
import { useState } from 'react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { heroModes } from '../data/portfolio'
import type { HeroMode, TopicId } from '../data/portfolio'
import { Star, Tilt } from './Primitives'

export default function Hero({ onMeetAvatar }: { onMeetAvatar: (topic: TopicId) => void }) {
  const [mode, setMode] = useState<HeroMode>('developer')
  const content = heroModes[mode]
  return <section className={`hero mode-${mode}`} aria-label="Introduction">
    <div className="hero-stage page-width">
      <div className="hero-copy" aria-live="polite" aria-atomic="true">
        <h1 key={mode}>{content.lines.map((line, i) => <span className={i === 2 ? 'red italic' : ''} key={line}>{line}</span>)}</h1>
        <p className="hero-intro">{content.intro}</p>
        <div className="hero-actions">
          <a className="button" href={content.href}>{content.primary}<ArrowUpRight size={21} /></a>
          <a className="text-link" href={content.secondaryHref}>{content.secondary}</a>
        </div>
      </div>
      <div className="hero-visual">
        <Tilt className="hero-art">
          <div className="halftone-disc" aria-hidden="true" />
          <div className="paint-stroke" aria-hidden="true" />
          <span className="art-note art-note-top">CODE. COURT.<br />CULTURE.</span>
          <div className="shoe-orbit" aria-hidden="true" />
          <img className="hero-sneaker" src={assets.sneaker} width="1200" height="800" alt="Original red, black and ivory high-top sneaker, floating in a three-quarter pose" fetchPriority="high" />
          <Star className="hero-star" />
          <span className="art-note art-note-side">A LITTLE<br />DIFFERENT<br />BY DESIGN.</span>
        </Tilt>
        <button className="avatar-ticket" onClick={() => onMeetAvatar(mode === 'sneakerhead' ? 'style' : mode === 'off-duty' ? 'friends' : 'intro')} aria-label="Meet my avatar: introduction and personal modes">
          <div className="ticket-portrait"><img src={assets.avatar} width="800" height="731" alt="" /></div>
          <span className="ticket-copy"><strong>Hey, I’m<br />Kalyan.</strong><span>Pick a mode.<br />Get to know<br />my world.</span><span className="ticket-link">Meet my avatar <ArrowUpRight size={18} /></span></span>
        </button>
      </div>
    </div>
    <div className="mode-rail page-width" role="group" aria-label="Choose your side">
      <span className="mode-label">PICK YOUR SIDE</span><span className="rail-line" />
      {(Object.keys(heroModes) as HeroMode[]).map(id => <button key={id} onClick={() => setMode(id)} aria-pressed={mode === id}>{heroModes[id].label}</button>)}
      <span className="rail-line last-line" />
    </div>
    <div className="hero-bottom page-width"><a href="#work">SCROLL TO EXPLORE <ArrowDown size={13} /></a><span>BUILT WITH INTENT. WORN WITH PERSONALITY.</span></div>
    <div className="statement-band" aria-hidden="true"><div>BUILD WITH PURPOSE. <span>/</span> STEP WITH PERSONALITY. <span>/</span> STAY CURIOUS. <span>/</span> BUILD WITH PURPOSE. <span>/</span> STEP WITH PERSONALITY.</div></div>
  </section>
}
