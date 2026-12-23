import { lazy, Suspense, useEffect, useState } from 'react'
import { NavLink, Link, Outlet, useLocation } from 'react-router-dom'
import { useContent } from '../content'
import Ripples from './Ripples'
import WaterBackground from './WaterBackground'
import HeartIntro from './HeartIntro'
import Optional from './Optional'

// footer flower shares the three.js chunk with the hero
const SteelBloom = lazy(() => import('./SteelBloom'))

const INTRO_KEY = 'hc-intro-seen'
const seen = () => { try { return sessionStorage.getItem(INTRO_KEY) === '1' } catch { return false } }

export default function Layout() {
  const { site, settings, preview } = useContent()
  const wantIntro = settings.variants.intro === 'heart'
  // Once per visit on the deployed site; on every page load in local development; in the lab preview,
  // every time the option is switched on. Plays with reduced motion too (owner's call: it is a short,
  // skippable intro); click or any key skips it.
  const [intro, setIntro] = useState(() => wantIntro && (preview || import.meta.env.DEV || !seen()))
  useEffect(() => { if (preview) setIntro(wantIntro) }, [preview, wantIntro])
  const endIntro = () => { setIntro(false); try { sessionStorage.setItem(INTRO_KEY, '1') } catch { /* private mode */ } }
  const [first, ...rest] = site.identity.name.split(' ')
  const { pathname } = useLocation()
  const onHome = pathname === '/'
  // Light nav while it sits over the dark editorial hero; normal once the hero has scrolled past.
  const darkHero = onHome && settings.variants.heroLayout === 'editorial'
  const [overHero, setOverHero] = useState(true)
  useEffect(() => {
    if (!darkHero) return
    const check = () => {
      const hero = document.querySelector('.hero-e')
      setOverHero(!!hero && hero.getBoundingClientRect().bottom > window.innerHeight * 0.18 + 140)
    }
    check()
    window.addEventListener('scroll', check, { passive: true })
    window.addEventListener('resize', check)
    return () => { window.removeEventListener('scroll', check); window.removeEventListener('resize', check) }
  }, [darkHero])
  // "HC" at the top; once the big hero name has scrolled away (or, on other pages, once you start scrolling)
  // the monogram becomes the full name, so it's always clear whose work this is
  const [showFull, setShowFull] = useState(false)
  useEffect(() => {
    const check = () => {
      const big = onHome && document.querySelector('.hero-e__title')
      setShowFull(big ? big.getBoundingClientRect().bottom < 72 : window.scrollY > 120)
    }
    check()
    window.addEventListener('scroll', check, { passive: true })
    window.addEventListener('resize', check)
    return () => { window.removeEventListener('scroll', check); window.removeEventListener('resize', check) }
  }, [onHome, pathname])
  const { resume } = site.contact
  const resumeName = `${site.identity.name.replace(/\s+/g, '-')}-Resume.pdf`
  return (
    <>
      {settings.variants.background === 'water' && <WaterBackground />}
      {settings.variants.ripples === 'on' && <Ripples />}
      {intro && <HeartIntro onDone={endIntro} />}
      <a className="skip" href="#main">Skip to content</a>
      <header className={`nav ${darkHero && overHero ? 'nav--dark' : ''}`}>
        {/* initials ("HC") at the top of every page, the full name once scrolled */}
        <Link to="/" className={`nav__name nav__swap ${showFull ? 'is-full' : ''}`} aria-label={`${showFull ? '' : `${first[0]}${rest.map((w) => w[0]).join('')} `}${site.identity.name} — home`}>
          <em className="nav__swapShort" aria-hidden="true">{[first, ...rest].map((w) => w[0]).join('')}</em>
          <em className="nav__swapFull" aria-hidden="true">{site.identity.name}</em>
        </Link>
        <nav aria-label="Primary">
          <NavLink to="/work">Work</NavLink>
          <NavLink to="/about">About</NavLink>
          {resume && <a href={resume} download={resumeName}>Resume</a>}
        </nav>
      </header>
      <main id="main">
        <Outlet />
      </main>
      {/* the About page ends in its own Let's talk card with flowers, so the flower footer is left out there */}
      {pathname !== '/about' && (
        <footer className="footer">
          <Optional><Suspense fallback={null}><SteelBloom variant="footer" /></Suspense></Optional>
        </footer>
      )}
    </>
  )
}
