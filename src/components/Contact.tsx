import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Check, Copy } from 'lucide-react'
import { profile } from '../data/portfolio'
import { SectionLabel, Star } from './Primitives'

export default function Contact() {
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle')
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])
  async function copyEmail() {
    clearTimeout(timer.current)
    try { await navigator.clipboard.writeText(profile.email); setCopyState('copied') }
    catch { setCopyState('failed') }
    timer.current = setTimeout(() => setCopyState('idle'), 4000)
  }
  return <section id="contact" className="contact section-space page-width">
    <SectionLabel number="04">YOUR MOVE</SectionLabel>
    <div className="contact-main"><h1>LET’S MAKE<br />SOMETHING <span className="red">CLICK.</span></h1><a className="button" href={`mailto:${profile.email}`}>Say hello <ArrowUpRight size={25} /></a></div>
    <footer><div className="email-group"><a href={`mailto:${profile.email}`}>{profile.email}</a><button className="copy-email" onClick={copyEmail} aria-label={copyState === 'copied' ? 'Email copied' : 'Copy email address'}>{copyState === 'copied' ? <Check size={15} /> : <Copy size={15} />}</button><span className="sr-only" role="status">{copyState === 'copied' ? 'Email address copied to clipboard.' : copyState === 'failed' ? `Couldn’t copy. Email ${profile.email}` : ''}</span></div><a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={16} /></a><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={16} /></a><span className="footer-signoff">KALYAN CHALLA / BUILT WITH PERSONALITY.</span><a href="#/professional/contact" aria-label="Back to top" onClick={event => { event.preventDefault(); window.scrollTo({ top: 0 }) }}><Star className="footer-star" /></a></footer>
  </section>
}
