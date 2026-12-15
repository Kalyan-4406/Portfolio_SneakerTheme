import WardrobeCaption from './WardrobeCaption'
import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { assets } from '../data/assets'
import { worlds } from '../data/worlds'
import type { World } from '../data/worlds'
import type { TopicId } from '../data/portfolio'
import { Tilt } from './Primitives'
import SneakerViewer from './SneakerViewer'

export function WorldNav({ current }: { current: string }) {
  return <nav className="world-nav page-width" aria-label="Personal worlds">{worlds.map(world => <a key={world.id} href={`#/creative/${world.id}/read`} aria-current={world.id === current ? 'page' : undefined}>{world.short}</a>)}</nav>
}
export function WorldHub({ world, onAvatar }: { world: World; onAvatar: (topic: TopicId) => void }) {
  const [preview, setPreview] = useState<World>(world)
  return <section className="world-hub page-width"><div className="world-hub-heading"><h1>SAME SOUL.<br /><span className="theme-accent italic">DIFFERENT SOLES.</span></h1><p>SEVEN SIDES OF ME. ONE CLICK AWAY.</p></div><div className="world-hub-layout"><nav className="world-selector" aria-label="Choose a personal world">{worlds.map(item => <a key={item.id} href={`#/creative/${item.id}/read`} data-preview={preview.id === item.id} onMouseEnter={() => { if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) setPreview(item) }} onFocus={() => setPreview(item)}><span>{item.number}</span><span><strong>{item.name}</strong><small>{item.subtitle}</small></span><ArrowUpRight size={22} /></a>)}</nav><div className="world-preview"><Tilt className="world-preview-art">{['storybook', 'toonverse', 'ai-lab', 'robotics', 'projects'].includes(preview.id) ? <SneakerViewer theme={preview.theme} posterSrc={preview.image} posterAlt={`${preview.name}: original portfolio artwork`} /> : <img key={preview.id} src={preview.image} alt={`${preview.name}: original portfolio artwork`} width="1200" height="800" />}{['storybook', 'toonverse', 'ai-lab', 'robotics', 'projects'].includes(preview.id) ? <WardrobeCaption /> : null}</Tilt><div className="world-preview-bottom"><div><h2>{preview.name.toUpperCase()}</h2><p>{preview.description}</p><a className="button world-enter" href={`#/creative/${preview.id}/read`}>Open this world <ArrowUpRight size={21} /></a></div><button className="world-avatar" onClick={() => onAvatar(preview.topic)}><img src={assets.avatar} width="800" height="731" alt="" /><span>Let me introduce you <ArrowUpRight size={16} /></span></button></div></div></div><div className="world-hub-foot"><span>7 WORLDS <i>/</i> CHOOSE ANY WORLD TO STEP INSIDE.</span><span>Read <i>/</i> Listen <i>/</i> Explore</span></div></section>
}
