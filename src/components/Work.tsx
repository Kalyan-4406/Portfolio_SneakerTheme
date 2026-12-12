import { assets } from '../data/assets'
import { ArrowUpRight } from 'lucide-react'
import { fashionate, projects } from '../data/portfolio'
import type { Project } from '../data/portfolio'
import { Modal, SectionLabel, Tilt } from './Primitives'

export default function Work({ onProject }: { onProject: (project: Project) => void }) {
  return <section id="work" className="work section-space page-width">
    <SectionLabel number="01">THE WORK</SectionLabel>
    <div className="work-heading"><h2>BUILT TO DO.</h2><p>Different problems. The same curiosity.</p></div>
    <article className="featured-project" id="fashionate">
      <button className="project-cover-button" onClick={() => onProject(fashionate)} aria-label="Explore Fashionate project details">
        <Tilt><img className="fashionate-cover" src={assets.fashionate} width="1200" height="800" alt="Conceptual Fashionate cover: Dress with intention, a streetwear outfit and red high-top sneaker" loading="lazy" /></Tilt>
      </button>
      <div className="featured-copy">
        <p className="project-status"><span />IN PROGRESS</p>
        <h3>Fashionate</h3>
        <p className="project-summary">A local-first fashion discovery and styling MVP. Outfit suggestions, wardrobe planning, and a little more intention in every fit.</p>
        <p className="project-stack">FastAPI <span>/</span> Python <span>/</span> JavaScript</p>
        <button className="button" onClick={() => onProject(fashionate)}>Explore project <ArrowUpRight size={22} /></button>
      </div>
    </article>
    <div className="project-list">
      {projects.map(project => <button className="project-row" key={project.id} onClick={() => onProject(project)} aria-label={`Explore ${project.name}`}>
        <span className="project-number">{project.number}</span><h3>{project.name}</h3><span className="project-one-liner">{project.summary}</span><span className="project-category">{project.category}</span><ArrowUpRight className="project-arrow" size={30} />
      </button>)}
    </div>
  </section>
}

export function ProjectDialog({ project, onClose }: { project: Project; onClose: () => void }) {
  return <Modal titleId="project-dialog-title" onClose={onClose} className="project-modal">
    <div className="project-dialog-content">
      <p className="mono red">{project.number} / {project.category}{project.id === 'fashionate' ? ' / IN PROGRESS' : ''}</p>
      <h2 id="project-dialog-title">{project.name}</h2>
      <p className="dialog-overview">{project.overview}</p>
      <div className="stack-list" aria-label="Technology stack">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
      <h3>Behind the build</h3>
      <ul className="project-highlights">{project.highlights.map(item => <li key={item}>{item}</li>)}</ul>
      {project.note ? <p className="project-note">{project.note}</p> : null}
      {project.url ? <a className="button" href={project.url} target="_blank" rel="noopener noreferrer">View on GitHub <ArrowUpRight size={20} /></a> : <a className="text-link" href="mailto:kalyanchalla44@gmail.com">Ask me about this project <ArrowUpRight size={18} /></a>}
    </div>
  </Modal>
}
