import { useId, useState } from 'react'
import { RotateCcw } from 'lucide-react'
import type { ThemeId } from '../data/worlds'
import { Modal } from './Primitives'
import SneakerViewer from './SneakerViewer'
import WardrobeCaption from './WardrobeCaption'

export default function SneakerInspect({ theme }: { theme: ThemeId }) {
  const [open, setOpen] = useState(false)
  const id = useId()
  return <><button className="text-link sneaker-inspect" onClick={() => setOpen(true)}><RotateCcw size={14} />360° sneaker view</button>{open ? <Modal titleId={id} onClose={() => setOpen(false)} className="sneaker-inspect-modal"><h2 id={id}>KK ORIGINALS</h2><SneakerViewer theme={theme} initiallyActive /><WardrobeCaption /></Modal> : null}</>
}
