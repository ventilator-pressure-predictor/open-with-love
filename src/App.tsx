import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from 'react'
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
} from 'framer-motion'
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Heart,
  X,
  Volume2,
  VolumeX,
} from 'lucide-react'

import memory01 from './assets/memory-01.webp'
import memory02 from './assets/memory-02.webp'
import memory03 from './assets/memory-03.webp'
import memory04 from './assets/memory-04.webp'
import memory05 from './assets/memory-05.webp'
import memory06 from './assets/memory-06.webp'
import memory07 from './assets/memory-07.webp'
import memory08 from './assets/memory-08.webp'
import memory09 from './assets/memory-09.webp'
import memory10 from './assets/memory-10.webp'
import memory11 from './assets/memory-11.webp'
import memory12 from './assets/memory-12.webp'
import memory13 from './assets/memory-13.webp'
import memory14 from './assets/memory-14.webp'
import memory15 from './assets/memory-15.webp'
import memory16 from './assets/memory-16.webp'
import memory17 from './assets/memory-17.webp'
import memory18 from './assets/memory-18.webp'
import memory19 from './assets/memory-19.webp'
import memory20 from './assets/memory-20.webp'
import memory21 from './assets/memory-21.webp'
import coupleDance from './assets/couple-dance.webp'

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

const photoCaptions = [
  'The best part of the picture is you.',
  'Somehow, everything feels warmer with you.',
  'Every version of my future has you in it.',
  'Wherever we are, you make it feel like home.',
  'Still my favourite person to look at.',
  'I’d choose you all over again.',
  'All my favourite things, in one frame.',
  'Here’s to every ordinary day with you.',
  'My heart feels at ease beside yours.',
  'Thank you for being my person.',
  'Your smile is one of my favourite things.',
  'With you, the little things mean everything.',
  'Always grateful for the life we’re building.',
  'A little proof that love lives in the details.',
  'Some moments stay close to the heart.',
  'Right where I want to be: by your side.',
  'All of me, choosing all of you.',
  'Every day, more certain: it’s you.',
  'My favourite moments are the ones with you, Chaitu.',
]
const allPhotos = [memory01, memory02, memory03, memory04, memory05, memory06, memory07, memory08, memory09, memory10, memory11, memory12, memory13, memory14, memory15, memory16, memory17, memory18, memory19, memory20, memory21]
const memories = allPhotos.map((src, index) => ({
  src,
  alt: `Photograph ${String(index + 1).padStart(2, '0')} from Chaitali and Siddhesh’s photo collection`,
  caption: photoCaptions[index],
}))
const wallMemories = memories.slice(1, -1)

const reasons = [
  'The warmth you bring into even the most ordinary day.',
  'The comfort of knowing I get to face life beside you.',
  'Your kindness, your beautiful heart, and all that makes you you.',
  'The way being with you makes the future feel full of possibility.',
  'Because in every version of tomorrow, I still want it to be us.',
]

const balloonColors = ['#d6a7a0', '#c18a82', '#ead5bb', '#b87778', '#ddc3ab']
const tuneTempo = 72
const tuneBeat = 60 / tuneTempo
const tunePhraseSeconds = tuneBeat * 16
const tuneBars = [
  { chord: [48, 55, 59, 64], bass: 36, melody: [76, 79, 83, 79, 76, 79, 84, 83] },
  { chord: [45, 52, 55, 60], bass: 33, melody: [69, 72, 76, 79, 76, 72, 69, 67] },
  { chord: [41, 48, 52, 57], bass: 29, melody: [69, 72, 76, 72, 69, 72, 77, 76] },
  { chord: [43, 50, 55, 59], bass: 31, melody: [67, 71, 74, 81, 79, 74, 71, 67] },
]

function scheduleRomanticPhrase(context: AudioContext, master: GainNode) {
  const start = context.currentTime + 0.08
  const playNote = (midi: number, at: number, length: number, volume: number) => {
    const frequency = 440 * 2 ** ((midi - 69) / 12)
    const envelope = context.createGain()
    envelope.gain.setValueAtTime(0.0001, at)
    envelope.gain.exponentialRampToValueAtTime(volume, at + 0.025)
    envelope.gain.exponentialRampToValueAtTime(volume * 0.22, at + 0.16)
    envelope.gain.exponentialRampToValueAtTime(0.0001, at + length)
    const warmFilter = context.createBiquadFilter()
    warmFilter.type = 'lowpass'
    warmFilter.frequency.value = 4200
    warmFilter.Q.value = 0.6
    envelope.connect(warmFilter)
    warmFilter.connect(master)

    const fundamental = context.createOscillator()
    fundamental.type = 'triangle'
    fundamental.frequency.setValueAtTime(frequency, at)
    fundamental.connect(envelope)
    fundamental.start(at)
    fundamental.stop(at + length + 0.025)

    const overtoneGain = context.createGain()
    overtoneGain.gain.value = 0.18
    overtoneGain.connect(envelope)
    const overtone = context.createOscillator()
    overtone.type = 'sine'
    overtone.frequency.setValueAtTime(frequency * 2, at)
    overtone.connect(overtoneGain)
    overtone.start(at)
    overtone.stop(at + length + 0.025)
  }

  tuneBars.forEach((bar, barIndex) => {
    const barStart = start + barIndex * 4 * tuneBeat
    bar.chord.forEach((note, index) => playNote(note, barStart + index * 0.012, 3.45 * tuneBeat, 0.075))
    playNote(bar.bass, barStart, 2.2 * tuneBeat, 0.09)
    playNote(bar.bass + 12, barStart + 2 * tuneBeat, 1.6 * tuneBeat, 0.045)
    bar.melody.forEach((note, index) => {
      const at = barStart + index * 0.5 * tuneBeat
      playNote(note, at, (index === 3 || index === 7 ? 0.68 : 0.43) * tuneBeat, index % 2 === 0 ? 0.12 : 0.09)
    })
  })
}

type OpeningSequenceProps = { onComplete: () => void }

function OpeningSequence({ onComplete }: OpeningSequenceProps) {
  const [stage, setStage] = useState<'initial' | 'fade-in' | 'fade-out'>('initial')
  const [contentReady, setContentReady] = useState(false)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (reduceMotion) {
      setStage('fade-out')
      onComplete()
      return
    }
    const reveal = window.setTimeout(() => setStage('fade-in'), 100)
    const ready = window.setTimeout(() => setContentReady(true), 650)
    const fade = window.setTimeout(() => setStage('fade-out'), 2800)
    const finish = window.setTimeout(onComplete, 3600)
    return () => {
      window.clearTimeout(reveal)
      window.clearTimeout(ready)
      window.clearTimeout(fade)
      window.clearTimeout(finish)
    }
  }, [onComplete, reduceMotion])

  return (
    <motion.div
      className="opening fixed inset-0 z-50 flex items-center justify-center"
      animate={{ opacity: stage === 'fade-out' ? 0 : 1 }}
      transition={{ duration: reduceMotion ? 0 : stage === 'fade-out' ? 0.8 : 0.01 }}
      aria-label="A love letter for Chaitali"
      aria-hidden={stage === 'fade-out'}
    >
      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: 12, scale: 0.97 }}
        animate={{ opacity: contentReady ? 1 : 0, y: contentReady ? 0 : 12, scale: contentReady ? 1 : 0.97 }}
        transition={{ duration: 0.7 }}
      >
        <span className="opening-kicker">A LOVE LETTER</span>
        <h1>For Chaitali</h1>
        <p>From Siddhesh, with all my heart</p>
      </motion.div>
    </motion.div>
  )
}

type SoundToggleProps = { soundOn: boolean; toggleSound: () => void }

function SoundToggle({ soundOn, toggleSound }: SoundToggleProps) {
  return (
    <button className={`sound-button ${soundOn ? 'is-playing' : ''}`} onClick={toggleSound} aria-label={soundOn ? 'Pause the romantic piano tune' : 'Play the romantic piano tune'} aria-pressed={soundOn} title={soundOn ? 'Pause romantic piano' : 'Play romantic piano'}>
      {soundOn ? <Volume2 size={15} /> : <VolumeX size={15} />}
      <span>{soundOn ? 'Music on' : 'Play music'}</span>
    </button>
  )
}

function HeartBalloon({ index }: { index: number }) {
  const style = {
    '--balloon-left': `${4 + ((index * 37) % 92)}%`,
    '--balloon-delay': `${(index % 6) * -0.27}s`,
    '--balloon-duration': `${4.4 + (index % 4) * 0.5}s`,
    '--balloon-size': `${28 + (index % 4) * 10}px`,
    '--balloon-tilt': `${(index % 2 ? 1 : -1) * (8 + (index % 3) * 5)}deg`,
    '--balloon-color': balloonColors[index % balloonColors.length],
  } as CSSProperties

  return (
    <span className="heart-balloon" style={style} aria-hidden="true">
      <Heart size="100%" strokeWidth={0.7} fill="currentColor" />
      <i />
    </span>
  )
}

function App() {
  const [opened, setOpened] = useState(false)
  const [soundOn, setSoundOn] = useState(false)
  const [contentMounted, setContentMounted] = useState(false)
  const [memoryIndex, setMemoryIndex] = useState(0)
  const [wallPhotoIndex, setWallPhotoIndex] = useState<number | null>(null)
  const [reasonIndex, setReasonIndex] = useState(0)
  const [surpriseKey, setSurpriseKey] = useState(0)
  const [showSurprise, setShowSurprise] = useState(false)
  const [promiseRevealed, setPromiseRevealed] = useState(false)
  const audioContextRef = useRef<AudioContext | null>(null)
  const audioMasterRef = useRef<GainNode | null>(null)
  const musicLoopRef = useRef<number | undefined>(undefined)
  const musicSuspendRef = useRef<number | undefined>(undefined)
  const surpriseTimer = useRef<number | undefined>(undefined)
  const reduceMotion = useReducedMotion()

  const ambience = useMemo(() => ({ particles: 18, petals: 9 }), [])
  const toggleSound = useCallback(async () => {
    if (soundOn) {
      window.clearInterval(musicLoopRef.current)
      const context = audioContextRef.current
      const master = audioMasterRef.current
      if (context && master) {
        const now = context.currentTime
        master.gain.cancelScheduledValues(now)
        master.gain.setValueAtTime(master.gain.value, now)
        master.gain.linearRampToValueAtTime(0, now + 0.09)
        musicSuspendRef.current = window.setTimeout(() => { void context.suspend() }, 140)
      }
      setSoundOn(false)
      return
    }
    try {
      let context = audioContextRef.current
      if (!context) {
        context = new AudioContext()
        const master = context.createGain()
        master.gain.value = 0
        const compressor = context.createDynamicsCompressor()
        compressor.threshold.value = -12
        compressor.knee.value = 18
        compressor.ratio.value = 5
        compressor.attack.value = 0.004
        compressor.release.value = 0.28
        master.connect(compressor)
        compressor.connect(context.destination)
        audioContextRef.current = context
        audioMasterRef.current = master
      }
      window.clearTimeout(musicSuspendRef.current)
      await context.resume()
      const master = audioMasterRef.current
      if (!master) throw new Error('Audio output is unavailable')
      const now = context.currentTime
      master.gain.cancelScheduledValues(now)
      master.gain.setValueAtTime(master.gain.value, now)
      master.gain.linearRampToValueAtTime(0.62, now + 0.45)
      scheduleRomanticPhrase(context, master)
      window.clearInterval(musicLoopRef.current)
      musicLoopRef.current = window.setInterval(() => scheduleRomanticPhrase(context!, master), tunePhraseSeconds * 1000)
      setSoundOn(true)
    } catch {
      setSoundOn(false)
    }
  }, [soundOn])

  useEffect(() => () => {
    window.clearInterval(musicLoopRef.current)
    window.clearTimeout(musicSuspendRef.current)
    void audioContextRef.current?.close()
  }, [])

  useEffect(() => {
    if (!contentMounted) return
    const nodes = document.querySelectorAll<HTMLElement>('[data-reveal]')
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      }),
      { threshold: 0.12 },
    )
    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [contentMounted])

  useEffect(() => () => window.clearTimeout(surpriseTimer.current), [])

  const showLoveSurprise = () => {
    setShowSurprise(true)
    setSurpriseKey((key) => key + 1)
    window.clearTimeout(surpriseTimer.current)
    surpriseTimer.current = window.setTimeout(() => setShowSurprise(false), 5600)
  }

  const moveMemory = (direction: number) => {
    setMemoryIndex((index) => (index + direction + wallMemories.length) % wallMemories.length)
  }

  const moveReason = (direction: number) => {
    setReasonIndex((index) => (index + direction + reasons.length) % reasons.length)
  }

  const selectedMemory = wallMemories[memoryIndex % wallMemories.length]

  useEffect(() => {
    if (wallPhotoIndex === null) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setWallPhotoIndex(null)
      if (event.key === 'ArrowRight') setWallPhotoIndex((index) => index === null ? null : (index + 1) % wallMemories.length)
      if (event.key === 'ArrowLeft') setWallPhotoIndex((index) => index === null ? null : (index - 1 + wallMemories.length) % wallMemories.length)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [wallPhotoIndex])

  useEffect(() => {
    if (wallPhotoIndex === null) return
    const priorOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = priorOverflow }
  }, [wallPhotoIndex])

  return (
    <MotionConfig reducedMotion="user">
      <main className="relative z-0 min-h-screen selection:bg-rose/30 selection:text-ink">
      {!contentMounted && <OpeningSequence onComplete={() => setContentMounted(true)} />}

      {contentMounted && (
        <>
          <div className="grain" aria-hidden="true" />
          <nav className="topbar">
            <a className="wordmark" href="#top" aria-label="Back to top">S<span>·</span>C</a>
            <span className="nav-note">A little something, just for you</span>
            <SoundToggle soundOn={soundOn} toggleSound={toggleSound} />
          </nav>

          <section className="hero" id="top">
            <div className="hero-wash" />
            <motion.div className="hero-copy" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.2 }}>
              <p className="eyebrow reveal-on-load">A LOVE LETTER, FROM SIDDHESH</p>
              <h1 className="reveal-on-load delay-1">For the one<br /><em>who feels like home.</em></h1>
              <p className="hero-sub reveal-on-load delay-2">Hey Chaitu, this little world is just for you.</p>
              <a className="scroll-cue reveal-on-load delay-3" href="#letter"><span>SCROLL TO FEEL THE LOVE</span><ArrowDown size={14} /></a>
            </motion.div>
            <div className="hero-art" aria-hidden="true">
              <div className="orb orb-one" /><div className="orb orb-two" /><div className="orb orb-three" />
              <div className="orbit orbit-a" /><div className="orbit orbit-b" />
              <div className="hero-stamp"><span>ALWAYS</span><Heart size={15} fill="currentColor" /><span>YOURS</span></div>
            </div>
            <div className="hero-photo-position">
              <motion.figure className="hero-photo" initial={{ opacity: 0, x: 35 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1.1, delay: 0.5 }}>
                <img src={memory01} alt="A photograph from Chaitali and Siddhesh’s photo collection" fetchPriority="high" />
                <figcaption>YOU, ALWAYS <Heart size={11} fill="currentColor" /></figcaption>
              </motion.figure>
            </div>
            <div className="hero-bottom"><span>MADE WITH LOVE</span><span>01 — 07</span></div>
          </section>

          <section className="intro section-pad" id="letter">
            <motion.div className="section-kicker" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}><span>01</span><i /> THE THINGS I WANT YOU TO KNOW</motion.div>
            <motion.div className="intro-grid" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
              <p className="intro-quote">My dearest Chaitu, there are a thousand ways to say <em>“I love you.”</em><br />Here are a few of mine.</p>
              <div className="intro-aside"><span className="tiny-star">✳</span><p>Take your time.<br />This is just for you.</p><span className="handwritten">— Siddhesh</span></div>
            </motion.div>
            <div className="rule" />
          </section>

          <section className="chapters section-pad">
            {chapters.map((chapter, index) => (
              <article className={`chapter chapter-${index + 1}`} key={chapter.number} data-reveal>
                <span className="chapter-number">{chapter.number} <i /></span>
                <div className="chapter-body"><h2>{chapter.title}</h2><p>{chapter.text}</p></div>
                <span className="chapter-mark" aria-hidden="true">{index === 1 ? '✳' : '✧'}</span>
              </article>
            ))}
          </section>

          <section className="memory-wall-section section-pad" id="memories" data-reveal>
            <div className="wall-heading"><span className="section-kicker"><span>02</span><i /> A WALL FULL OF US</span><h2>Little moments.<br /><em>A whole lot of love.</em></h2><p>Every memory with you is special, Chaitu. I wanted to keep these close.</p></div>
            <div className="memory-wall" aria-label="Pinned photographs from Chaitali and Siddhesh’s collection">
              {wallMemories.map((photo, index) => <motion.button className={`pinned-photo pinned-photo-${index % 6}`} key={photo.src} onClick={() => { setMemoryIndex(index); setWallPhotoIndex(index) }} aria-label={`Open photograph ${index + 1}: ${photo.caption}`} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} whileHover={reduceMotion ? undefined : { y: -9, scale: 1.045, rotate: 0 }} whileTap={reduceMotion ? undefined : { scale: 0.98 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: reduceMotion ? 0 : 0.5, delay: reduceMotion ? 0 : (index % 5) * 0.055 }}>
                <span className="photo-pin" aria-hidden="true" />
                <span className="polaroid-image"><img src={photo.src} alt={photo.alt} loading="lazy" /></span>
                <span className="polaroid-caption">{photo.caption}</span>
              </motion.button>)}
              <span className="wall-string wall-string-one" aria-hidden="true" /><span className="wall-string wall-string-two" aria-hidden="true" />
            </div>
            <div className="wall-slider" aria-live="polite">
              <div><span className="memory-count">{String(memoryIndex + 1).padStart(2, '0')} <i /> {String(wallMemories.length).padStart(2, '0')}</span><p>{selectedMemory.caption}</p></div>
              <div className="memory-controls"><button onClick={() => { const index = (memoryIndex - 1 + wallMemories.length) % wallMemories.length; setMemoryIndex(index); setWallPhotoIndex(index) }} aria-label="Previous photograph"><ArrowLeft size={17} /></button><button onClick={() => { const index = (memoryIndex + 1) % wallMemories.length; setMemoryIndex(index); setWallPhotoIndex(index) }} aria-label="Next photograph"><ArrowRight size={17} /></button></div>
            </div>
            <p className="wall-hint">TAP ANY PRINT TO TAKE A CLOSER LOOK</p>
          </section>

          <section className="pause section-pad" data-reveal><div className="pause-line" /><p>Somewhere between every heartbeat<br />and every <em>dream,</em> there is you.</p><span className="pause-caption">AND THAT IS MY FAVOURITE PLACE TO BE</span></section>

          <section className="dance-section section-pad" data-reveal>
            <div className="dance-copy"><span className="section-kicker"><span>03</span><i /> WHEN WORDS BECOME A FEELING</span><h2>And when the world goes quiet,<br /><em>I still find your rhythm.</em></h2><p>Here’s to every step we take together, and every soft, ordinary day still waiting for us.</p><span className="dance-signature">— Always your dance partner, Siddhesh</span></div>
            <motion.figure className="dance-photo-card" initial={{ opacity: 0, y: 18, scale: 0.985 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: reduceMotion ? 0 : 0.75, ease: [0.2, 0.75, 0.2, 1] }}><img src={coupleDance} alt="Chaitali and Siddhesh dancing together" loading="lazy" /><figcaption>MY FAVOURITE DANCE IS THE ONE WITH YOU</figcaption></motion.figure>
          </section>

          <section className="reasons-section section-pad" data-reveal>
            <div className="section-kicker"><span>04</span><i /> A FEW OF THE MANY REASONS</div>
            <h2>Things I adore<br /><em>about you.</em></h2>
            <div className="reason-card" aria-live="polite" aria-atomic="true">
              <span className="reason-spark">✳</span>
              <span className="reason-number">{String(reasonIndex + 1).padStart(2, '0')} <i /> 05</span>
              <AnimatePresence mode="wait"><motion.p key={reasonIndex} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: reduceMotion ? 0 : 0.35 }}>{reasons[reasonIndex]}</motion.p></AnimatePresence>
              <div className="reason-controls"><button onClick={() => moveReason(-1)} aria-label="Previous reason"><ArrowLeft size={15} /></button><button onClick={() => moveReason(1)} aria-label="Next reason"><span>ONE MORE REASON</span><ArrowRight size={15} /></button></div>
            </div>
          </section>

          <section className="surprise-section section-pad" data-reveal>
            <AnimatePresence>{showSurprise && <motion.div key={surpriseKey} className="balloon-release" aria-hidden="true" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduceMotion ? 0 : 0.5 }}>{Array.from({ length: 16 }, (_, index) => <HeartBalloon key={`${surpriseKey}-${index}`} index={index} />)}<span className="surprise-petal petal-a" /><span className="surprise-petal petal-b" /><span className="surprise-petal petal-c" /><span className="surprise-petal petal-d" /></motion.div>}</AnimatePresence>
            <span className="section-kicker"><span>05</span><i /> A LITTLE SOMETHING, JUST FOR YOU</span>
            <span className="surprise-sparkle" aria-hidden="true">✧</span>
            <h2>In case I haven’t said it<br /><em>enough today.</em></h2>
            <p>Press the button. I have something to tell you.</p>
            <button className="surprise-button" onClick={showLoveSurprise}><Heart size={15} /> SEND ME A LITTLE LOVE <ArrowUpRight size={14} /></button>
            <AnimatePresence mode="wait"><motion.div className="surprise-message" aria-live="polite" key={showSurprise ? 'open' : 'closed'} initial={{ opacity: 0, y: 10 }} animate={{ opacity: showSurprise ? 1 : 0, y: showSurprise ? 0 : 10 }} transition={{ duration: reduceMotion ? 0 : 0.45 }}>{showSurprise && <><span>FOR MY CHAITU</span><p>You are my favourite part of every day.<br />I love you more than words can hold.</p><i>— Siddhesh</i></>}</motion.div></AnimatePresence>
          </section>

          <section className="letter-section section-pad" data-reveal>
            <div className="letter-heading"><span className="section-kicker"><span>06</span><i /> OPEN WHENEVER YOU NEED A REMINDER</span><h2>A note for <em>you.</em></h2><p>There’s a little more I wanted you to know.</p></div>
            <button className={`envelope-wrap ${opened ? 'opened' : ''}`} onClick={() => setOpened((value) => !value)} aria-label={opened ? 'Fold the letter' : 'Open the sealed love letter'} aria-expanded={opened}>
              <div className="envelope-shadow" />
              <motion.div className="letter-card" animate={{ y: opened ? -145 : 0 }} transition={{ duration: reduceMotion ? 0 : 0.9, ease: [0.2, 0.75, 0.2, 1] }}>
                <p className="letter-date">TO MY CHAITU</p><p className="letter-greeting">My love,</p>
                {letterText.map((line, index) => <motion.p key={line} className="letter-text" initial={false} animate={{ opacity: opened ? 1 : 0, y: opened ? 0 : 8 }} transition={{ duration: reduceMotion ? 0 : 0.4, delay: opened ? 0.45 + index * 0.2 : 0 }}>{line}</motion.p>)}
                <p className="letter-sign">With all my heart,<br /><span>Siddhesh</span></p><span className="letter-heart"><Heart size={14} fill="currentColor" /></span>
              </motion.div>
              <div className="envelope"><div className="envelope-back" /><motion.div className="envelope-flap" animate={{ rotateX: opened ? 180 : 0 }} transition={{ duration: reduceMotion ? 0 : 0.8, ease: [0.2, 0.75, 0.2, 1] }} /><div className="envelope-front" /><motion.div className="seal" animate={{ opacity: opened ? 0 : 1, scale: opened ? 0.7 : 1 }}><Heart size={17} fill="currentColor" /></motion.div></div>
              <span className="envelope-hint">{opened ? 'YOUR LETTER IS OPEN' : 'TAP TO OPEN YOUR LETTER'}</span>
            </button>
            <p className="letter-footnote">A small reminder you can come back to, whenever you need it.</p>
          </section>

          <section className="promise-section section-pad" data-reveal>
            <div className="promise-orbit"><div className="promise-ring" /><Heart size={23} fill="currentColor" /></div>
            <span className="section-kicker"><span>07</span><i /> ONE PROMISE, FOR ALL OUR TOMORROWS</span>
            <h2>Shall we keep<br /><em>choosing each other?</em></h2>
            {!promiseRevealed ? <button className="promise-button" onClick={() => setPromiseRevealed(true)}>MY ANSWER IS YES <ArrowUpRight size={14} /></button> : <motion.p className="promise-answer" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>In every season, in every tomorrow—<br /><em>I’ll keep choosing you.</em></motion.p>}
          </section>

          <section className="closing section-pad" data-reveal>
            <div className="closing-photo-wrap"><div className="closing-glow" /><img src={memory13} alt="A photograph from Chaitali and Siddhesh’s photo collection" loading="lazy" /><span className="closing-photo-caption">MY FAVOURITE PLACE IS WITH YOU</span></div>
            <div className="closing-copy"><span className="closing-overline">MY ONE, MY ALWAYS</span><h2>I love you,<br /><em>Chaitali.</em></h2><p>Today, tomorrow, and all the days<br className="desktop-break" /> we haven’t lived yet.</p><div className="closing-signature"><span>Forever yours,</span><strong>Siddhesh</strong></div><div className="closing-heart"><Heart size={17} fill="currentColor" /></div></div>
          </section>

          <footer><span>MADE WITH ALL MY LOVE</span><span>SIDDHESH <i>×</i> CHAITALI</span><a href="#top">BACK TO THE BEGINNING ↑</a></footer>
          <AnimatePresence>{wallPhotoIndex !== null && <motion.div className="photo-lightbox" role="dialog" aria-modal="true" aria-label="A closer look at a photograph" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setWallPhotoIndex(null)}>
            <button className="lightbox-close" onClick={() => setWallPhotoIndex(null)} aria-label="Close photograph"><X size={21} /></button>
            <button className="lightbox-arrow lightbox-previous" onClick={(event) => { event.stopPropagation(); moveMemory(-1); setWallPhotoIndex((index) => index === null ? null : (index - 1 + wallMemories.length) % wallMemories.length) }} aria-label="Previous photograph"><ArrowLeft size={20} /></button>
            <motion.figure key={wallPhotoIndex} className="lightbox-photo" initial={{ opacity: 0, scale: 0.96, y: 12 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: reduceMotion ? 0 : 0.35 }} onClick={(event) => event.stopPropagation()}>
              <img src={wallMemories[wallPhotoIndex].src} alt={wallMemories[wallPhotoIndex].alt} /><figcaption>{wallMemories[wallPhotoIndex].caption}</figcaption>
            </motion.figure>
            <button className="lightbox-arrow lightbox-next" onClick={(event) => { event.stopPropagation(); moveMemory(1); setWallPhotoIndex((index) => index === null ? null : (index + 1) % wallMemories.length) }} aria-label="Next photograph"><ArrowRight size={20} /></button>
          </motion.div>}</AnimatePresence>
          <div className="ambient-sparkles" aria-hidden="true">{Array.from({ length: ambience.particles }, (_, index) => <span key={`spark-${index}`} style={{ '--spark-index': index, '--spark-x': `${(index * 47 + 8) % 100}%`, '--spark-y': `${(index * 31 + 12) % 100}%`, '--spark-duration': `${3 + index * 0.2}s` } as CSSProperties} />)}{Array.from({ length: ambience.petals }, (_, index) => <i key={`petal-${index}`} style={{ '--petal-index': index, '--petal-x-pos': `${(index * 73 + 6) % 100}%`, '--petal-duration': `${24 + index * 2}s` } as CSSProperties} />)}</div>
        </>
      )}
      </main>
    </MotionConfig>
  )
}

export default App
