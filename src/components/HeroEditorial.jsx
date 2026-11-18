import { lazy, Suspense } from 'react'
import { Link } from 'react-router-dom'
import Optional from './Optional'

// three.js is large: load the 3D bloom as its own chunk so the text paints first
const SteelBloom = lazy(() => import('./SteelBloom'))

// Landing hero, "editorial" version: full-bleed 3D steel-and-glass bloom (SteelBloom) on a dark starry sky,
// running under the nav and fading into the page below. Text after the owner's earlier layout: a small
// "Hi, I'm", the name large and bold with a full stop, one line saying what she does and where, the
// statement in a quieter tone, and one text link to the work. The heart lives in the opening animation only.
export default function HeroEditorial({ identity, about }) {
  const [first, ...rest] = identity.name.split(' ')
  const statement = `${identity.statement.lead} ${identity.statement.emphasis || ''}`.trim()

  const edu = about.education.find((e) => !e.hidden)
  // "UX design student at SCAD." from "BFA UX Design" + "SCAD (Savannah College…)"
  const role = edu && `${edu.detail.split(' · ')[0].replace(/^(BFA|BA|BS|MFA|MA|MS)\s+/i, '').toLowerCase().replace(/^ux/, 'UX')} student at ${edu.title.split(' (')[0]}.`

  return (
    <section className="hero-e" aria-label="Introduction">
      <Optional><Suspense fallback={null}><SteelBloom /></Suspense></Optional>
      <div className="hero-e__inner wrap">
        <p className="hero-e__hi">Hi, I’m</p>
        <h1 className="hero-e__title" aria-label={identity.name}>
          <span className="line"><span className="hero-e__first">{first}</span></span>
          {rest.length > 0 && <span className="line"><span className="hero-e__last">{rest.join(' ')}<span className="hero-e__dot">.</span></span></span>}
        </h1>
        <div className="hero-e__about">
          {role && <p className="hero-e__role">{role}</p>}
          <p className="hero-e__note">{statement}</p>
        </div>
        <div className="hero-e__links">
          <a href="#selected" className="textlink">View selected work</a>
        </div>
      </div>
    </section>
  )
}
