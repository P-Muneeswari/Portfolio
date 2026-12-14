import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring, useTransform } from 'motion/react'
import { profile, projects, skills, journey, about } from './data.js'
import Particles from './Particles.jsx'
import SkillSphere from './SkillSphere.jsx'

const asset = (file) => import.meta.env.BASE_URL + file
const external = { target: '_blank', rel: 'noreferrer' }
const rise = {
  initial: { opacity: 0, y: 50 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.7, ease: [0.2, 0.8, 0.2, 1] },
}

const slide = (i) => ({
  initial: { opacity: 0, x: 80 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true },
  transition: { type: 'spring', stiffness: 90, damping: 16, delay: i * 0.07 },
})

function Rotating({ words }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % words.length), 2400)
    return () => clearInterval(id)
  }, [words.length])
  return (
    <span className="rotor">
      <AnimatePresence mode="wait">
        <motion.span key={words[i]} initial={{ y: '100%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: '-100%', opacity: 0 }}>
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

function Magnetic({ children, ...props }) {
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const move = (e) => {
    if (e.pointerType !== 'mouse') return
    const b = e.currentTarget.getBoundingClientRect()
    setPos({ x: (e.clientX - b.left - b.width / 2) * 0.3, y: (e.clientY - b.top - b.height / 2) * 0.4 })
  }
  return (
    <motion.a {...props} animate={pos} onPointerMove={move} onPointerLeave={() => setPos({ x: 0, y: 0 })} whileTap={{ scale: 0.95 }}>
      {children}
    </motion.a>
  )
}

// Cards unfold from the top edge, then tilt towards the mouse
function Project({ p, i }) {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 })
  const move = (e) => {
    if (e.pointerType !== 'mouse') return
    const b = e.currentTarget.getBoundingClientRect()
    setTilt({ rotateX: (0.5 - (e.clientY - b.top) / b.height) * 12, rotateY: ((e.clientX - b.left) / b.width - 0.5) * 12 })
  }
  return (
    <motion.div
      className="unfold"
      initial={{ opacity: 0, rotateX: -95 }}
      whileInView={{ opacity: 1, rotateX: 0 }}
      viewport={{ amount: 0.15 }}
      transition={{ type: 'spring', stiffness: 60, damping: 11, delay: (i % 2) * 0.18 }}
      style={{ transformPerspective: 900, originY: 0 }}
    >
    <motion.article
      className="card"
      onPointerMove={move}
      onPointerLeave={() => setTilt({ rotateX: 0, rotateY: 0 })}
      animate={tilt}
      style={{ transformPerspective: 900 }}
    >
      <h3>{p.title}</h3>
      {p.status && <p className={p.status === 'In live use' ? 'status live' : 'status'}>{p.status}</p>}
      <p className="desc">{p.text}</p>
      {p.stack.length > 0 && (
        <ul className="chips">
          {p.stack.map((s, n) => (
            <motion.li key={s} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 + n * 0.1 }}>
              {s}
            </motion.li>
          ))}
        </ul>
      )}
      {p.link && <a href={p.link} {...external}>Visit {p.title}</a>}
    </motion.article>
    </motion.div>
  )
}

function Marquee({ items, reverse }) {
  return (
    <div className={reverse ? 'marquee reverse' : 'marquee'} aria-hidden="true">
      <div>{[...items, ...items].map((s, i) => <span key={i}>{s}</span>)}</div>
    </div>
  )
}

export default function App() {
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  const timeline = useRef(null)
  const { scrollYProgress: drawn } = useScroll({ target: timeline, offset: ['start 75%', 'end 60%'] })
  const glow = useRef(null)
  const [menu, setMenu] = useState(false)
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setMenu(false)
    const wide = matchMedia('(min-width: 761px)')
    const onWide = () => wide.matches && setMenu(false)
    addEventListener('keydown', onKey)
    wide.addEventListener('change', onWide)
    return () => { removeEventListener('keydown', onKey); wide.removeEventListener('change', onWide) }
  }, [])
  useEffect(() => {
    document.body.style.overflow = menu ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menu])
  useEffect(() => {
    const move = (e) => { glow.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)` }
    addEventListener('pointermove', move)
    return () => removeEventListener('pointermove', move)
  }, [])
  const known = Object.entries(skills).filter(([g]) => g !== 'Now learning').flatMap(([, l]) => l)

  return (
    <MotionConfig reducedMotion="user">
      <motion.div className="progress" style={{ scaleX: progress }} />
      <div className="aurora" aria-hidden="true"><i /><i /><i /></div>
      <div ref={glow} className="glow" aria-hidden="true" />

      <header className="nav">
        <a href="#top" className="brand" onClick={() => setMenu(false)}>{profile.brand}</a>
        {menu && <div className="scrim" onClick={() => setMenu(false)} aria-hidden="true" />}
        <button
          type="button"
          className={menu ? 'menu-btn open' : 'menu-btn'}
          aria-label={menu ? 'Close menu' : 'Open menu'}
          aria-expanded={menu}
          aria-controls="main-nav"
          onClick={() => setMenu((m) => !m)}
        >
          <span /><span /><span />
        </button>
        <nav id="main-nav" aria-label="Main" className={menu ? 'open' : ''} onClick={() => setMenu(false)}>
          <a href="#about">About</a>
          <a href="#work">Work</a>
          <a href="#skills">Skills</a>
          <a href="#journey">Journey</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero wrap">
          <Particles word={profile.brand} />
          {profile.photo && <div className="avatar"><img src={asset(profile.photo)} alt={profile.name} /></div>}
          <h1 aria-label={profile.name}>
            {profile.name.split('').map((c, i) => (
              <motion.span key={i} aria-hidden="true" initial={{ opacity: 0, y: 40, rotateX: -90 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ delay: 0.4 + i * 0.05 }}>
                {c === ' ' ? ' ' : c}
              </motion.span>
            ))}
          </h1>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2 }}>
            <p className="role">{profile.role} building <Rotating words={profile.rotating} /></p>
            <p className="avail">{profile.availability}</p>
            <div className="actions">
              <Magnetic className="btn solid" href={`mailto:${profile.email}`}>Email me</Magnetic>
              <Magnetic className="btn" href="#work">See my work</Magnetic>
              {profile.cv && <Magnetic className="btn" href={asset(profile.cv)} download>Download CV</Magnetic>}
            </div>
          </motion.div>
        </section>

        <div className="bandclip">
          <div className="band">
            <Marquee items={known.slice(0, 8)} />
            <Marquee items={known.slice(8)} reverse />
          </div>
        </div>

        <section id="about" className="wrap block">
          <motion.h2 {...rise}>About me</motion.h2>
          <div className="about">
            <div>
              {about.text.map((t, i) => (
                <motion.p key={i} {...rise} transition={{ delay: i * 0.15 }}>{t}</motion.p>
              ))}
            </div>
            <ul>
              {about.highlights.map((h, i) => (
                <motion.li key={h.big} initial={{ opacity: 0, scale: 0.6 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ type: 'spring', delay: i * 0.15 }}>
                  <strong>{h.big}</strong>
                  <span>{h.small}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </section>

        <section id="work" className="wrap block">
          <motion.h2 {...rise}>Work I have built</motion.h2>
          <motion.p className="lead" {...rise}>{profile.intro}</motion.p>
          <div className="cards">
            {projects.map((p, i) => <Project key={p.title} p={p} i={i} />)}
          </div>
        </section>

        <section id="skills" className="wrap block">
          <motion.h2 {...rise}>Skills</motion.h2>
          <div className="skillwrap">
            <SkillSphere items={known} />
            <dl className="ribbons">
              {Object.entries(skills).map(([group, list], i) => (
                <motion.div key={group} {...slide(i)}>
                  <dt>{group}</dt>
                  <dd>{list.map((item) => <span key={item}>{item}</span>)}</dd>
                </motion.div>
              ))}
            </dl>
          </div>
        </section>

        <section id="journey" className="wrap block">
          <motion.h2 {...rise}>My journey</motion.h2>
          <div ref={timeline} className="timeline">
            <motion.span className="thread" style={{ scaleY: drawn }} />
            <ol>
              {journey.map((j) => (
                <motion.li key={j.title} {...rise}>
                  <h3>{j.title}</h3>
                  <p className="place">{j.place}</p>
                  <p>{j.note}</p>
                </motion.li>
              ))}
            </ol>
          </div>
        </section>
      </main>

      <footer id="contact" className="wrap block">
        <motion.h2 className="shine" {...rise}>Hiring in Dubai or the Gulf? Let’s talk.</motion.h2>
        <div className="actions">
          <Magnetic className="btn solid" href={`mailto:${profile.email}`}>Email me</Magnetic>
          <Magnetic className="btn" href={profile.linkedin} {...external}>LinkedIn</Magnetic>
          {profile.github && <Magnetic className="btn" href={profile.github} {...external}>GitHub</Magnetic>}
          {profile.phone && <Magnetic className="btn" href={`https://wa.me/${profile.phone.replace(/\D/g, '')}`} {...external}>WhatsApp</Magnetic>}
        </div>
        <p className="mail">{profile.email}</p>
      </footer>
    </MotionConfig>
  )
}