import { useState } from 'react'
import type { Project, TopicId } from './data/portfolio'
import Header from './components/Header'
import Hero from './components/Hero'
import Work, { ProjectDialog } from './components/Work'
import About from './components/About'
import OffDuty from './components/OffDuty'
import AvatarGuide from './components/AvatarGuide'
import Contact from './components/Contact'

export default function App() {
  const [avatarTopic, setAvatarTopic] = useState<TopicId | null>(null)
  const [project, setProject] = useState<Project | null>(null)
  return <div id="top">
    <a className="skip-link" href="#main">Skip to content</a>
    <Header />
    <main id="main"><Hero onMeetAvatar={setAvatarTopic} /><Work onProject={setProject} /><About /><OffDuty onMeetAvatar={setAvatarTopic} /><Contact /></main>
    {avatarTopic ? <AvatarGuide initialTopic={avatarTopic} onClose={() => setAvatarTopic(null)} /> : null}
    {project ? <ProjectDialog project={project} onClose={() => setProject(null)} /> : null}
  </div>
}
