import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight, Heart, Volume2, VolumeX } from 'lucide-react'

const chapters = [
  { number: '01', title: 'The way you make life feel', text: 'Some people make a room brighter just by being in it. You do that to my whole world. In the ordinary moments, in the quiet pauses, in all the little in-betweens—you make life feel softer, warmer, and more beautiful.' },
  { number: '02', title: 'My favourite kind of home', text: 'Home has never felt like a place to me. It feels like the peace I find in you, the comfort of knowing you are beside me, and the joy of having you to share this life with.' },
  { number: '03', title: 'All of my tomorrows', text: 'I choose you in every season, in every version of the days ahead. I will keep showing up, keep listening, keep learning how to love you better. My heart is yours—steadily, completely, and always.' },
]

function useReveal() {
  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>('[data-reveal]')
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target) }
    }), { threshold: 0.16 })
    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])
}

function App() {
  const [opened, setOpened] = useState(false)
  const [soundOn, setSoundOn] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)
  useReveal()

  const toggleSound = async () => {
    if (!audioRef.current) return
    if (soundOn) { audioRef.current.pause(); setSoundOn(false) }
    else { try { await audioRef.current.play(); setSoundOn(true) } catch { setSoundOn(false) } }
  }

  return <main>
    <audio ref={audioRef} loop src="https://cdn.pixabay.com/download/audio/2022/10/25/audio_946b28f9c2.mp3?filename=romantic-piano-124011.mp3" />
    <div className="grain" aria-hidden="true" />
    <nav className="topbar">
      <a className="wordmark" href="#top" aria-label="Back to top">S<span>·</span>C</a>
      <span className="nav-note">A little something, just for you</span>
      <button className="sound-button" onClick={toggleSound} aria-label={soundOn ? 'Turn music off' : 'Turn music on'}>
        {soundOn ? <Volume2 size={15} /> : <VolumeX size={15} />} <span>{soundOn ? 'Sound on' : 'Sound off'}</span>
      </button>
    </nav>

    <section className="hero" id="top">
      <div className="hero-wash" />
      <div className="hero-copy">
        <p className="eyebrow reveal-on-load">A LOVE LETTER, FROM SIDDHESH</p>
        <h1 className="reveal-on-load delay-1">For the one<br />who feels like <em>home.</em></h1>
        <p className="hero-sub reveal-on-load delay-2">To my dearest Chaitali,</p>
        <a className="scroll-cue reveal-on-load delay-3" href="#letter"><span>SCROLL TO FEEL THE LOVE</span><ArrowDown size={14} /></a>
      </div>
      <div className="hero-art" aria-label="Abstract warm rose and burgundy botanical composition">
        <div className="orb orb-one" /><div className="orb orb-two" /><div className="orb orb-three" />
        <div className="orbit orbit-a" /><div className="orbit orbit-b" />
        <div className="hero-stamp"><span>ALWAYS</span><Heart size={15} fill="currentColor" /><span>YOURS</span></div>
        <span className="hero-index">EST. IN MY HEART · FOREVER</span>
      </div>
      <div className="hero-bottom"><span>MADE WITH LOVE</span><span>01 — 04</span></div>
    </section>

    <section className="intro section-pad" id="letter">
      <div className="section-kicker" data-reveal><span>01</span><i /> THE THINGS I WANT YOU TO KNOW</div>
      <div className="intro-grid">
        <p className="intro-quote" data-reveal>There are a thousand ways to say <em>“I love you.”</em><br />Here are a few of mine.</p>
        <div className="intro-aside" data-reveal><span className="tiny-star">✳</span><p>Take your time.<br />This is just for you.</p><span className="handwritten">— Siddhesh</span></div>
      </div>
      <div className="rule" />
    </section>

    <section className="chapters section-pad">
      {chapters.map((chapter, index) => <article className={`chapter chapter-${index + 1}`} key={chapter.number} data-reveal>
        <span className="chapter-number">{chapter.number} <i /></span>
        <div className="chapter-body"><h2>{chapter.title}</h2><p>{chapter.text}</p></div>
        <span className="chapter-mark" aria-hidden="true">{index === 1 ? '✳' : '✧'}</span>
      </article>)}
    </section>

    <section className="pause section-pad" data-reveal>
      <div className="pause-line" /><p>Somewhere between every heartbeat<br />and every <em>dream,</em> there is you.</p><span className="pause-caption">AND THAT IS MY FAVOURITE PLACE TO BE</span>
    </section>

    <section className="letter-section section-pad">
      <div className="letter-heading" data-reveal><span className="section-kicker"><span>02</span><i /> OPEN WHENEVER YOU NEED A REMINDER</span><h2>A note for <em>you.</em></h2></div>
      <div className={`envelope-wrap ${opened ? 'opened' : ''}`} data-reveal>
        <div className="envelope-shadow" />
        <div className="letter-card">
          <p className="letter-date">TO MY CHAITALI</p>
          <p className="letter-greeting">My love,</p>
          <p className="letter-text">I hope you know how deeply you are loved—not just today, but in every quiet moment and every bright one. You are my favourite person, my safest place, and the most beautiful part of the life we are building together.</p>
          <p className="letter-text">Thank you for being exactly who you are. I am so grateful that I get to love you.</p>
          <p className="letter-sign">With all my heart,<br /><span>Siddhesh</span></p>
          <span className="letter-heart"><Heart size={14} fill="currentColor" /></span>
        </div>
        <div className="envelope"><div className="envelope-back" /><div className="envelope-flap" /><div className="envelope-front" /><div className="seal"><Heart size={17} fill="currentColor" /></div></div>
      </div>
      <button className="open-button" onClick={() => setOpened((value) => !value)}>{opened ? 'FOLD THE LETTER' : 'OPEN YOUR LETTER'} <ArrowUpRight size={14} /></button>
    </section>

    <section className="closing section-pad" data-reveal>
      <div className="closing-glow" />
      <span className="closing-overline">MY ONE, MY ALWAYS</span>
      <h2>I love you,<br /><em>Chaitali.</em></h2>
      <p>Today, tomorrow, and all the days<br className="desktop-break" /> we haven’t lived yet.</p>
      <div className="closing-signature"><span>Forever yours,</span><strong>Siddhesh</strong></div>
      <div className="closing-heart"><Heart size={17} fill="currentColor" /></div>
    </section>

    <footer><span>MADE WITH ALL MY LOVE</span><span>SIDDHESH <i>×</i> CHAITALI</span><span>ALWAYS, IN ALL WAYS</span></footer>
  </main>
}

export default App
