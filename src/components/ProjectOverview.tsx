import type { Project } from '../data/portfolio'
import { projectDetails } from '../data/projectDetails'

export default function ProjectOverview({ project }: { project: Project }) {
  const details = projectDetails[project.id]
  return <div className="project-overview">
    <p className="dialog-overview">{project.overview}</p>
    {details ? <dl className="project-context">
      <div><dt>The problem</dt><dd>{details.problem}</dd></div>
      <div><dt>How it works</dt><dd>{details.workflow}</dd></div>
      <div><dt>What it produces</dt><dd>{details.result}</dd></div>
    </dl> : null}
  </div>
}
