import WardrobeCaption from './WardrobeCaption'
import SneakerInspect from './SneakerInspect'
import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, BookOpen, List, Sparkles, Square, Volume2, VolumeX } from 'lucide-react'
import { chapters } from '../data/worlds'
import { useNarration } from '../hooks/useNarration'
import { usePageTurnSound } from '../hooks/usePageTurnSound'
import PageCorner from './PageCorner'
import { WorldNav } from './Worlds'

type Flip = { from: number; to: number; direction: 'forward' | 'backward' }
type PageSound = ReturnType<typeof usePageTurnSound>

function SoundButton({ sound }: { sound: PageSound }) {
  return <button className="icon-button page-sound-toggle" aria-label={sound.enabled ? 'Mute page-turn sound' : 'Enable page-turn sound'} title={sound.enabled ? 'Mute page-turn sound' : 'Enable page-turn sound'} aria-pressed={sound.enabled} disabled={!sound.supported} onClick={sound.toggle}>{sound.enabled ? <Volume2 size={18} /> : <VolumeX size={18} />}</button>
}

function TurningSheet({ flip, onFinish }: { flip: Flip; onFinish: () => void }) {
  const from = chapters[flip.from]
  const to = chapters[flip.to]
  return <div className={`turn-sheet turn-${flip.direction}`} aria-hidden="true" onAnimationEnd={event => { if (event.target === event.currentTarget) onFinish() }}>
    <div className="turn-sheet-front"><span className="book-meta">KALYAN, UNFILTERED</span><h2>{from.accent}</h2><p>{from.detail}</p><span className="turn-paper-rule" /></div>
    <div className="turn-sheet-back"><span className="book-meta">CHAPTER {String(flip.to + 1).padStart(2, '0')} / 07</span><h2>{to.title}</h2><p>{to.body}</p><span className="turn-paper-rule" /></div>
  </div>
}

export default function StoryReader() {
  const [chapter, setChapter] = useState(() => { try { const value = Number(sessionStorage.getItem('kc-story-chapter-v1')); return Number.isInteger(value) && value >= 0 && value < chapters.length ? value : 0 } catch { return 0 } })
  const [opened, setOpened] = useState(false)
  const [contents, setContents] = useState(false)
  const [flip, setFlip] = useState<Flip | null>(null)
  const locked = useRef(false)
  const fallback = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const book = useRef<HTMLDivElement>(null)
  const voice = useNarration()
  const sound = usePageTurnSound()
  const page = chapters[chapter]

  useEffect(() => () => clearTimeout(fallback.current), [])

  function save(next: number) {
    setChapter(next)
    try { sessionStorage.setItem('kc-story-chapter-v1', String(next)) } catch { /* Reading position is optional. */ }
  }
  function scrollToBook() { if (window.innerWidth <= 600) book.current?.scrollIntoView({ block: 'start', behavior: 'instant' }) }
  function finishTurn() { clearTimeout(fallback.current); locked.current = false; setFlip(null); scrollToBook() }
  function turn(next: number) {
    if (locked.current || next < 0 || next >= chapters.length) return
    setContents(false)
    if (next === chapter) return
    voice.stop()
    void sound.play()
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      locked.current = true
      setFlip({ from: chapter, to: next, direction: next > chapter ? 'forward' : 'backward' })
      fallback.current = setTimeout(finishTurn, 900)
    }
    save(next)
    if (!locked.current) requestAnimationFrame(scrollToBook)
  }
  function openBook(reset = false) { if (reset) save(0); setOpened(true); requestAnimationFrame(scrollToBook) }
  function closeBook() { voice.stop(); clearTimeout(fallback.current); locked.current = false; setFlip(null); setContents(false); setOpened(false); window.scrollTo({ top: 0, behavior: 'instant' }) }

  if (!opened) return <section className="story-cover-screen">
    <div className="book-cover-stage page-width">
      <article className="closed-book">
        <div className="closed-book-pages" aria-hidden="true" />
        <div className="closed-book-spine" aria-hidden="true">KK</div>
        <div className="closed-book-face">
          <p className="cover-edition">THE PERSONAL EDITION</p>
          <h1>Kalyan,{' '}<br /><em>Unfiltered</em></h1>
          <div className="cover-ornament" aria-hidden="true"><Sparkles size={34} /></div>
          <p className="cover-subtitle">The stories beyond the screen.</p>
          <p className="cover-author">KALYAN KUMAR REDDY CHALLA</p>
          <button className="cover-open" aria-label="Open Kalyan, Unfiltered" onClick={() => openBook()}><span>{chapter > 0 ? `Continue chapter ${String(chapter + 1).padStart(2, '0')}` : 'Open the book'}<ArrowRight size={19} /></span></button>
        </div>
      </article>
      <div className="cover-tools"><SoundButton sound={sound} />{chapter > 0 ? <button className="text-link" onClick={() => openBook(true)}>Start from chapter one</button> : <span>Seven chapters. A little of everything.</span>}</div>
    </div>
    <WorldNav current="storybook" />
  </section>

  return <section className="story-reader">
    <div className="book-spread page-width" ref={book} data-turning={flip?.direction ?? 'idle'}>
      <article className="book-page book-left">
        <p className="book-meta">CHAPTER {String(chapter + 1).padStart(2, '0')} / 07</p>
        <h1>{page.title.slice(0, page.title.lastIndexOf(' '))}{' '}<br /><span className="book-title-accent">{page.title.slice(page.title.lastIndexOf(' ') + 1)}</span></h1>
        <p className="book-body">{page.body}</p>
        <img key={page.image} src={page.image} width="1200" height="800" alt={page.imageAlt} />
        {chapter === 1 || chapter === 6 ? <><WardrobeCaption /><SneakerInspect theme="purple" /></> : null}
      </article>
      <article className="book-page book-right">
        <div className="book-toolbar"><button className="text-link" onClick={() => setContents(!contents)} aria-expanded={contents}><List size={17} />Chapter contents</button><SoundButton sound={sound} /><span>KALYAN'S FIELD NOTES</span></div>
        {contents ? <nav className="chapter-contents" aria-label="Chapter contents">{chapters.map((item, index) => <button key={item.title} disabled={!!flip} onClick={() => turn(index)} aria-current={chapter === index ? 'page' : undefined}><span>{String(index + 1).padStart(2, '0')}</span>{item.title}</button>)}</nav> : <div className="book-reading" aria-live="polite">
          <h2>{page.accent}</h2><p>{page.detail}</p><p className="book-footnote">{page.footnote}</p>
          <button className="text-link narration-button" disabled={!voice.supported} onClick={() => voice.read(`${page.title} ${page.body} ${page.detail}`)}>{voice.speaking ? <Square size={19} /> : <Volume2 size={21} />}{voice.speaking ? 'Stop reading' : 'Read this chapter aloud'}</button>
          {voice.error || !voice.supported ? <p className="speech-note" role="status">{voice.error || 'Voice playback is unavailable. You can read the full chapter here.'}</p> : null}
        </div>}
      </article>
      <PageCorner side="left" label={chapter === 0 ? 'Close book from bottom-left corner' : 'Turn to previous chapter from bottom-left corner'} disabled={!!flip} onTurn={() => chapter === 0 ? closeBook() : turn(chapter - 1)} />
      <PageCorner side="right" label={chapter === chapters.length - 1 ? 'Close book from bottom-right corner' : 'Turn to next chapter from bottom-right corner'} disabled={!!flip} onTurn={() => chapter === chapters.length - 1 ? closeBook() : turn(chapter + 1)} />
      {flip ? <TurningSheet flip={flip} onFinish={finishTurn} /> : null}
    </div>
    <div className="book-controls page-width">
      <button className="outline-button" disabled={chapter === 0 || !!flip} onClick={() => turn(chapter - 1)}><ArrowLeft size={18} />Previous chapter</button>
      <div className="chapter-progress"><div>{chapters.map((_, index) => <button key={index} className={chapter === index ? 'active' : ''} disabled={!!flip} aria-label={`Go to chapter ${index + 1}`} aria-current={chapter === index ? 'step' : undefined} onClick={() => turn(index)} />)}</div><span>{String(chapter + 1).padStart(2, '0')} / 07</span></div>
      {chapter === chapters.length - 1 ? <button className="button" onClick={closeBook} disabled={!!flip}>Close book<BookOpen size={18} /></button> : <button className="button" disabled={!!flip} onClick={() => turn(chapter + 1)}>Next chapter<ArrowRight size={18} /></button>}
    </div>
    <WorldNav current="storybook" />
  </section>
}
