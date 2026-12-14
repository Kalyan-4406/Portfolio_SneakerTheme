import { ArrowUpRight } from 'lucide-react'
import { assets } from '../data/assets'
import { worlds } from '../data/worlds'
import type { World } from '../data/worlds'
import type { TopicId } from '../data/portfolio'
import { Tilt } from './Primitives'

export function WorldNav({ current }: { current: string }) {
  return <nav className="world-nav page-width" aria-label="Personal worlds">{worlds.map(world => <a key={world.id} href={`#/creative/${world.id}/read`} aria-current={world.id === current ? 'page' : undefined}>{world.short}</a>)}</nav>
}
export function WorldHub({ world, onAvatar }: { world: World; onAvatar: (topic: TopicId) => void }) {
  return <section className="world-hub page-width"><div className="world-hub-heading"><h1>SAME SOUL.<br /><span className="theme-accent italic">DIFFERENT SOLES.</span></h1><p>A FEW THINGS THAT MAKE ME, ME.</p></div><div className="world-hub-layout"><nav className="world-selector" aria-label="Choose a personal world">{worlds.map(item => <a key={item.id} href={`#/creative/${item.id}`} aria-current={world.id === item.id ? 'page' : undefined}><span>{item.number}</span><span><strong>{item.name}</strong><small>{item.subtitle}</small></span><ArrowUpRight size={22} /></a>)}</nav><div className="world-preview"><Tilt className="world-preview-art"><img key={world.id} src={world.image} alt={`${world.name}: original sneaker-inspired artwork`} width="1200" height="800" /></Tilt><div className="world-preview-bottom"><div><h2>{world.name.toUpperCase()}</h2><p>{world.description}</p><a className="button world-enter" href={`#/creative/${world.id}/read`}>Open this world <ArrowUpRight size={21} /></a></div><button className="world-avatar" onClick={() => onAvatar(world.topic)}><img src={assets.avatar} width="800" height="731" alt="" /><span>Let me introduce you <ArrowUpRight size={16} /></span></button></div></div></div><div className="world-hub-foot"><span>7 WORLDS <i>/</i> PICK A WORLD. FIND YOUR PEOPLE.</span><span>Read <i>/</i> Listen <i>/</i> Explore</span></div></section>
}
