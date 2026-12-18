// aagamana/src/components/Intro.jsx
import React, { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import './Intro.css'

const characters = [
  { src: '/images/Jason_and_Lucia_09.webp',        name: 'THE BEGINNING', position: '50% 25%' },
  { src: '/images/Jason_and_Lucia_08.webp',        name: 'THE PARTNERS',  position: '50% 25%' },
  { src: '/images/Jason_and_Lucia_Beach_phone.webp', name: 'THE CITY',    position: '50% 25%' },
  { src: '/images/Brian_Heder_phone.webp',         name: 'THE LEGENDS',   position: '50% 30%' },
  { src: '/images/Raul_Bautista_phone.webp',       name: 'THE STREETS',   position: '50% 25%' },
  { src: '/images/Jason_and_Lucia_01_phone.webp',  name: 'THE NIGHT',     position: '50% 25%' }
]

const isTouchDevice = () =>
  typeof window !== 'undefined' &&
  ('ontouchstart' in window || navigator.maxTouchPoints > 0)

export default function Intro ({ onComplete }) {
  const root     = useRef(null)
  const panels   = useRef([])
  const car      = useRef(null)
  const city     = useRef(null)
  const title    = useRef(null)
  const audio    = useRef(null)
  const timeline = useRef(null)

  const [muted,    setMuted]    = useState(true)
  const [loaded,   setLoaded]   = useState(false)
  const [progress, setProgress] = useState(0)

  /* ------------------------------------------------------------------
     GSAP GLOBAL CONFIG — mobile stability
  ------------------------------------------------------------------ */
  useEffect(() => {
    gsap.config({ force3D: true, nullTargetWarn: false })
    gsap.ticker.lagSmoothing(500, 33)
  }, [])

  /* ------------------------------------------------------------------
     1.  PRELOAD + DECODE ALL IMAGES (parallel, no pop-in)
  ------------------------------------------------------------------ */
  useEffect(() => {
    const sources = [
      ...characters.map(c => c.src),
      '/images/buggy-scene.webp',
      '/images/city-night.webp'
    ]

    let done = 0
    let cancelled = false

    const tick = () => {
      if (cancelled) return
      done += 1
      setProgress(Math.round((done / sources.length) * 100))
      if (done === sources.length) setLoaded(true)
    }

    Promise.all(sources.map(src => new Promise(resolve => {
      const img = new Image()
      img.src = src
      if (img.decode) {
        img.decode().then(tick, tick)
      } else {
        img.onload = tick
        img.onerror = tick
      }
    })))

    return () => { cancelled = true }
  }, [])

  /* ------------------------------------------------------------------
     2.  INITIAL HIDDEN STATES — set once, animated away
  ------------------------------------------------------------------ */
  useEffect(() => {
    const slide = (i) => (i % 2 === 0 ? -1 : 1) * 180 // % of own width

    gsap.set('.letterbox-top',    { yPercent: -100 })
    gsap.set('.letterbox-bottom', { yPercent:  100 })

    gsap.set('.opening-label span, .opening-label h2, .opening-label small', { autoAlpha: 0 })

    gsap.set(panels.current, {
      autoAlpha: 0,
      xPercent: (i) => slide(i),
      scaleY: 1.2,
      skewY: (i) => (i % 2 === 0 ? 5 : -5)
    })

    gsap.set('.character-name', { xPercent: -50, autoAlpha: 0, y: 20 })

    gsap.set(car.current,  { autoAlpha: 0, scale: 1.25, xPercent: 6 })
    gsap.set(city.current, { autoAlpha: 0, scale: 1.3 })

    gsap.set('.headlight-beams', { autoAlpha: 0 })
    gsap.set('.car-caption', { xPercent: -50, autoAlpha: 0, y: 18, letterSpacing: '0.15em' })

    gsap.set('.title-eyebrow, .intro-subtitle, .intro-date, .intro-continue',
      { autoAlpha: 0, y: 26 })

    gsap.set(title.current, { autoAlpha: 0, scale: 0.5, y: 70 })
    gsap.set('.title-glow', { autoAlpha: 0 })
    gsap.set('.title-flash', { autoAlpha: 0 })

    return () => { timeline.current?.kill() }
  }, [])

  /* ------------------------------------------------------------------
     3.  SUBTLE MOUSE PARALLAX — desktop only (skipped on touch)
  ------------------------------------------------------------------ */
  useEffect(() => {
    if (isTouchDevice()) return
    if (!city.current) return

    const cityX = gsap.quickTo(city.current, 'x', { duration: 1.4, ease: 'power3.out' })
    const cityY = gsap.quickTo(city.current, 'y', { duration: 1.4, ease: 'power3.out' })

    const onMove = (e) => {
      const nx = (e.clientX / window.innerWidth  - 0.5) * 2
      const ny = (e.clientY / window.innerHeight - 0.5) * 2
      cityX(nx * 12)
      cityY(ny * 8)
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  /* ------------------------------------------------------------------
     4.  THE FAST TIMELINE — ~9 seconds total
  ------------------------------------------------------------------ */
  const buildTimeline = () => {
    const slide = (i) => (i % 2 === 0 ? -1 : 1) * 180

    const tl = gsap.timeline({
      defaults: { ease: 'power3.out' },
      onComplete: () => { /* wait for user tap */ }
    })
    timeline.current = tl

    tl
      /* ── gate exit ────────────────────────────────────────── */
      .to('.gate-inner', { autoAlpha: 0, scale: 0.94, duration: 0.3, ease: 'power2.in' })
      .to('.gate',       { autoAlpha: 0, duration: 0.45, ease: 'power2.inOut' }, '-=0.12')

      /* ── letterbox + darkness ─────────────────────────────── */
      .to('.letterbox-top',    { yPercent: 0, duration: 0.55, ease: 'expo.out' }, '-=0.15')
      .to('.letterbox-bottom', { yPercent: 0, duration: 0.55, ease: 'expo.out' }, '<')
      .to('.intro-darkness',   { autoAlpha: 0, duration: 0.6 }, '<')

      /* ── ACT I · WELCOME TO VICE CITY ─────────────────────── */
      .fromTo('.opening-label span',
        { autoAlpha: 0, y: 20, letterSpacing: '1em' },
        { autoAlpha: 1, y: 0, letterSpacing: '0.55em', duration: 0.55, ease: 'expo.out' },
        '-=0.25')
      .fromTo('.opening-label h2',
        { autoAlpha: 0, scale: 1.7 },
        { autoAlpha: 1, scale: 1, duration: 0.85, ease: 'expo.out' },
        '-=0.45')
      .fromTo('.opening-label small',
        { autoAlpha: 0, y: 14 },
        { autoAlpha: 1, y: 0, duration: 0.45 },
        '-=0.35')
      .to('.opening-label',
        { autoAlpha: 0, scale: 1.12, duration: 0.4, ease: 'power2.in' },
        '+=0.2')

      /* ── ACT II · CHARACTER STRIP — FAST SIDE-BY-SIDE ────── */
      .to(panels.current, {
        autoAlpha: 1,
        xPercent: 0,
        scaleY: 1,
        skewY: 0,
        duration: 0.95,
        ease: 'expo.out',
        stagger: { each: 0.045, from: 'center' }
      }, '-=0.12')

      /* camera push on portraits */
      .to('.character-image', {
        scale: 1.12,
        duration: 1.9,
        ease: 'none'
      }, '-=0.65')

      /* vertical labels */
      .to('.character-name', {
        autoAlpha: 1,
        y: 0,
        duration: 0.35,
        stagger: 0.05
      }, '-=1.5')

      /* ── characters out ──────────────────────────────────── */
      .to(panels.current, {
        xPercent: (i) => slide(i),
        scaleY: 1.18,
        skewY: (i) => (i % 2 === 0 ? 5 : -5),
        autoAlpha: 0,
        duration: 0.55,
        ease: 'expo.in',
        stagger: { each: 0.035, from: 'edges' }
      }, '+=0.35')
      .to('.character-name', {
        autoAlpha: 0, duration: 0.25, stagger: 0.02
      }, '<')

      /* ── flash cut ───────────────────────────────────────── */
      .set('.title-flash', { autoAlpha: 1 })
      .to('.title-flash',  { autoAlpha: 0, duration: 0.3, ease: 'power2.out' })

      /* ── ACT III · THE CAR ───────────────────────────────── */
      .fromTo(car.current,
        { autoAlpha: 0, scale: 1.3, xPercent: 6 },
        { autoAlpha: 1, scale: 1,   xPercent: 0, duration: 0.95, ease: 'expo.out' },
        '-=0.2')
      .to('.car-camera', {
        scale: 1.14, duration: 1.7, ease: 'none'
      }, '<')
      .to('.headlight-beams', {
        autoAlpha: 1, duration: 0.45
      }, '<0.35')
      .to('.car-caption', {
        autoAlpha: 1, letterSpacing: '0.5em', y: 0, duration: 0.5, ease: 'expo.out'
      }, '<0.25')

      /* ── ACT IV · VICE CITY SKYLINE ──────────────────────── */
      .to(car.current, {
        autoAlpha: 0, scale: 1.12, duration: 0.45, ease: 'power2.in'
      }, '+=0.4')
      .fromTo(city.current,
        { autoAlpha: 0, scale: 1.3 },
        { autoAlpha: 1, scale: 1, duration: 1.15, ease: 'expo.out' },
        '-=0.15')
      .to('.city-camera', {
        scale: 1.13, yPercent: -3, duration: 2.2, ease: 'none'
      }, '<')

      /* ── ACT V · TITLE REVEAL ────────────────────────────── */
      .to('.city-shade', {
        backgroundColor: 'rgba(8, 3, 20, 0.68)',
        duration: 0.55
      }, '-=1.65')
      .to('.title-glow', {
        autoAlpha: 1, duration: 0.55
      }, '-=1.35')
      .to('.title-eyebrow', {
        autoAlpha: 1, y: 0, duration: 0.35
      }, '-=1.05')
      .fromTo(title.current,
        { autoAlpha: 0, scale: 0.5, y: 70 },
        { autoAlpha: 1, scale: 1,   y: 0, duration: 0.85, ease: 'expo.out' },
        '-=0.7')
      .fromTo('.intro-title-wrap',
        { x: 0 },
        {
          keyframes: [{ x: -9 }, { x: 7 }, { x: -4 }, { x: 3 }, { x: 0 }],
          duration: 0.4,
          ease: 'power2.out'
        }, '<')
      .set('.title-flash', { autoAlpha: 0.6 })
      .to('.title-flash',  { autoAlpha: 0, duration: 0.45, ease: 'power2.out' }, '<')
      .to('.intro-subtitle', {
        autoAlpha: 1, y: 0, duration: 0.4
      }, '-=0.25')
      .to('.intro-date', {
        autoAlpha: 1, y: 0, duration: 0.35
      }, '-=0.2')
      .to('.intro-continue', {
        autoAlpha: 1, y: 0, duration: 0.35
      }, '-=0.18')

      /* ── release letterbox ───────────────────────────────── */
      .to('.letterbox-top',    { yPercent: -100, duration: 0.55, ease: 'expo.inOut' }, '-=0.08')
      .to('.letterbox-bottom', { yPercent:  100, duration: 0.55, ease: 'expo.inOut' }, '<')

    return tl
  }

  /* ------------------------------------------------------------------
     5.  START (gate tap → audio + timeline)
  ------------------------------------------------------------------ */
  const start = async () => {
    if (!loaded) return

    if (audio.current) {
      audio.current.volume = 0
      audio.current.play()
        .then(() => {
          setMuted(false)
          gsap.to(audio.current, { volume: 0.55, duration: 1.8, ease: 'power1.out' })
        })
        .catch(() => { /* autoplay blocked — fine */ })
    }

    buildTimeline()
  }

  const toggleSound = () => {
    if (!audio.current) return
    if (muted) {
      audio.current.play()
        .then(() => {
          gsap.to(audio.current, { volume: 0.55, duration: 0.6 })
          setMuted(false)
        })
        .catch(() => {})
    } else {
      gsap.to(audio.current, {
        volume: 0, duration: 0.4,
        onComplete: () => audio.current?.pause()
      })
      setMuted(true)
    }
  }

  /* ------------------------------------------------------------------
     6.  EXIT
  ------------------------------------------------------------------ */
  const enter = () => {
    timeline.current?.kill()

    if (audio.current) {
      gsap.to(audio.current, {
        volume: 0, duration: 0.8,
        onComplete: () => audio.current?.pause()
      })
    }

    gsap.to(root.current, {
      autoAlpha: 0, scale: 1.05, duration: 0.75, ease: 'power3.inOut',
      onComplete: () => onComplete()
    })
  }

  /* ------------------------------------------------------------------
     7.  RENDER
  ------------------------------------------------------------------ */
  return (
    <section ref={root} className="intro-screen">

      <audio ref={audio} src="/audio/intro-music.mp3" loop preload="auto" />

      {/* ══════════ GATE ══════════ */}
      <div className="gate">
        <div className="gate-inner">
          <p className="gate-kicker">CMR UNIVERSITY · LAKESIDE CAMPUS</p>
          <h1 className="gate-title">AAGAMANA <span>2K26</span></h1>
          <p className="gate-sub">VICE CITY · 29 · 12 · 2026</p>

          <div className="gate-loader">
            <div className="gate-bar" style={{ width: `${progress}%` }} />
          </div>

          <p className="gate-loading">
            {loaded ? 'SYSTEM READY' : `LOADING ${progress}%`}
          </p>

          <button className="gate-btn" onClick={start} disabled={!loaded}>
            {loaded ? 'ENTER VICE CITY' : 'LOADING…'}
          </button>

          <p className="gate-hint">HEADPHONES RECOMMENDED</p>
        </div>
      </div>

      {/* ══════════ DARKNESS ══════════ */}
      <div className="intro-darkness" />

      {/* ══════════ OPENING LABEL ══════════ */}
      <div className="opening-label">
        <span>WELCOME TO</span>
        <h2>VICE CITY</h2>
        <small>EVERY CITY HAS A STORY</small>
      </div>

      {/* ══════════ CHARACTER STRIP ══════════ */}
      <div className="character-stage">
        {characters.map((character, index) => (
          <div
            className="character-panel"
            key={character.src}
            ref={el => { panels.current[index] = el }}
          >
            <img
              className="character-image"
              src={character.src}
              alt=""
              loading="eager"
              decoding="async"
              style={{ objectPosition: character.position }}
            />
            <div className="character-overlay" />
            <span className="character-name">{character.name}</span>
          </div>
        ))}
      </div>

      {/* ══════════ CAR ══════════ */}
      <div ref={car} className="intro-car">
        <div className="car-camera">
          <img src="/images/buggy-scene.webp" alt="" loading="eager" decoding="async" />
          <div className="car-shade" />
          <div className="headlight-beams">
            <div className="headlight headlight-left" />
            <div className="headlight headlight-right" />
          </div>
          <div className="car-caption">THE NIGHT IS JUST BEGINNING</div>
        </div>
      </div>

      {/* ══════════ CITY ══════════ */}
      <div ref={city} className="intro-city">
        <div className="city-camera">
          <img src="/images/city-night.webp" alt="" loading="eager" decoding="async" />
          <div className="city-shade" />
        </div>
      </div>

      {/* ══════════ EFFECTS ══════════ */}
      <div className="cinematic-vignette" />
      <div className="scanlines" />
      <div className="intro-grain" />
      <div className="title-glow" />
      <div className="title-flash" />
      <div className="letterbox letterbox-top" />
      <div className="letterbox letterbox-bottom" />

      {/* ══════════ CONTROLS ══════════ */}
      <button className="sound-control" onClick={toggleSound}>
        {muted ? '♫ SOUND OFF' : '♫ SOUND ON'}
      </button>
      <button className="skip-button" onClick={enter}>SKIP ↗</button>

      {/* ══════════ TITLE ══════════ */}
      <div className="intro-title-wrap">
        <div className="title-eyebrow">CMR UNIVERSITY · LAKESIDE CAMPUS</div>
        <h1 ref={title} className="event-title">
          AAGAMANA
          <span>2K26</span>
        </h1>
        <p className="intro-subtitle">THE CITY IS YOURS. THE NIGHT IS OURS.</p>
        <p className="intro-date">29 DECEMBER 2026 · BENGALURU</p>
        <button className="intro-continue" onClick={enter}>
          ENTER THE EXPERIENCE ↗
        </button>
      </div>

    </section>
  )
}