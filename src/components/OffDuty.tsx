import { assets } from '../data/assets'
import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { topics } from '../data/portfolio'
import type { TopicId } from '../data/portfolio'
import { SectionLabel, Tilt } from './Primitives'

const personalTopics = topics.filter(topic => !['intro', 'developer'].includes(topic.id))

export default function OffDuty({ onMeetAvatar }: { onMeetAvatar: (id: TopicId) => void }) {
  const [topicId, setTopicId] = useState<TopicId>('style')
  const topic = topics.find(item => item.id === topicId)!
  return <section id="off-duty" className="off-duty section-space">
    <div className="page-width">
      <SectionLabel number="03">OFF THE CLOCK</SectionLabel>
      <h2>SAME PERSON. <span className="red italic">DIFFERENT LACES.</span></h2>
      <div className="off-duty-layout">
        <Tilt className="off-duty-portrait"><div className="portrait-disc" aria-hidden="true" /><img src={assets.avatar} width="800" height="731" alt="Kalyan’s illustrated 3D avatar in a red streetwear jacket" loading="lazy" /><span className="portrait-signature" aria-hidden="true">kc.</span></Tilt>
        <div className="off-duty-copy">
          <div className="topic-tabs" role="group" aria-label="Explore personal interests">{personalTopics.map(item => <button key={item.id} aria-pressed={topicId === item.id} onClick={() => setTopicId(item.id)}>{item.label}</button>)}</div>
          <div className="topic-content" aria-live="polite" aria-atomic="true" key={topic.id}><p className="topic-accent mono">{topic.accent}</p><h3>{topic.heading}</h3><p>{topic.body}</p><p className="topic-detail">{topic.detail}</p></div>
          <button className="text-link" onClick={() => onMeetAvatar(topic.id)}>Explore my off-duty side <ArrowUpRight size={20} /></button>
        </div>
      </div>
      <p className="interests-ticker">ROMANTIC NOVELS <span>/</span> BADMINTON <span>/</span> VOLLEYBALL <span>/</span> TELUGU CINEMA <span>/</span> RAGI SANGATI <span>/</span> ICE CREAM <span>/</span> FRIENDS</p>
    </div>
  </section>
}
