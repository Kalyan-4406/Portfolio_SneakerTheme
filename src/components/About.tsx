import { Download } from 'lucide-react'
import { profile, skillGroups } from '../data/portfolio'
import { SectionLabel } from './Primitives'

export default function About() {
  return <section id="person" className="about section-space page-width">
    <SectionLabel number="02">THE PERSON</SectionLabel>
    <div className="about-layout">
      <h1>MORE THAN<br /><span className="underlined">A COMMIT.</span></h1>
      <div className="about-right">
        <div className="bio"><h3>{profile.name}</h3><p>Computer science undergrad at Amrita Vishwa Vidyapeetham. I care about thoughtful systems, useful AI, and the details that make things work.</p><p className="education">B.Tech · Computer Science Engineering<br />2023–2027 · Ettimadai, Tamil Nadu</p><a className="text-link" href={profile.resume} download="Kalyan-Challa-Resume.pdf">Download resume <Download size={18} /></a></div>
        <dl className="skills-ledger">{skillGroups.map(group => <div key={group.title}><dt>{group.title}</dt><dd>{group.items}</dd></div>)}</dl>
      </div>
    </div>
  </section>
}
