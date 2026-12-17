import { StrictMode, useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { createRootRoute, createRoute, createRouter, Link, RouterProvider } from '@tanstack/react-router'
import {
  ArrowDown, ArrowRight, ArrowUp, ArrowUpRight, BriefcaseBusiness, Bug, Check,
  ClipboardCheck, Copy, Download, GraduationCap, Mail, MapPin, Menu, Rocket, X,
} from 'lucide-react'
import { Mascot, ProjectArt, Underline } from './Artwork'
import { Dialog, BugHunt } from './Dialog'
import { SkillIcon } from './SkillIcon'
import { email, linkedin, projects, skills } from './content'
import './style.css'

const sections = ['Home', 'Work', 'Experience', 'Skills']
const stats = [
  { icon: BriefcaseBusiness, value: '3', label: 'Years of experience' },
  { icon: ClipboardCheck, value: '850', label: 'Test cases executed' },
  { icon: Bug, value: '250', label: 'Bugs reported' },
  { icon: Rocket, value: '35', label: 'Releases supported' },
]

function Logo() {
  return <a className="logo" href="#home" aria-label="Mani, home">
    <img width="34" height="34" alt="" src={`${import.meta.env.BASE_URL}mark.svg`}/>Mani<span>.</span>
  </a>
}

function Header() {
  const [active, setActive] = useState('Home')
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const targets = [...sections, 'Contact'].map(name => ({
      name, element: document.getElementById(name.toLowerCase())!,
    }))
    function update() {
      const passed = targets.filter(({element}) => element.getBoundingClientRect().top <= window.innerHeight * 0.35)
      setActive(passed.at(-1)?.name ?? 'Home')
    }
    function dismissOutside(event: PointerEvent) {
      if (event.target instanceof Element && !event.target.closest('header')) setOpen(false)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    window.addEventListener('pointerdown', dismissOutside)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      window.removeEventListener('pointerdown', dismissOutside)
    }
  }, [])

  return (
    <header
      onKeyDown={e => {
        if (e.key === 'Escape' && open) {
          setOpen(false)
          menuButton.current?.focus()
        }
      }}
      onBlur={e => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false) }}
    >
      <div className="wrap bar" onClick={e => { if ((e.target as Element).closest('a')) setOpen(false) }}>
        <Logo />
        <button ref={menuButton} className="menu" aria-label={open ? 'Close menu' : 'Open menu'} aria-controls="navigation"
          aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
        <nav aria-label="Portfolio" id="navigation" className={open ? 'open' : ''}>
          {sections.map(name => (
            <a key={name} href={'#' + name.toLowerCase()} aria-current={active === name ? 'location' : undefined}>
              {name}
              {active === name && <Underline />}
            </a>
          ))}
        </nav>
        <a className="button dark" href="#contact">Let’s talk <ArrowUpRight size={19}/></a>
      </div>
    </header>
  )
}

function Hero() {
  const [playing, setPlaying] = useState(false)
  return (
    <section id="home" aria-label="Introduction">
      <div className="wrap hero">
        <div className="intro">
          <div className="hello"><span aria-hidden="true">👋</span> Hey, I’m</div>
          <h1>Manibharathi S<br/><span>Test <span className="job">Engineer<Underline /></span>.</span></h1>
          <p>I catch bugs before learners do. At Whizlabs, I test payments, subscriptions, and AI features across web and mobile apps.</p>
          <div className="actions">
            <a className="button primary" href="#work">View my work <ArrowDown size={19}/></a>
            <a className="button outline" download href={`${import.meta.env.BASE_URL}Manibharathi-S-Resume.pdf`}>Download CV <Download size={18}/></a>
          </div>
        </div>
        <Mascot onPlay={() => setPlaying(true)} />
      </div>
      <ul className="wrap stats">
        {stats.map(({icon: Icon, value, label}) => (
          <li key={label}>
            <div className="stat-icon"><Icon strokeWidth={1.8}/></div>
            <div><strong>{value}<span>+</span></strong>{label}</div>
          </li>
        ))}
      </ul>
      {playing && <Dialog onDismiss={() => setPlaying(false)}><BugHunt /></Dialog>}
    </section>
  )
}

function Work() {
  const { project } = indexRoute.useSearch()
  const navigate = indexRoute.useNavigate()
  const selected = projects.find(item => item.id === project)
  const next = projects[(projects.findIndex(item => item.id === project) + 1) % projects.length]
  return (
    <section id="work" className="wrap section">
      <h2>Selected work<span>.</span></h2>
      <div className="projects">
        {projects.map(item => (
          <Link key={item.id} to="/" search={{project: item.id}} resetScroll={false} className="project" aria-haspopup="dialog">
            <ProjectArt id={item.id}/>
            <h3>{item.title}<ArrowUpRight size={23}/></h3>
            <p>{item.summary}</p>
          </Link>
        ))}
      </div>
      {selected && <Dialog key={selected.id} onDismiss={() => navigate({search: {}, resetScroll:false, replace:true})}>
        <span className="eyebrow">Whizlabs · Test coverage</span>
        <h2 id="dialog-title">{selected.title}<span>.</span></h2>
        <p>{selected.intro}</p>
        <ul className="tags">{selected.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
        {selected.checks.map(([label, text]) => <div className="check" key={label}>
          <Check size={20}/><div><strong>{label}</strong><p>{text}</p></div>
        </div>)}
        <Link to="/" search={{project:next.id}} replace resetScroll={false} className="next">
          Next example <ArrowRight size={18}/>
        </Link>
      </Dialog>}
    </section>
  )
}

function Experience() {
  return <section id="experience" className="wrap section split">
    <h2>Experience<span>.</span></h2>
    <div>
      <div className="eyebrow">Nov 2023 — Present</div>
      <h3>Test Engineer at Whizlabs</h3>
      <p>I work with product and development teams on an EdTech platform. I review requirements, write test cases, support user acceptance testing, and check releases in production.</p>
      <ul className="highlights">
        <li>Promoted from Junior Software Tester within four months.</li>
        <li>Found 45+ gaps and edge cases in requirements before development began.</li>
        <li>Tested 15+ modules, including subscriptions, user accounts, and admin tools.</li>
        <li>Retested and closed 90% of my assigned defects within the planned cycle.</li>
      </ul>
      <div className="education">
        <GraduationCap size={26}/>
        <div><strong>Bachelor’s in Computer Applications</strong><p>Arulmigu Palaniandavar College of Arts and Culture, Palani<br/>2019 — 2022</p></div>
      </div>
    </div>
  </section>
}

function Skills() {
  return (
    <section id="skills" className="wrap section" aria-labelledby="skills-title">
      <h2 id="skills-title">Skills & tools<span>.</span></h2>
      <div className="skill-grid">
        {skills.map(({ icon, title, items }) => (
          <div className="skill-group" data-icon={icon} key={icon}>
            <h3><SkillIcon name={icon} />{title}</h3>
            <ul>
              {items.map(item => (
                <li key={item}><Check aria-hidden="true" size={17} strokeWidth={2.5} />{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

function Contact() {
  const [status, setStatus] = useState('')
  useEffect(() => {
    if (!status) return
    const timer = window.setTimeout(() => setStatus(''), 3500)
    return () => clearTimeout(timer)
  }, [status])
  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setStatus('Copied!')
    } catch {
      setStatus('Select the email to copy it manually.')
    }
  }
  return (
    <footer id="contact">
      <div className="wrap">
        <h2>Let’s talk<span>.</span></h2>
        <div className="contact-links">
          <div className="email">
            <a href={'mailto:' + email}><Mail size={20}/>{email}</a>
            <button onClick={copy} aria-label="Copy email address">{status === 'Copied!' ? <Check size={18}/> : <Copy size={18}/>}</button>
            <span role="status">{status}</span>
          </div>
          <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={20}/></a>
        </div>
        <div className="bottom">
          <span>© {new Date().getFullYear()} Manibharathi S</span>
          <span><MapPin size={17}/> Coimbatore, India</span>
          <a href="#home">Back to top <ArrowUp size={18}/></a>
        </div>
      </div>
    </footer>
  )
}

function Portfolio() {
  return <>
    <Header />
    <main><Hero /><Work /><Experience /><Skills /></main>
    <Contact />
  </>
}

const rootRoute = createRootRoute()
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  validateSearch: (search): {project?: string} =>
    typeof search.project === 'string' ? {project: search.project} : {},
  component: Portfolio,
})
const router = createRouter({
  routeTree: rootRoute.addChildren([indexRoute]),
  basepath: import.meta.env.BASE_URL,
})

declare module '@tanstack/react-router' {
  interface Register { router: typeof router }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode><RouterProvider router={router}/></StrictMode>,
)
