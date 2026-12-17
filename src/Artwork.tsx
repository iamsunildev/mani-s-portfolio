import { Check, CircleCheck, Sparkles, Smartphone, Wifi } from 'lucide-react'
import type { projects } from './content'

export function Mascot({ onPlay }: { onPlay: () => void }) {
  return (
    <button className="mascot" onClick={onPlay} aria-label="Catch me! Play the bug hunt game" aria-haspopup="dialog">
      <img src={`${import.meta.env.BASE_URL}bug.webp`} fetchPriority="high" width="1254" height="1254" alt="" />
      <span className="catch">Catch me!
        <svg viewBox="0 0 92 58" fill="none" aria-hidden="true">
          <path d="M86 4Q86 47 14 38M29 23Q16 33 8 37Q14 43 25 53" />
        </svg>
      </span>
      <svg className="rays" viewBox="0 0 54 52" aria-hidden="true">
        <path d="M35 27 14 10M25 42 5 38M49 18 45 3"/>
      </svg>
      <svg className="star star-one" viewBox="0 0 40 46" aria-hidden="true">
        <path d="M20 0C23 16 24 19 40 23C24 25 23 29 20 46 17 30 15 26 0 23 16 19 17 16 20 0Z"/>
      </svg>
      <svg className="star star-two" viewBox="0 0 40 46" aria-hidden="true">
        <path d="M20 0C23 16 24 19 40 23C24 25 23 29 20 46 17 30 15 26 0 23 16 19 17 16 20 0Z"/>
      </svg>
      <svg className="trail" viewBox="0 0 244 126" fill="none" aria-hidden="true">
        <path d="M242 12C170 5 78 98 140 100 189 102 174 1 66 67 45 80 22 101 0 102"/>
      </svg>
    </button>
  )
}

export function Underline() {
  return <svg className="underline" viewBox="0 0 314 23" fill="currentColor" preserveAspectRatio="none" aria-hidden="true">
    <path d="M2 17C59 2 242-8 311 11Q317 15 308 15C212 5 110 10 5 22Q-2 23 2 17Z"/>
  </svg>
}

export function ProjectArt({ id }: { id: typeof projects[number]['id'] }) {
  return <div className={'art ' + id} aria-hidden="true">
    {id === 'payments' && <>
      <div className="card-face">
        <i/><span>•••• &nbsp; •••• &nbsp; •••• &nbsp; 4242</span>
        <b/>
      </div>
      <span className="paid"><CircleCheck size={20}/> Paid</span>
    </>}
    {id === 'mobile' && <>
      <div className="device"><Wifi size={12}/><Smartphone size={32}/><strong>Mobile test</strong>
        <span><Check size={14}/> Android</span><span><Check size={14}/> iOS</span>
      </div>
      <span className="passed"><Check size={38} strokeWidth={3} /></span>
    </>}
    {id === 'ai' && <>
      <div className="message"><Sparkles size={29} fill="currentColor"/><i/><i/><i/></div>
      <div className="typing">•••</div>
    </>}
  </div>
}
