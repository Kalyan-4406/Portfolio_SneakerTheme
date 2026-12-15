import { ArrowLeft, ArrowUpRight, Volume2, VolumeX } from 'lucide-react'
import { themes } from '../data/worlds'
import type { ThemeId, World } from '../data/worlds'
import { profile } from '../data/portfolio'

export default function Header({ route, theme, onTheme, world, reader, playing, onSound, soundOpen }: { route: string; theme: ThemeId; onTheme: (id: ThemeId) => void; world?: World; reader: boolean; playing: boolean; onSound: () => void; soundOpen: boolean }) {
  const creative = route.startsWith('/creative')
  return <>
    <header className={`site-header page-width ${reader ? 'reader-header' : ''}`}>
      {reader ? <a className="reader-exit icon-button" href="#/creative/storybook" aria-label="Exit to Off the Clock" title="Back to Off the Clock"><ArrowLeft size={19} /></a> : null}
      <a className="wordmark" href="#/professional/overview" aria-label="Kalyan Kumar, home">KK</a>
      {reader ? <span className="reader-breadcrumb">OFF THE CLOCK <span>/</span> {world?.name.toUpperCase()}</span> : <nav aria-label="Main navigation">{['Overview', 'Projects', 'About', 'Contact'].map(item => <a key={item} href={`#/professional/${item.toLowerCase()}`} aria-current={route === `/professional/${item.toLowerCase()}` ? 'page' : undefined}>{item}</a>)}</nav>}
      <div className="header-tools">
        {!reader ? <div className="mode-switch" aria-label="Portfolio mode"><a href="#/professional/overview" aria-current={!creative ? 'page' : undefined}>STUDIO</a><a href="#/creative/storybook" aria-current={creative ? 'page' : undefined}>OFF THE CLOCK</a></div> : null}
        <button className="header-sound icon-button" onClick={onSound} aria-label="Soundtrack controls" aria-expanded={soundOpen}>{playing ? <Volume2 size={21} /> : <VolumeX size={21} />}</button>
      </div>
    </header>
    {!creative ? <div className="rotation-rail page-width" role="group" aria-label="Sneaker colourways"><span className="rotation-label">THE ROTATION</span>{themes.map(item => <button key={item.id} onClick={() => onTheme(item.id)} aria-pressed={theme === item.id}><span className="theme-swatch" style={{ background: item.colour }} />{item.name}</button>)}<span className="rotation-count">{String(themes.findIndex(item => item.id === theme) + 1).padStart(2, '0')} / 05</span></div> : null}
  </>
}
export function Footer() {
  return <footer className="site-footer page-width"><a href="#/professional/overview">KALYAN CHALLA <span>/</span> CODE. COURT. CULTURE.</a><div><a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={15} /></a><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={15} /></a></div></footer>
}
