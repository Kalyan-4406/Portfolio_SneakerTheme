import { useEffect, useState } from 'react'
import type { TopicId } from './data/portfolio'
import { fashionate, projects } from './data/portfolio'
import { getWorld, themes } from './data/worlds'
import type { ThemeId, World } from './data/worlds'
import { useRoute } from './hooks/useRoute'
import { useSoundtrack } from './hooks/useSoundtrack'
import type { SoundtrackState } from './hooks/useSoundtrack'
import Header, { Footer } from './components/Header'
import Hero from './components/Hero'
import Work, { CaseStudy, ProjectRows } from './components/Work'
import About from './components/About'
import AvatarGuide from './components/AvatarGuide'
import Contact from './components/Contact'
import Soundtrack from './components/Soundtrack'
import { WorldHub } from './components/Worlds'
import StoryReader from './components/StoryReader'
import { AlienWorld, CourtsWorld, FoodWorld } from './components/PersonalScenes'
import { LabWorld, RotationWorld, WorkbenchWorld } from './components/ProjectLab'

function Content({ route, theme, world, reader, sound }: { route: string; theme: ThemeId; world: World; reader: boolean; sound: SoundtrackState }) {
  const [avatar, setAvatar] = useState<TopicId | null>(null)
  let page
  if (route === '/professional/overview') page = <><Hero theme={theme} onMeetAvatar={() => setAvatar('intro')} /><section className="selected-work page-width"><div className="selected-heading"><h2>SELECTED WORK</h2><span /></div><ProjectRows items={[{ ...fashionate, summary: 'Local-first fashion styling' }, ...projects.filter(project => ['santaverse', 'living-docs'].includes(project.id))]} /></section><a className="creative-bridge page-width" href="#/creative/storybook"><span>THERE’S MORE TO THE ROTATION.</span><strong>Step off the clock. <span>Explore seven worlds.</span></strong><span>Explore →</span></a></>
  else if (route === '/professional/projects') page = <Work />
  else if (route === '/professional/about') page = <><About /><div className="about-world-link page-width"><a className="button" href="#/creative/storybook">The person off the clock ↗</a><button className="text-link" onClick={() => setAvatar('intro')}>Let my avatar introduce me ↗</button></div></>
  else if (route === '/professional/contact') page = <Contact />
  else if (route.startsWith('/professional/project/')) { const project = [fashionate, ...projects].find(item => item.id === route.split('/')[3]); page = project ? <CaseStudy project={project} /> : <NotFound /> }
  else if (route.startsWith('/creative')) {
    if (!reader) page = <WorldHub world={world} onAvatar={setAvatar} />
    else if (world.id === 'storybook') page = <StoryReader />
    else if (world.id === 'toonverse') page = <AlienWorld sound={sound} />
    else if (world.id === 'ai-lab') page = <LabWorld />
    else if (world.id === 'robotics') page = <WorkbenchWorld />
    else if (world.id === 'food') page = <FoodWorld />
    else if (world.id === 'projects') page = <RotationWorld />
    else page = <CourtsWorld />
  } else page = <NotFound />
  return <>{page}{avatar ? <AvatarGuide initialTopic={avatar} onClose={() => setAvatar(null)} /> : null}</>
}
function NotFound() { return <section className="page-width not-found"><h1>THIS PAIR WENT MISSING.</h1><a className="button" href="#/professional/overview">Back to the studio ↗</a></section> }

export default function App() {
  const route = useRoute()
  const [theme, setTheme] = useState<ThemeId>(() => { try { const stored = localStorage.getItem('kc-colourway-v1'); return themes.find(item => item.id === stored)?.id ?? 'university' } catch { return 'university' } })
  const [soundOpen, setSoundOpen] = useState(false)
  const sound = useSoundtrack()
  const creative = route.startsWith('/creative')
  const reader = creative && route.endsWith('/read')
  const world = getWorld(route.split('/')[2] ?? 'storybook')
  const currentTheme = creative ? world.theme : theme
  useEffect(() => {
    if (!window.location.hash) history.replaceState(null, '', `${location.pathname}${location.search}#/professional/overview`)
    window.scrollTo({ top: 0, behavior: 'instant' })
    document.title = `${creative ? world.name : route.includes('/project/') ? [fashionate, ...projects].find(item => item.id === route.split('/')[3])?.name ?? 'Project' : route.split('/')[2]?.replace(/^./, value => value.toUpperCase()) ?? 'Overview'} — Kalyan Challa`
  }, [route, creative, world.name])
  function chooseTheme(id: ThemeId) { setTheme(id); try { localStorage.setItem('kc-colourway-v1', id) } catch { /* Browser storage is optional. */ } }
  return <div id="top" className={`app-shell ${creative ? 'is-creative' : 'is-studio'} ${creative && !reader ? 'is-hub' : ''} ${reader ? 'is-reader' : ''}`} data-theme={currentTheme} data-page={route.startsWith('/professional/project/') ? 'project' : route.split('/')[2]}>
    <a className="skip-link" href="#main" onClick={event => { event.preventDefault(); document.getElementById('main')?.focus() }}>Skip to content</a>
    <Header route={route} theme={theme} onTheme={chooseTheme} world={world} reader={reader} playing={sound.playing} soundOpen={soundOpen} onSound={() => setSoundOpen(!soundOpen)} />
    {soundOpen ? <div className="sound-popover page-width"><Soundtrack sound={sound} compact onClose={() => setSoundOpen(false)} /></div> : null}
    <main id="main" tabIndex={-1}><Content key={route} route={route} theme={theme} world={world} reader={reader} sound={sound} /></main>
    {!creative && route !== '/professional/contact' ? <Footer /> : null}
  </div>
}
