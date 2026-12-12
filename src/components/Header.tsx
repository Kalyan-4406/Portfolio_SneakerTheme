import { ArrowUpRight } from 'lucide-react'

export default function Header() {
  return <header className="site-header page-width">
    <a className="wordmark" href="#top" aria-label="Kalyan Challa, home"><span />KC.</a>
    <nav aria-label="Main navigation">
      <a href="#work">The work</a><a href="#person">The person</a><a href="#off-duty">Off the clock</a>
    </nav>
    <a className="header-contact" href="#contact">Let’s talk <ArrowUpRight size={21} /></a>
  </header>
}
