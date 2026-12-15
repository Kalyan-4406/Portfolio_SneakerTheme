import ProjectBackdrop from './ProjectBackdrop'
import ProjectOverview from './ProjectOverview'
import { useState } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { assets } from '../data/assets'
import { fashionate, projects } from '../data/portfolio'
import type { Project } from '../data/portfolio'
import { Modal, Tilt } from './Primitives'

const filters = ['All', 'Applied AI', 'Developer tools', 'Embedded', 'Full stack', 'Fashion']
function matches(project: Project, filter: string) {
  return filter === 'All' || (filter === 'Applied AI' && ['vaakmitra', 'immunograph'].includes(project.id)) || (filter === 'Developer tools' && project.id === 'living-docs') || (filter === 'Embedded' && project.id === 'smart-trolley') || (filter === 'Full stack' && project.category === 'FULL STACK') || (filter === 'Fashion' && project.id === 'fashionate')
}
export function ProjectRows({ items }: { items: Project[] }) {
  return <div className="build-list">{items.map(project => <article className="build-row" data-project={project.id} key={project.id}><span className="build-number">{project.number}</span><h3><a href={`#/professional/project/${project.id}`}>{project.name}</a></h3><p>{project.summary}</p><span className="build-category">{project.category}</span>{project.url ? <a className="repo-link" href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`GitHub repository for ${project.name}`}><span>GitHub{project.sourcePrivate ? ' (private)' : ''}</span><ArrowUpRight size={14} /></a> : null}<a className="case-arrow" href={`#/professional/project/${project.id}`} aria-label={`Read ${project.name} case study`}><ArrowRight size={23} /></a></article>)}</div>
}
export default function Work() {
  const [filter, setFilter] = useState('All')
  const visible = projects.filter(project => matches(project, filter))
  const showFeatured = matches(fashionate, filter)
  return <section className="work-page page-width">
    <div className="page-introduction"><h1>THE BUILD <span className="theme-accent italic">COLLECTION.</span></h1><p>Six projects. Different problems. The same curiosity.</p></div>
    <div className="filter-rail" role="group" aria-label="Filter projects">{filters.map(item => <button key={item} onClick={() => setFilter(item)} aria-pressed={filter === item}>{item}</button>)}<span>{visible.length + Number(showFeatured)} PROJECTS</span></div>
    {showFeatured ? <article className="featured-project" id="fashionate"><a className="project-cover-button" href="#/professional/project/fashionate" aria-label="Read Fashionate case study"><Tilt><img className="fashionate-cover" src={assets.fashionate} width="1200" height="800" alt="Fashionate conceptual streetwear cover: Dress with intention" /></Tilt></a><div className="featured-copy"><p className="project-status"><span />IN PROGRESS</p><h2>Fashionate</h2><p>A local-first fashion discovery and styling MVP.</p><div className="featured-actions"><a className="button" href="#/professional/project/fashionate">Read the case study <ArrowUpRight size={19} /></a><a className="text-link" href={fashionate.url} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={17} /></a></div></div></article> : null}
    <div aria-live="polite"><ProjectRows items={visible} /></div>
  </section>
}
export function ProjectContent({ project, full = false }: { project: Project; full?: boolean }) {
  const Heading = full ? 'h1' : 'h2'
  return <div className="project-dialog-content"><p className="mono theme-accent">{project.number} / {project.category}{project.id === 'fashionate' ? ' / IN PROGRESS' : ''}</p><Heading id="project-dialog-title">{project.name}</Heading><ProjectOverview project={project} />{project.image ? <figure className="project-preview"><img src={project.image} width="1440" height="510" alt={project.imageAlt ?? project.name} loading="lazy" /><figcaption>Public gateway screenshot / December 2026</figcaption></figure> : null}<div className="stack-list" aria-label="Technology stack">{project.stack.map(item => <span key={item}>{item}</span>)}</div><h2 className="build-details-heading">Behind the build</h2><ul className="project-highlights">{project.highlights.map(item => <li key={item}>{item}</li>)}</ul>{project.note ? <p className="project-note">{project.note}</p> : null}<div className="project-destinations">{project.liveUrl ? <a className="button" href={project.liveUrl} target="_blank" rel="noopener noreferrer">Visit live site <ArrowUpRight size={20} /></a> : null}{project.url ? <a className="button" href={project.url} target="_blank" rel="noopener noreferrer">View on GitHub{project.sourcePrivate ? ' (private)' : ''} <ArrowUpRight size={20} /></a> : <a className="text-link" href="mailto:kalyanchalla44@gmail.com">Ask me about this project <ArrowUpRight size={18} /></a>}</div></div>
}
export function ProjectDialog({ project, onClose }: { project: Project; onClose: () => void }) { return <Modal titleId="project-dialog-title" onClose={onClose} className="project-modal"><ProjectContent project={project} /></Modal> }
export function CaseStudy({ project }: { project: Project }) { return <div className="project-case-scene project-scene" data-project={project.id}><ProjectBackdrop id={project.id} /><article className="project-case page-width"><a className="text-link" href="#/professional/projects"><ArrowRight className="back-arrow" size={17} />All projects</a><ProjectContent project={project} full /></article></div> }
