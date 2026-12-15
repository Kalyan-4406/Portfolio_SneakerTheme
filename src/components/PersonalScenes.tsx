import WardrobeCaption from './WardrobeCaption'
import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { assets } from '../data/assets'
import { Tilt } from './Primitives'
import SneakerViewer from './SneakerViewer'
import SneakerInspect from './SneakerInspect'
import Soundtrack from './Soundtrack'
import type { SoundtrackState } from './Soundtrack'
import { WorldNav } from './Worlds'

const powerModes = [
  { name: 'Speed', title: 'ALWAYS UP FOR A PLAN.', text: 'A badminton rally, a movie plan, or an unplanned hangout. Let’s go.' },
  { name: 'Strength', title: 'GOOD PEOPLE. STRONG TEAM.', text: 'My friends, a volleyball court, and a bit of friendly competition.' },
  { name: 'Focus', title: 'IN THE MOMENT.', text: 'Building something, reading a novel, or getting completely caught up in a film.' },
  { name: 'Chill', title: 'THE SMALL THINGS.', text: 'Ice cream, a good conversation, and absolutely nothing scheduled.' },
]
const banter = ['Teasing my friends is a love language.', 'One more game. Then we’ll actually leave.', 'The group chat made plans. We made memories.', 'Good company turns an ordinary evening into a story.']

export function AlienWorld({ sound }: { sound: SoundtrackState }) {
  const [mode, setMode] = useState(2)
  const [quote, setQuote] = useState(0)
  return <section className="alien-world"><div className="alien-layout page-width"><div className="alien-copy"><h1>BIG ENERGY.<br /><span className="theme-accent italic">BETTER COMPANY.</span></h1><p>Time with my friends. A little teasing. The kind of moments that turn into inside jokes.</p><blockquote key={quote}>{banter[quote]}</blockquote><button className="text-link" onClick={() => setQuote((quote + 1) % banter.length)}>Shuffle the banter <ArrowUpRight size={18} /></button></div><div className="alien-art"><Tilt><div className={`signal-ring power-${mode}`} aria-hidden="true" /><SneakerViewer theme="volt" posterClassName="alien-shoe" /><WardrobeCaption /></Tilt><div className="power-buttons" role="group" aria-label="Power modes">{powerModes.map((power, index) => <button key={power.name} aria-pressed={index === mode} onClick={() => setMode(index)}><span>0{index + 1}</span>{power.name}</button>)}</div><div className="power-message" aria-live="polite"><h2>{powerModes[mode].title}</h2><p>{powerModes[mode].text}</p></div></div></div><div className="page-width"><Soundtrack sound={sound} /></div><WorldNav current="toonverse" /></section>
}
export function FoodWorld() {
  const [sweet, setSweet] = useState(false)
  return <section className="food-world"><div className="food-hero page-width"><div><h1>GOOD FOOD.<br /><span className="theme-accent italic">GREAT MOOD.</span></h1><p>Ragi sangati with naatu kodi.<br />And always room for ice cream.</p><span className="food-caption">THE COMFORT ROTATION</span></div><Tilt className="food-photo"><img src={sweet ? assets.icecream : assets.meal} width="1200" height="800" alt={sweet ? 'A bowl of vanilla and strawberry ice cream' : 'Ragi sangati millet ball with naatu kodi country-chicken curry'} /></Tilt></div><div className="food-details page-width"><div className="dish-tabs" role="group" aria-label="Comfort food choices"><button aria-pressed={!sweet} onClick={() => setSweet(false)}>01 <span>THE COMFORT MEAL</span><ArrowUpRight size={19} /></button><button aria-pressed={sweet} onClick={() => setSweet(true)}>02 <span>SOMETHING SWEET</span><ArrowUpRight size={19} /></button></div><div aria-live="polite"><h2>{sweet ? 'Always room for ice cream.' : 'Ragi sangati + naatu kodi'}</h2><p>{sweet ? 'Something cold, something sweet, and a very good reason to stay a little longer.' : 'A proper meal, something sweet, and good company. That’s a pretty great day.'}</p></div><Tilt className="food-shoe-frame"><img className="food-sneaker" src={assets.sneaker} width="1200" height="800" alt="KK red and ivory high-top sneaker" /><WardrobeCaption /><SneakerInspect theme="chicago" /></Tilt></div><WorldNav current="food" /></section>
}
export function CourtsWorld() {
  const [cinema, setCinema] = useState(false)
  const [sport, setSport] = useState('Badminton')
  return <section className="courts-world"><div className="page-width"><div className="scene-tabs" role="group" aria-label="Court or cinema"><button aria-pressed={!cinema} onClick={() => setCinema(false)}>Courtside</button><button aria-pressed={cinema} onClick={() => setCinema(true)}>The big screen</button></div><div className="courts-layout"><div><h1>{cinema ? 'FIRST, THE' : 'ONE MORE'}<br /><span className="theme-accent italic">{cinema ? 'BIG SCREEN.' : 'RALLY.'}</span></h1><p>{cinema ? 'Telugu movies, in a theatre. The screen, the sound, and the energy of watching a story with a room full of people.' : 'Badminton or volleyball? I’m in for both. A good rally, friendly competition, and being completely in the moment.'}</p>{cinema ? <p className="court-note">Even better when the friends come along.</p> : <><div className="scene-tabs" role="group" aria-label="Favourite sports">{['Badminton', 'Volleyball'].map(item => <button key={item} aria-pressed={sport === item} onClick={() => setSport(item)}>{item}</button>)}</div><p className="court-note" aria-live="polite">{sport === 'Badminton' ? 'A little footwork. A little focus. See you at the next rally.' : 'Good communication, a good team, and one more point.'}</p></>}</div><Tilt className="courts-art"><img key={cinema ? 'cinema' : sport} src={cinema ? assets.cinema : sport === 'Badminton' ? assets.badminton : assets.volleyball} width="1200" height="800" alt={cinema ? 'A movie theatre with burgundy seats, a glowing screen, and popcorn' : sport === 'Badminton' ? 'Badminton rackets and feather shuttlecocks on an indoor court' : 'A volleyball and net on an indoor court'} /></Tilt></div></div><WorldNav current="courtside" /></section>
}
