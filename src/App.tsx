import {
  useEffect,
  useRef,
  useState,
  useCallback,
  type ReactElement,
} from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Heart, Volume2, VolumeX } from 'lucide-react'

const chapters = [
  {
    number: '01',
    title: 'The way you make life feel',
    text: 'Some people make a room brighter just by being in it. You do that to my whole world. In the ordinary moments, in the quiet pauses, in all the little in-betweens—you make life feel softer, warmer, and more beautiful.',
  },
  {
    number: '02',
    title: 'My favourite kind of home',
    text: 'Home has never felt like a place to me. It feels like the peace I find in you, the comfort of knowing you are beside me, and the joy of having you to share this life with.',
  },
  {
    number: '03',
    title: 'All of my tomorrows',
    text: 'I choose you in every season, in every version of the days ahead. I will keep showing up, keep listening, keep learning how to love you better. My heart is yours—steadily, completely, and always.',
  },
]

const letterText = [
  'I hope you know how deeply you are loved—not just today, but in every quiet moment and every bright one.',
  'You are my favourite person, my safest place, and the most beautiful part of the life we are building together.',
  'Thank you for being exactly who you are. I am so grateful that I get to love you.',
]

type PetalProps = {
  x: number
  y: number
  delay: number
  size: number
  rotation: number
}

const Petal: React.FC<PetalProps> = ({ x, y, delay, size, rotation }) => (
  <motion.div
    className="absolute pointer-events-none z-[-1]"
    style={{ left: x, top: y }}
    animate={{
      y: y + 200 + Math.random() * 150,
      x: x + (Math.random() - 0.5) * 120,
      rotate: rotation + 180,
      opacity: [0, 0.6, 0],
    }}
    transition={{
      duration: 10 + Math.random() * 8,
      repeat: Infinity,
      delay,
      ease: 'linear',
    }}
  >
    <motion.div
      className="absolute"
      style={{
        width: size,
        height: size,
        background:
          Math.random() > 0.5 ? '#c9a27a' : '#e8d3d6',
        borderRadius: '60% 40% 60% 40% / 50% 60% 40% 50%',
        transform: `rotate(${rotation}deg)`,
        opacity: 0.85,
      }}
    />
  </motion.div>
)

type ParticleProps = {
  x: number
  y: number
  delay: number
  size: number
}

const Particle: React.FC<ParticleProps> = ({ x, y, delay, size }) => (
  <motion.div
    className="absolute pointer-events-none z-[-1]"
    style={{ left: x, top: y }}
    animate={{
      y: y - 100 - Math.random() * 100,
      opacity: [0, 0.5, 0],
    }}
    transition={{
      duration: 6 + Math.random() * 6,
      repeat: Infinity,
      delay,
      ease: 'linear',
    }}
  >
    <motion.div
      className="absolute"
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        background: '#d9c4ae',
        boxShadow: '0 0 10px #d9c4ae',
        opacity: 0.7,
      }}
    />
  </motion.div>
)

const backgroundParticles = (count: number) => {
  const items: Array<ReactElement> = []
  for (let i = 0; i < count; i++) {
    const x = Math.random() * 100
    const y = Math.random() * 100
    const delay = Math.random() * 12
    const size = 4 + Math.random() * 8
    items.push(<Particle key={`p-${i}`} x={x} y={y} delay={delay} size={size} />)
  }
  return items
}

const backgroundPetals = (count: number) => {
  const items: Array<ReactElement> = []
  for (let i = 0; i < count; i++) {
    const x = Math.random() * 100
    const y = Math.random() * 100
    const delay = Math.random() * 15
    const size = 14 + Math.random() * 18
    const rotation = Math.random() * 360
    items.push(
      <Petal key={`petal-${i}`} x={x} y={y} delay={delay} size={size} rotation={rotation} />
    )
  }
  return items
}

type OpeningSequenceProps = {
  onComplete: () => void
}

const OpeningSequence: React.FC<OpeningSequenceProps> = ({ onComplete }) => {
  const [stage, setStage] = useState('initial')
  const [contentReady, setContentReady] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => {
      setStage('fade-in')
    }, 100)
    const t2 = setTimeout(() => {
      setContentReady(true)
    }, 900)
    const t3 = setTimeout(() => {
      setStage('fade-out')
    }, 3200)
    const t4 = setTimeout(() => {
      onComplete()
    }, 4200)
    return () => {
      clearTimeout(t)
      clearTimeout(t2)
      clearTimeout(t3)
      clearTimeout(t4)
    }
  }, [onComplete])

  return (
    <motion.div
      className="fixed inset-0 z-50 bg-[#3a2a2f] flex items-center justify-center"
      animate={{
        opacity: stage === 'initial' ? 1 : stage === 'fade-in' ? 1 : 0,
      }}
      transition={{
        duration: stage === 'fade-out' ? 1 : 0.01,
      }}
    >
      <motion.div
        className="text-center"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: contentReady ? 1 : 0, scale: contentReady ? 1 : 0.9 }}
        transition={{ duration: 0.8, delay: contentReady ? 0 : 999 }}
      >
        <span className="block text-gold text-xs tracking-[0.3em] uppercase mb-6 font-sans">
          A LOVE LETTER
        </span>
        <h1 className="text-6xl md:text-8xl font-display text-white tracking-tight leading-tight mb-6">
          For Chaitali
        </h1>
        <p className="text-blush text-sm md:text-base tracking-widest font-sans uppercase">
          From Siddhesh
        </p>
      </motion.div>
    </motion.div>
  )
}

type SoundToggleProps = {
  soundOn: boolean
  toggleSound: () => void
}

const SoundToggle: React.FC<SoundToggleProps> = ({ soundOn, toggleSound }) => (
  <button
    className="relative flex items-center gap-2 border border-white/60 bg-transparent text-white rounded-full px-4 py-2 text-[10px] tracking-widest uppercase transition hover:bg-white/10"
    onClick={toggleSound}
    aria-label={soundOn ? 'Turn music off' : 'Turn music on'}
  >
    {soundOn ? <Volume2 size={15} /> : <VolumeX size={15} />}
    <span>{soundOn ? 'Sound on' : 'Sound off'}</span>
  </button>
)

function App() {
  const [opened, setOpened] = useState(false)
  const [soundOn, setSoundOn] = useState(false)
  const [contentMounted, setContentMounted] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)

  const toggleSound = useCallback(async () => {
    if (!audioRef.current) return
    if (soundOn) {
      audioRef.current.pause()
      setSoundOn(false)
    } else {
      try {
        await audioRef.current.play()
        setSoundOn(true)
      } catch {
        setSoundOn(false)
      }
    }
  }, [soundOn])

  useEffect(() => {
    if (contentMounted) {
      const nodes = document.querySelectorAll<HTMLElement>('[data-reveal]')
      const observer = new IntersectionObserver(
        (entries) =>
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible')
              observer.unobserve(entry.target)
            }
          }),
        { threshold: 0.14 }
      )
      nodes.forEach((node) => observer.observe(node))
      return () => observer.disconnect()
    }
  }, [contentMounted])

  return (
    <main className="relative z-0 min-h-screen selection:bg-rose/30 selection:text-ink">
      <audio
        ref={audioRef}
        loop
        src="https://cdn.pixabay.com/download/audio/2022/10/25/audio_946b28f9c2.mp3?filename=romantic-piano-124011.mp3"
      />

      <OpeningSequence
        onComplete={() => {
          setContentMounted(true)
        }}
      />

      {contentMounted && (
        <>
          <div className="grain" aria-hidden="true" />
          {backgroundParticles(22)}
          {backgroundPetals(14)}

          <nav className="topbar">
            <a className="wordmark" href="#top" aria-label="Back to top">
              S<span>·</span>C
            </a>
            <span className="nav-note">A little something, just for you</span>
            <SoundToggle soundOn={soundOn} toggleSound={toggleSound} />
          </nav>

          <section className="hero" id="top">
            <div className="hero-wash" />
            <motion.div
              className="hero-copy"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              <p className="eyebrow reveal-on-load">A LOVE LETTER, FROM SIDDHESH</p>
              <h1 className="reveal-on-load delay-1">
                For the one<br />
                <em>who feels like home.</em>
              </h1>
              <p className="hero-sub reveal-on-load delay-2">
                To my dearest Chaitali,
              </p>
              <a className="scroll-cue reveal-on-load delay-3" href="#letter">
                <span>SCROLL TO FEEL THE LOVE</span>
                <ArrowDown size={14} />
              </a>
            </motion.div>
            <div className="hero-art" aria-label="Abstract warm rose and burgundy botanical composition">
              <motion.div
                className="orb orb-one"
                style={{ animation: 'float 8s ease-in-out infinite' }}
              />
              <motion.div
                className="orb orb-two"
                style={{ animation: 'float 10s ease-in-out -3s infinite' }}
              />
              <motion.div
                className="orb orb-three"
                style={{ animation: 'float 7s ease-in-out -2s infinite' }}
              />
              <div className="orbit orbit-a" />
              <div className="orbit orbit-b" />
              <div className="hero-stamp">
                <span>ALWAYS</span>
                <Heart size={15} fill="currentColor" />
                <span>YOURS</span>
              </div>
              <span className="hero-index">EST. IN MY HEART · FOREVER</span>
            </div>
            <div className="hero-bottom">
              <span>MADE WITH LOVE</span>
              <span>01 — 04</span>
            </div>
          </section>

          <section className="intro section-pad" id="letter">
            <motion.div
              className="section-kicker"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span>01</span><i />
              THE THINGS I WANT YOU TO KNOW
            </motion.div>
            <motion.div
              className="intro-grid"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <p className="intro-quote">
                There are a thousand ways to say <em>“I love you.”</em><br />
                Here are a few of mine.
              </p>
              <div className="intro-aside">
                <span className="tiny-star">✳</span>
                <p>Take your time.<br />This is just for you.</p>
                <span className="handwritten">— Siddhesh</span>
              </div>
            </motion.div>
            <div className="rule" />
          </section>

          <section className="chapters section-pad">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              {chapters.map((chapter, index) => (
                <article
                  className={`chapter chapter-${index + 1}`}
                  key={chapter.number}
                  data-reveal
                >
                  <span className="chapter-number">
                    {chapter.number} <i />
                  </span>
                  <div className="chapter-body">
                    <h2>{chapter.title}</h2>
                    <p>{chapter.text}</p>
                  </div>
                  <span className="chapter-mark" aria-hidden="true">
                    {index === 1 ? '✳' : '✧'}
                  </span>
                </article>
              ))}
            </motion.div>
          </section>

          <section className="pause section-pad" data-reveal>
            <div className="pause-line" />
            <p>Somewhere between every heartbeat<br />and every <em>dream,</em> there is you.</p>
            <span className="pause-caption">AND THAT IS MY FAVOURITE PLACE TO BE</span>
          </section>

          <section className="letter-section section-pad" data-reveal>
            <div className="letter-heading">
              <span className="section-kicker">
                <span>02</span><i /> OPEN WHENEVER YOU NEED A REMINDER
              </span>
              <h2>A note for <em>you.</em></h2>
            </div>
            <div className={`envelope-wrap ${opened ? 'opened' : ''}`}>
              <div className="envelope-shadow" />
              <div className="letter-card">
                <p className="letter-date">TO MY CHAITALI</p>
                <p className="letter-greeting">My love,</p>
                {letterText.map((line, i) => (
                  <p key={i} className="letter-text">
                    {line}
                  </p>
                ))}
                <p className="letter-sign">
                  With all my heart,<br />
                  <span>Siddhesh</span>
                </p>
                <span className="letter-heart">
                  <Heart size={14} fill="currentColor" />
                </span>
              </div>
              <div className="envelope">
                <div className="envelope-back" />
                <div className="envelope-flap" />
                <div className="envelope-front" />
                <div className="seal">
                  <Heart size={17} fill="currentColor" />
                </div>
              </div>
            </div>
            <button
              className="open-button"
              onClick={() => setOpened((value) => !value)}
            >
              {opened ? 'FOLD THE LETTER' : 'OPEN YOUR LETTER'}
              <ArrowUpRight size={14} />
            </button>
          </section>

          <section className="closing section-pad" data-reveal>
            <div className="closing-glow" />
            <span className="closing-overline">MY ONE, MY ALWAYS</span>
            <h2>I love you,<br /><em>Chaitali.</em></h2>
            <p>
              Today, tomorrow, and all the days<br className="desktop-break" />
              we haven’t lived yet.
            </p>
            <div className="closing-signature">
              <span>Forever yours,</span>
              <strong>Siddhesh</strong>
            </div>
            <div className="closing-heart">
              <Heart size={17} fill="currentColor" />
            </div>
          </section>

          <footer>
            <span>MADE WITH ALL MY LOVE</span>
            <span>SIDDHESH <i>×</i> CHAITALI</span>
            <span>ALWAYS, IN ALL WAYS</span>
          </footer>
        </>
      )}
    </main>
  )
}

export default App
