import { lazy, Suspense } from 'react'
import Optional from './Optional'

// three.js is large: load the 3D bloom as its own chunk so the text paints first
const SteelBloom = lazy(() => import('./SteelBloom'))

// Landing hero, laid out after the owner's mockup: the 3D steel-and-glass bloom (SteelBloom) top-right with two
// thin orbit rings, and on the left a spaced "Hi, I'm", the name with a blue full stop, a two-line statement
// ending in an italic accent word, one line of what/where, two pill buttons, and a "scroll to explore" cue.
// Copy comes from site.home.hero (falls back to identity.statement).
export default function HeroEditorial({ identity, home }) {
  const [first, ...rest] = identity.name.split(' ')
  const hero = home?.hero || {}
  const lines = hero.statement || [identity.statement.lead]
  const emphasis = hero.emphasis ?? identity.statement.emphasis

  return (
    <section className="hero-e" aria-label="Introduction">
      <Optional><Suspense fallback={null}><SteelBloom /></Suspense></Optional>
      <svg className="hero-e__waves" viewBox="0 0 1440 160" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d="M0 90 C 260 40, 520 130, 780 92 S 1240 40, 1440 70" />
        <path d="M0 120 C 300 80, 560 150, 860 118 S 1260 80, 1440 104" />
      </svg>

      <div className="hero-e__inner wrap">
        <p className="hero-e__hi">Hi, I’m</p>
        <h1 className="hero-e__title" aria-label={identity.name}>
          <span className="line"><span className="hero-e__first">{first}</span></span>
          {rest.length > 0 && <span className="line"><span className="hero-e__last">{rest.join(' ')}</span></span>}
        </h1>
        {hero.meta?.length > 0 && (
          <p className="hero-e__role">{hero.meta.map((m, i) => <span key={m}>{i > 0 && <span className="sep" aria-hidden="true">·</span>}{m}</span>)}</p>
        )}
        <p className="hero-e__statement">
          {lines.map((l, i) => (
            <span key={i} className="hero-e__sline">
              {l}{i === lines.length - 1 && emphasis && <> <em>{emphasis}</em></>}
            </span>
          ))}
        </p>
      </div>

      <a href="#selected" className="hero-e__scroll" tabIndex={-1} aria-hidden="true">
        Scroll to explore
        <span className="hero-e__scrollArrow">↓</span>
      </a>
    </section>
  )
}
