import { useEffect, useRef, useState } from 'react'
import * as c from './content.js'
import SkillPit from './components/SkillPit.jsx'
import previews from './components/Previews.jsx'

const { me } = c
const asset = (file) => import.meta.env.BASE_URL + encodeURI(file)

const Title = ({ as: T = 'h2', parts, className = 'title' }) => (
  <T className={className}>{parts[0]} <em>{parts[1]}</em></T>
)
const Out = ({ href, children }) => (
  <a href={href} className="link" target="_blank" rel="noreferrer">{children} <span aria-hidden="true">↗</span></a>
)

function Header() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-30% 0px -65% 0px' },
    )
    document.querySelectorAll('main > [id]').forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])
  const links = c.nav.map((n) => {
    const id = n.toLowerCase()
    return (
      <a key={n} href={`#${id}`} onClick={() => setOpen(false)} aria-current={active === id ? 'true' : undefined}
        className={`rounded-full px-3.5 py-2.5 font-medium transition-colors hover:text-accent ${active === id ? 'text-accent' : 'text-ink'}`}>{n}</a>
    )
  })
  return (
    <header className="sticky top-0 z-20 border-b border-line/70 bg-paper" onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      <div className="wrap flex h-[72px] items-center justify-between">
        <a href="#top" className="text-lg font-bold tracking-tight">Janhavi<span className="text-accent">.</span></a>
        <nav aria-label="Main" className="-mr-3.5 hidden text-[15px] md:flex">{links}</nav>
        <button className="small-btn md:hidden" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
      </div>
      {open && <nav id="menu" aria-label="Mobile" className="wrap absolute inset-x-0 grid border-b border-line bg-paper pb-4 md:hidden">{links}</nav>}
    </header>
  )
}

function ProfileCard() {
  const card = useRef(null)
  const tilt = (e) => {
    if (e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const r = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    card.current.style.transform = `rotateY(${x * 9}deg) rotateX(${y * -9}deg)`
  }
  return (
    <div className="relative mx-auto w-full max-w-[440px] px-2 py-10 [perspective:1000px]" onPointerMove={tilt} onPointerLeave={() => { card.current.style.transform = '' }}>
      <div className="absolute inset-x-8 inset-y-4 rotate-6 rounded-[36px] bg-tint" />
      <div ref={card} className="relative overflow-hidden rounded-[32px] border border-line bg-white transition-transform duration-300 ease-out">
        <img src={asset(me.portrait)} width="785" height="919" alt={`Portrait of ${me.name}`} className="h-auto w-full" />
        <p className="px-7 pb-9 pt-5 text-center font-sign text-5xl text-accent" aria-hidden="true">{me.name}</p>
      </div>
      <div className="float-a absolute -left-1 top-4 rounded-full bg-ink px-5 py-2.5 font-semibold text-white sm:-left-5">SQL</div>
      <div className="float-b absolute -right-1 bottom-28 rounded-full bg-accent px-5 py-2.5 font-semibold text-white sm:-right-5">Python</div>
      <div className="float-a absolute bottom-5 left-8 rounded-full border border-line bg-white px-5 py-2.5 font-semibold">Power BI</div>
    </div>
  )
}

function CopyEmail() {
  const [done, setDone] = useState(false)
  const copy = () => navigator.clipboard?.writeText(me.email).then(() => {
    setDone(true)
    setTimeout(() => setDone(false), 2000)
  }, () => {})
  return <button className="btn ghost" onClick={copy}><span aria-live="polite">{done ? 'Copied' : 'Copy email'}</span></button>
}

const Entry = ({ title, sub, right }) => (
  <li className="flex items-baseline justify-between gap-6 border-b border-line py-3.5">
    <span>
      <span className="font-medium">{title}</span>
      {sub && <span className="block text-sm text-soft">{sub}</span>}
    </span>
    {right && <span className="tabular-nums text-soft">{right}</span>}
  </li>
)

export default function App() {
  return (
    <>
      <a href="#main" className="sr-only z-30 bg-white p-3 focus:not-sr-only focus:fixed">Skip to content</a>
      <Header />
      <main id="main">
        <section id="top" className="wrap grid scroll-mt-24 items-center gap-10 py-12 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:py-16 lg:min-h-[min(calc(100svh-73px),860px)] lg:gap-16">
          <div>
            <p className="flex items-center gap-2.5 font-medium text-soft"><span className="size-2 shrink-0 rounded-full bg-[#2f9e6b]" />{me.status}</p>
            <Title as="h1" parts={me.headline} className="mt-5 text-[clamp(2.6rem,6vw,4.75rem)]" />
            <p className="mt-6 max-w-[46ch] text-lg text-soft">{me.intro}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#projects" className="btn">See my projects</a>
              {me.resume
                ? <a href={asset(me.resume)} download className="btn ghost">Download resume</a>
                : <a href="#contact" className="btn ghost">Get in touch</a>}
            </div>
          </div>
          <ProfileCard />
        </section>

        <section className="wrap" aria-label="Highlights">
          <div className="rise grid gap-10 rounded-[32px] bg-ink p-8 text-white sm:p-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-center lg:p-16">
            <p className="statement text-[clamp(1.8rem,3.8vw,3rem)] font-semibold leading-[1.12] tracking-tight">{c.highlights.statement[0]} <em>{c.highlights.statement[1]}</em></p>
            <dl className="divide-y divide-white/15">
              {c.highlights.stats.map(([n, t]) => (
                <div key={t} className="flex flex-row-reverse items-baseline justify-between gap-5 py-4">
                  <dt className="text-right text-white/75">{t}</dt>
                  <dd className="text-4xl font-semibold tracking-tight">{n}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="about" className="wrap section">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] lg:gap-20">
            <ol className="rise flex flex-col justify-between gap-8 rounded-[32px] bg-tint p-8 sm:p-10">
              {c.about.route.map(([y, p, t], i, all) => (
                <li key={y} className="relative pl-10">
                  <span className={`absolute left-0 top-2 size-4 rounded-full border-[3px] border-accent ${i === all.length - 1 ? 'bg-tint' : 'bg-accent'}`} />
                  <p className="flex items-baseline gap-3"><span className="text-2xl font-semibold tracking-tight">{p}</span><span className="text-soft">{y}</span></p>
                  <p className="mt-1">{t}</p>
                </li>
              ))}
            </ol>
            <div className="rise">
              <Title parts={c.about.title} />
              <div className="mt-7 grid max-w-[62ch] gap-4 text-[17px] text-soft">{c.about.text.map((t) => <p key={t}>{t}</p>)}</div>
            </div>
          </div>
          <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-7 border-t border-line pt-8 lg:grid-cols-4">
            {c.about.facts.map(([k, v]) => (
              <div key={k}><dt className="text-sm text-soft">{k}</dt><dd className="mt-1 text-lg font-semibold leading-snug">{v}</dd></div>
            ))}
          </dl>
        </section>

        <section id="work" className="bg-white">
          <div className="wrap section">
            <Title parts={['Reporting that teams', 'plan around.']} />
            <div className="mt-12 grid gap-5 md:grid-cols-2">
              {c.work.map((w) => (
                <article key={w.org} className="rise flex flex-col rounded-3xl border border-line p-7 sm:p-9">
                  <p className="text-sm text-soft">{w.when}<br />{w.where}</p>
                  <h3 className="mt-6 text-2xl">{w.org}</h3>
                  <p className="mt-2 font-medium text-accent">{w.role}</p>
                  <p className="mt-6 text-lg font-medium leading-snug">{w.lead}</p>
                  <ul className="mt-4 grid list-disc gap-2.5 pl-5 text-soft marker:text-accent">{w.points.map((p) => <li key={p}>{p}</li>)}</ul>
                  <div className="mt-auto flex flex-wrap gap-2 pt-8">{w.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="wrap section">
          <Title parts={['Selected projects,', 'up close.']} />
          <div className="mt-14 grid gap-20">
            {c.projects.map((p, i) => {
              const Preview = previews[p.id]
              return (
                <article key={p.id} className="rise grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
                  <div className={i % 2 ? 'lg:order-2' : ''}>
                    <p className="text-sm text-soft">{p.kind}</p>
                    <h3 className="mt-2 text-[clamp(1.6rem,3vw,2.1rem)]">{p.name}</h3>
                    <p className="mt-5 text-soft">{p.problem}</p>
                    <p className="mt-4 font-medium">{p.takeaway}</p>
                    <div className="mt-6 flex flex-wrap gap-2">{p.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
                    {p.link && <p className="mt-6"><Out href={p.link}>View the code</Out></p>}
                  </div>
                  <Preview />
                </article>
              )
            })}
          </div>
        </section>

        <section id="skills" className="bg-white">
          <div className="wrap section">
            <Title parts={['The toolkit,', 'yours to toss around.']} />
            <p className="mt-4 text-lg text-soft">Drag a bubble, or pick one to see how I use it.</p>
            <SkillPit />
          </div>
        </section>

        <section id="journey" className="wrap section">
          <Title parts={['Still studying,', 'always certifying.']} />
          <h3 className="mt-12 text-xl">Education</h3>
          <ul className="mt-4 border-t border-line">
            {c.education.map(([when, what, where, score]) => (
              <li key={what} className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-6 border-b border-line py-5 md:grid-cols-[130px_minmax(0,1fr)_minmax(0,1.15fr)_70px] md:items-baseline">
                <span className="col-span-2 text-soft md:col-span-1">{when}</span>
                <span className="text-lg font-semibold">{what}</span>
                <span className="order-1 col-span-2 text-soft md:order-none md:col-span-1">{where}</span>
                <span className="text-right text-lg font-semibold tabular-nums">{score}</span>
              </li>
            ))}
          </ul>
          <div className="mt-16 grid gap-14 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-16">
            <div>
              <h3 className="flex min-h-14 items-baseline gap-3 text-xl"><span className="text-5xl text-accent">{c.certifications.length}</span> certifications</h3>
              <ul className="mt-4 border-t border-line">{c.certifications.map(([n, by, y]) => <Entry key={n} title={n} sub={by} right={y} />)}</ul>
            </div>
            <div>
              <h3 className="flex min-h-14 items-end pb-2 text-xl">Leading and taking part</h3>
              <ul className="mt-4 border-t border-line">{c.activities.map(([n, w]) => <Entry key={n + w} title={n} sub={w} />)}</ul>
            </div>
          </div>
        </section>

        <section id="contact" className="bg-tint">
          <div className="wrap section text-center">
            <Title parts={['Have data that needs a closer look? Let’s read it', 'calmly.']} className="mx-auto max-w-[17ch] text-[clamp(2.3rem,5.6vw,4.25rem)]" />
            <p className="mx-auto mt-6 max-w-[48ch] text-lg text-soft">I’m looking for data analyst internships and full-time roles. The quickest way to reach me is email.</p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <a className="btn" href={`mailto:${me.email}`}>Email me</a>
              <CopyEmail />
            </div>
            <p className="mt-8 flex flex-wrap justify-center gap-x-7 gap-y-3">
              <a className="link" href={`mailto:${me.email}`}>{me.email}</a>
              <a className="link" href={`tel:${me.phone.replaceAll(' ', '')}`}>{me.phone}</a>
              <Out href={me.linkedin}>LinkedIn</Out>
              <Out href={me.github}>GitHub</Out>
            </p>
          </div>
        </section>
      </main>
      <footer className="wrap flex flex-wrap items-center justify-between gap-4 py-8 text-sm text-soft">
        <span className="font-sign text-4xl text-ink" aria-hidden="true">{me.name}</span>
        <span>© {new Date().getFullYear()} {me.name}, {me.location}</span>
        <a href="#top" className="link">Back to top</a>
      </footer>
    </>
  )
}
