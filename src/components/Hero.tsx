import WardrobeCaption from './WardrobeCaption'
import { ArrowUpRight } from 'lucide-react'
import { assets } from '../data/assets'
import type { ThemeId } from '../data/worlds'
import SneakerViewer from './SneakerViewer'

export default function Hero({ theme, onMeetAvatar }: { theme: ThemeId; onMeetAvatar: () => void }) {
  return <section className="studio-hero page-width" aria-label="Introduction">
    <div className="studio-hero-copy"><h1><span>CODE WITH</span><span>PURPOSE.</span><span className="theme-accent italic">LIVE IN</span><span className="theme-accent italic">COLOUR.</span></h1><p>I’m Kalyan. A computer science undergrad building backend systems, applied AI, and developer tools—with a little sneaker soul.</p><div className="hero-actions"><a className="button" href="#/professional/projects">Explore the projects <ArrowUpRight size={20} /></a><a className="text-link" href="#/professional/about">Meet Kalyan</a></div></div>
    <div className="studio-hero-visual"><div className="studio-shoe-stage"><div className="studio-disc" aria-hidden="true" /><div className="studio-orbit" aria-hidden="true" /><span className="studio-art-caption">GOOD SYSTEMS.<br />GREAT SOLES.</span><SneakerViewer theme={theme} posterClassName="studio-sneaker" /></div><WardrobeCaption className="studio-wardrobe-caption" /><button className="studio-avatar-ticket" onClick={onMeetAvatar} aria-label="Meet my avatar"><span className="studio-ticket-photo"><img src={assets.avatar} width="800" height="731" alt="" /></span><span><strong>THE<br />PERSON</strong><span className="text-link">Meet my avatar <ArrowUpRight size={15} /></span></span></button></div>
  </section>
}
