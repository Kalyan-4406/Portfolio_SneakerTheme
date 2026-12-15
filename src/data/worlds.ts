import { assets } from './assets'

export const themes = [
  { id: 'university', name: 'University Blue', colour: '#84b8e4', shoe: assets.university, silhouette: 'The retro high-top' },
  { id: 'chicago', name: 'Chicago', colour: '#c42a27', shoe: assets.sneaker, silhouette: 'The court original' },
  { id: 'purple', name: 'Court Purple', colour: '#8660bd', shoe: assets.purple, silhouette: 'The skate low-top' },
  { id: 'volt', name: 'Volt', colour: '#b7f34b', shoe: assets.volt, silhouette: 'The air runner' },
  { id: 'panda', name: 'Panda', colour: '#252525', shoe: assets.panda, silhouette: 'The everyday court shoe' },
] as const
export type ThemeId = typeof themes[number]['id']
export const worlds = [
  { id: 'storybook', number: '01', name: 'The Storybook', short: 'Storybook', subtitle: 'Romance, one chapter at a time.', description: 'A romantic at heart. A chapter away from the everyday.', theme: 'purple', image: assets.storybook, topic: 'stories' },
  { id: 'toonverse', number: '02', name: 'Alien Signal', short: 'Alien Signal', subtitle: 'Good company. Playful energy.', description: 'The inside jokes, the teasing, and my favourite people.', theme: 'volt', image: assets.volt, topic: 'friends' },
  { id: 'ai-lab', number: '03', name: 'The AI Lab', short: 'AI Lab', subtitle: 'Curiosity, made useful.', description: 'A closer look at the inputs, decisions, and evidence behind my work.', theme: 'university', image: assets.university, topic: 'developer' },
  { id: 'robotics', number: '04', name: 'The Workbench', short: 'Workbench', subtitle: 'Small boards. Real systems.', description: 'Embedded code, physical controls, and a little hands-on curiosity.', theme: 'panda', image: assets.panda, topic: 'developer' },
  { id: 'food', number: '05', name: 'Home Plate', short: 'Home Plate', subtitle: 'Comfort food, always.', description: 'Ragi sangati, naatu kodi, and always room for something sweet.', theme: 'chicago', image: assets.meal, topic: 'food' },
  { id: 'projects', number: '06', name: 'The Rotation', short: 'The Rotation', subtitle: 'Fashion with intention.', description: 'Good fits. Great kicks. And the project bringing them together.', theme: 'panda', image: assets.panda, topic: 'style' },
  { id: 'courtside', number: '07', name: 'Courts & Cinema', short: 'Courts & Cinema', subtitle: 'Big screens. Good rallies.', description: 'Badminton, volleyball, and Telugu movies the way they deserve to be seen.', theme: 'chicago', image: assets.badminton, topic: 'court' },
] as const
export type World = typeof worlds[number]
export const getWorld = (id: string) => worlds.find(world => world.id === id) ?? worlds[0]
export const chapters = [
  { image: assets.avatar, imageAlt: 'An illustrated avatar introducing Kalyan', title: 'THE STORY SO FAR.', accent: 'A LITTLE ABOUT ME.', body: 'I’m Kalyan Kumar Reddy Challa, a computer science undergrad at Amrita Vishwa Vidyapeetham in Ettimadai, Tamil Nadu.', detail: 'I spend a lot of time building things. But the books, the games, the friends, and the little rituals are part of the story too.', footnote: 'B.Tech · Computer Science Engineering · 2023–2027' },
  { image: assets.storybook, imageAlt: 'An open book, a purple sneaker, and romantic paper keepsakes', title: 'ONE MORE CHAPTER.', accent: 'A ROMANTIC AT HEART.', body: 'Give me a romantic novel and I’ll happily lose track of time. U n Me… It’s Complicated and Until Love Sets Us Apart are exactly my kind of stories.', detail: 'A little complicated, a little emotional, and always a reason to turn the next page. These are the little things that make my world feel like mine.', footnote: 'On the shelf: romantic novels, complicated feelings, and one more chapter.' },
  { image: assets.friends, imageAlt: 'An illustration of college friends laughing together on a campus bench', title: 'MY FAVOURITE PEOPLE.', accent: 'GOOD COMPANY.', body: 'I love spending time with my friends—and yes, teasing them is part of the deal. The inside jokes and unplanned hangouts are what I look forward to.', detail: 'A match, a movie, a meal, or absolutely nothing planned. The people make the memory.', footnote: 'A little teasing. A lot of time together.' },
  { image: assets.meal, imageAlt: 'Ragi sangati with naatu kodi curry on a traditional steel thali', title: 'HOME ON A PLATE.', accent: 'COMFORT, ON REPEAT.', body: 'Ragi sangati with naatu kodi is my comfort-food pick. And there’s always room for ice cream afterwards.', detail: 'A proper meal, something sweet, and good company. That’s a pretty great day.', footnote: 'The savoury favourite, followed by something sweet.' },
  { image: assets.badminton, imageAlt: 'Badminton rackets and feather shuttlecocks on an indoor court', title: 'SEE YOU ON COURT.', accent: 'ONE MORE RALLY.', body: 'Badminton or volleyball? I’m in for both. I love a good rally, a little friendly competition, and being completely in the moment.', detail: 'Away from the keyboard, I make time for the court. Some of the best plans start with: shall we play?', footnote: 'Badminton · Volleyball · A bit of friendly competition' },
  { image: assets.cinema, imageAlt: 'A cinema with burgundy seats, a glowing screen, and popcorn', title: 'THE BIG SCREEN.', accent: 'FIRST, THE THEATRE.', body: 'I love watching movies in a theatre—especially Telugu movies. The screen, the sound, and the energy in the room make it an experience.', detail: 'Bring the friends, find the seats, and let the story take over. Some evenings are made for the movies.', footnote: 'Telugu cinema, experienced together.' },
  { image: assets.style, imageAlt: 'A coordinated outfit with an overshirt, trousers, sneakers, and accessories', title: 'DRESS WITH INTENTION.', accent: 'MY KIND OF ROTATION.', body: 'I love sneakers and fashion. A good pair of kicks is usually the starting point, and the rest of the fit tells the story.', detail: 'That interest is becoming Fashionate: my ongoing local-first fashion discovery and styling app. It brings my love of building and personal style into the same project.', footnote: 'Fashionate · In progress · Good fits, thoughtfully put together' },
]

export const pipelines: Record<string, string[]> = {
  santaverse: ['Approved members & rules', 'Automatic / manual pairing', 'Atomic draw validation', 'Private gifts & celebration'],
  vaakmitra: ['Audio sample', 'Quality checks', 'Bounded assessment', 'PASS / RETRY / UNSCORABLE'],
  immunograph: ['Research inputs', 'Typed Zod contracts', 'Configured tools', 'Provenance & exports'],
  'living-docs': ['AST impact report', 'Jinja2 compiler', 'RabbitMQ worker', 'Versioned documents'],
  'smart-trolley': ['RC522 RFID / SPI', 'STM32 controller', 'Local price table', 'LCD / I2C + buzzer'],
  fashionate: ['Clothing & preferences', 'Colour / optional AI', 'Budget-aware styling', 'Three outfit suggestions'],
}
