import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowRight, Blocks, Braces, Bug, Check, Cloud, Code, Database, FileCode, Globe, Layers, MousePointer2, Repeat2, Rocket, X } from 'lucide-react'

export function Dialog({ children, onDismiss }: {children: ReactNode, onDismiss: () => void}) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])
  return (
    <dialog ref={ref} aria-labelledby="dialog-title" onCancel={onDismiss}
      onClick={event => { if (event.target === ref.current) onDismiss() }}>
      <div className="dialog-body">
        <button className="close" aria-label="Close" onClick={onDismiss}><X /></button>
        {children}
      </div>
    </dialog>
  )
}

const decoys = [Cloud, Braces, Code, Rocket, Globe, Repeat2, MousePointer2, Blocks, FileCode, Database, Layers, Check]
const goal = 5

function nextTarget(previous: number) {
  const offset = 1 + Math.floor(Math.random() * (decoys.length - 1))
  return (previous + offset) % decoys.length
}

export function BugHunt() {
  const [target, setTarget] = useState(() => Math.floor(Math.random() * decoys.length))
  const [score, setScore] = useState(0)
  const [missed, setMissed] = useState<number | null>(null)
  const [misses, setMisses] = useState(0)
  const finished = score === goal

  function pick(index: number) {
    if (index !== target) {
      setMissed(index)
      setMisses(misses + 1)
      return
    }
    setScore(score + 1)
    setMissed(null)
    setTarget(nextTarget(target))
  }

  return (
    <div className="hunt">
      <span className="eyebrow">Mini game</span>
      <h2 id="dialog-title">Bug hunt<span>.</span></h2>
      <p role="status">{finished
        ? `All clear! You caught all five bugs with ${misses} ${misses === 1 ? 'miss' : 'misses'}.`
        : `Find the bug in the grid. ${score} of ${goal} caught.`}</p>
      {finished ? <div className="winner">
        <img src={`${import.meta.env.BASE_URL}bug.webp`} width="170" alt="The bug detective" />
        <button autoFocus className="button primary" onClick={() => { setScore(0); setMisses(0) }}>
          Play again <ArrowRight size={18} />
        </button>
      </div> : <div className="board">
        {decoys.map((Icon, index) => (
          <button key={index} onClick={() => pick(index)}
            aria-label={index === target ? 'Catch bug' : 'Tool'}
            className={index === missed ? 'miss' : ''}>
            {index === target ? <Bug/> : index === missed ? <X/> : <Icon/>}
          </button>
        ))}
      </div>}
    </div>
  )
}
