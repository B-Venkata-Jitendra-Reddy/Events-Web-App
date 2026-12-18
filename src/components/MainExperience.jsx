// aagamana/src/components/MainExperience.jsx
import React, { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MapPin, CalendarDays, ArrowUpRight, Volume2 } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const EVENT_DATE = new Date('2026-12-29T17:00:00+05:30')
const isTouchDevice = () =>
  typeof window !== 'undefined' &&
  ('ontouchstart' in window || navigator.maxTouchPoints > 0)

/* ─────────────────────────────────────────────
   COUNTDOWN with animated digit flip
───────────────────────────────────────────── */
function CountdownDigit ({ value }) {
  const ref  = useRef(null)
  const prev = useRef(value)

  useEffect(() => {
    if (prev.current !== value && ref.current) {
      gsap.fromTo(ref.current,
        { yPercent: -35, opacity: 0.25, scale: 1.18 },
        { yPercent: 0, opacity: 1, scale: 1, duration: 0.45, ease: 'power3.out' }
      )
    }
    prev.current = value
  }, [value])

  return <strong ref={ref}>{String(value).padStart(2, '0')}</strong>
}

function Countdown () {
  const getTime = () => {
    const diff = Math.max(0, EVENT_DATE.getTime() - Date.now())
    return {
      days:    Math.floor(diff / 86400000),
      hours:   Math.floor((diff / 3600000) % 24),
      minutes: Math.floor((diff / 60000) % 60),
      seconds: Math.floor((diff / 1000) % 60)
    }
  }
  const [time, setTime] = useState(getTime)
  useEffect(() => {
    const id = setInterval(() => setTime(getTime()), 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className='countdown-grid'>
      {Object.entries(time).map(([label, value]) => (
        <div className='time-box' key={label}>
          <CountdownDigit value={value} />
          <span>{label}</span>
        </div>
      ))}
    </div>
  )
}

/* ─────────────────────────────────────────────
   MARQUEE items
───────────────────────────────────────────── */
const marqueeItems = [
  'NEW FACES', 'NEW STORIES', 'ONE LEGENDARY DAY',
  'AAGAMANA 2K26', 'CMR UNIVERSITY', 'LAKESIDE CAMPUS', '29 · 12 · 2026'
]

/* ─────────────────────────────────────────────
   MAIN EXPERIENCE
───────────────────────────────────────────── */
export default function MainExperience () {
  const root = useRef(null)
  const [musicOn, setMusicOn] = useState(false)
  const [audio] = useState(() =>
    typeof Audio !== 'undefined' ? new Audio('/audio/intro-music.mp3') : null
  )

  const toggleMusic = async () => {
    if (!audio) return
    if (musicOn) {
      audio.pause()
      setMusicOn(false)
    } else {
      audio.loop = true
      audio.volume = 0.35
      try {
        await audio.play()
        setMusicOn(true)
      } catch {}
    }
  }

  /* ─────────────────────────────────────────
     ALL ANIMATIONS
  ───────────────────────────────────────── */
  useEffect(() => {
    gsap.config({ force3D: true, nullTargetWarn: false })
    gsap.ticker.lagSmoothing(500, 33)

    const ctx = gsap.context(() => {
      /* ── 1. HERO ENTRY TIMELINE ── */
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
      tl
        .fromTo('.site-nav',
          { y: -80, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7 }, 0.25)
        .fromTo('.hero-overline',
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65 }, 0.45)
        .fromTo('.hero-copy h1',
          { y: 90, opacity: 0, scale: 0.94 },
          { y: 0, opacity: 1, scale: 1, duration: 1.05 }, 0.55)
        .fromTo('.hero-tagline',
          { y: 22, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65 }, 0.9)
        .fromTo('.hero-cta',
          { y: 22, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65 }, 1.0)
        .fromTo('.hero-bottom > span',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, stagger: 0.08 }, 1.1)
        .fromTo('.scroll-hint',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55 }, 1.25)

      /* ── 2. HERO PARALLAX ── */
      gsap.to('.hero-image', {
        yPercent: 12, ease: 'none',
        scrollTrigger: { trigger: '.main-hero', start: 'top top', end: 'bottom top', scrub: 1 }
      })
      gsap.to('.hero-copy', {
        yPercent: -10, ease: 'none',
        scrollTrigger: { trigger: '.main-hero', start: 'top top', end: 'bottom top', scrub: 1 }
      })
      gsap.to('.scroll-hint', {
        opacity: 0, y: 30, ease: 'power2.in',
        scrollTrigger: { trigger: '.main-hero', start: 'top top', end: '18% top', scrub: true }
      })

      /* ── 3. SECTION REVEALS (batch) ── */
      ScrollTrigger.batch('.reveal', {
        start: 'top 86%',
        onEnter: (els) =>
          gsap.fromTo(els,
            { y: 48, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.85, stagger: 0.11, ease: 'power3.out', overwrite: true }
          )
      })

      /* ── 4. PARALLAX ON ART / IMAGES ── */
      gsap.to('.about-art', {
        yPercent: -22, ease: 'none',
        scrollTrigger: { trigger: '.about-section', start: 'top bottom', end: 'bottom top', scrub: 1 }
      })
      gsap.to('.location-image', {
        yPercent: -18, ease: 'none',
        scrollTrigger: { trigger: '.location-section', start: 'top bottom', end: 'bottom top', scrub: 1 }
      })
      gsap.to('.countdown-section h2', {
        yPercent: 10, ease: 'none',
        scrollTrigger: { trigger: '.countdown-section', start: 'top bottom', end: 'bottom top', scrub: 1 }
      })

      /* ── 5. COUNTDOWN BOX STAGGER ── */
      gsap.from('.time-box', {
        y: 45, opacity: 0, scale: 0.92,
        duration: 0.75, stagger: 0.08, ease: 'power3.out',
        scrollTrigger: { trigger: '.countdown-grid', start: 'top 88%' }
      })

      /* ── 6. SMART NAV (hide on down / show on up) ── */
      ScrollTrigger.create({
        start: 'top -80',
        end: 99999,
        onUpdate: (self) => {
          const nav = root.current?.querySelector('.site-nav')
          if (!nav) return
          const down = self.direction === 1 && self.scroll() > 180
          gsap.to(nav, {
            y: down ? -110 : 0,
            duration: 0.35,
            ease: 'power2.out',
            overwrite: true
          })
        }
      })

      /* ── 7. SCROLL PROGRESS BAR ── */
      gsap.fromTo('.scroll-progress',
        { scaleX: 0 },
        {
          scaleX: 1, ease: 'none', transformOrigin: 'left center',
          scrollTrigger: {
            trigger: document.body,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.3
          }
        }
      )

      /* ── 8. FOOTER REVEAL ── */
      gsap.from('footer > *', {
        y: 30, opacity: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: 'footer', start: 'top 90%' }
      })

    }, root)

    /* ── MAGNETIC BUTTONS (desktop only) ── */
    let cleanupMagnetic = () => {}
    if (!isTouchDevice()) {
      const btns = root.current?.querySelectorAll('.magnetic') || []
      const handlers = []
      btns.forEach(btn => {
        const move = (e) => {
          const r = btn.getBoundingClientRect()
          const x = e.clientX - r.left - r.width / 2
          const y = e.clientY - r.top - r.height / 2
          gsap.to(btn, { x: x * 0.28, y: y * 0.28, duration: 0.4, ease: 'power2.out' })
        }
        const leave = () =>
          gsap.to(btn, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.35)' })
        btn.addEventListener('mousemove', move)
        btn.addEventListener('mouseleave', leave)
        handlers.push(() => {
          btn.removeEventListener('mousemove', move)
          btn.removeEventListener('mouseleave', leave)
        })
      })
      cleanupMagnetic = () => handlers.forEach(h => h())
    }

    /* refresh once images settle */
    const refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 450)

    return () => {
      clearTimeout(refreshTimer)
      cleanupMagnetic()
      ctx.revert()
    }
  }, [])

  return (
    <main ref={root}>
      {/* ── SCROLL PROGRESS BAR ── */}
      <div className='scroll-progress' aria-hidden='true' />

      {/* ── NAV ── */}
      <header className='site-nav'>
        <a className='nav-logo' href='#top'>A<span>2K26</span></a>
        <nav>
          <a href='#about'>THE EVENT</a>
          <a href='#when'>COUNTDOWN</a>
          <a href='#location'>LOCATION</a>
        </nav>
        <button className='sound-toggle' onClick={toggleMusic}>
          <Volume2 size={16} />
          {musicOn ? 'SOUND ON' : 'SOUND OFF'}
        </button>
      </header>

      {/* ── HERO ── */}
      <section id='top' className='main-hero'>
        <img
          className='hero-image'
          src='/images/vice-city.jpg.webp'
          alt='Neon city at night'
          loading='eager'
          decoding='async'
        />
        <div className='hero-overlay' />

        <div className='hero-copy'>
          <p className='hero-overline'>CMR UNIVERSITY · LAKESIDE CAMPUS PRESENTS</p>
          <h1>AAGAMANA<br /><span>2K26</span></h1>
          <p className='hero-tagline'>NEW FACES. NEW STORIES. ONE LEGENDARY DAY.</p>
          <a className='hero-cta magnetic' href='#about'>
            DISCOVER THE DAY <ArrowUpRight size={17} />
          </a>
        </div>

        <div className='hero-bottom'>
          <span>29 DECEMBER 2026</span>
          <span>BENGALURU, INDIA</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>

        <div className='scroll-hint' aria-hidden='true'><span /></div>
      </section>

      {/* ── MARQUEE TICKER ── */}
      <div className='marquee' aria-hidden='true'>
        <div className='marquee-inner'>
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i}>{item}<i>✦</i></span>
          ))}
        </div>
      </div>

      {/* ── ABOUT ── */}
      <section id='about' className='about-section section-pad'>
        <div className='section-index reveal'>01 / THE BEGINNING</div>
        <div className='about-content'>
          <p className='pink-label reveal'>WELCOME TO A NEW CHAPTER</p>
          <h2 className='reveal'>
            THIS IS WHERE<br /><em>IT ALL BEGINS.</em>
          </h2>
          <p className='about-description reveal'>
            AAGAMANA 2K26 is more than a fresher's day. It's the first chapter
            of your campus story — a day to meet your people, make memories,
            own the dance floor and start something unforgettable.
          </p>
          <div className='about-meta reveal'>
            <span><CalendarDays /> 29 DECEMBER 2026</span>
            <span><MapPin /> CMR UNIVERSITY, LAKESIDE CAMPUS</span>
          </div>
        </div>
        <img
          className='about-art'
          src='/images/Brian_Heder_phone.webp'
          alt=''
          loading='lazy'
          decoding='async'
        />
      </section>

      {/* ── COUNTDOWN ── */}
      <section id='when' className='countdown-section section-pad'>
        <div className='section-index reveal'>02 / THE COUNTDOWN</div>
        <p className='pink-label reveal'>THE DAY IS APPROACHING</p>
        <h2 className='reveal'>
          THE CITY<br /><em>AWAITS.</em>
        </h2>
        <Countdown />
        <p className='countdown-note reveal'>UNTIL WE MAKE THIS DAY OURS</p>
      </section>

      {/* ── LOCATION ── */}
      <section id='location' className='location-section section-pad'>
        <div className='section-index reveal'>03 / THE DESTINATION</div>
        <div className='location-copy'>
          <p className='pink-label reveal'>SET YOUR DESTINATION</p>
          <h2 className='reveal'>
            MEET YOU<br /><em>AT THE AMPHITHEATRE.</em>
          </h2>
          <p className='reveal'>
            SSCS Building Amphitheatre<br />
            CMR University, Lakeside Campus<br />
            Bengaluru, Karnataka
          </p>
          <a
            className='hero-cta magnetic reveal'
            href='https://www.google.com/maps/search/?api=1&query=CMR+University+Lakeside+Campus+Bengaluru'
            target='_blank'
            rel='noreferrer'
          >
            GET DIRECTIONS <ArrowUpRight size={17} />
          </a>
        </div>
        <div className='location-image'>
          <img
            src='/images/Raul_Bautista_phone.webp'
            alt=''
            loading='lazy'
            decoding='async'
          />
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer>
        <a className='footer-logo' href='#top'>AAGAMANA <span>2K26</span></a>
        <p>ONE DAY. A THOUSAND STORIES.</p>
        <small>CMR UNIVERSITY · LAKESIDE CAMPUS · 29.12.2026</small>
      </footer>
    </main>
  )
}