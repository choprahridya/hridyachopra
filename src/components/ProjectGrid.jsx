import { Link } from 'react-router-dom'
import { Reveal, MediaSlot } from './bits'

// Grid of project cards: whole cover (never cropped), title, one-line summary, then "View →" with tags.
// Card format adapted from a reference work page (pramitranjan-portfolio.vercel.app/work); colours and type are this site's.
// Hover / keyboard focus (from the owner's earlier site): the card lifts with an accent border, an optional
// second image fades in, and a dark gradient reveals tags, the summary and "View case study →".
// headingLevel: card titles are h3 under a section's h2 (Home), h2 directly under the page h1 (Work)
// first sentence of a text block (used for the hover line)
const firstSentence = (t) => (typeof t === 'string' ? (t.match(/^[\s\S]*?[.!?](?=\s|$)/) || [t])[0].trim() : '')

// soon: optional text for a quiet placeholder card after the projects (e.g. "More blossoming soon")
export default function ProjectGrid({ projects, headingLevel = 3, soon }) {
  const H = `h${headingLevel}`
  return (
    <ul className="pgrid">
      {projects.map((p, i) => (
        <Reveal as="li" key={p.id} delay={i * 70}>
          <Link to={`/work/${p.slug}`} className="pcard">
            <div className="pcard__media">
              {p.badge && <span className="pcard__badge">{p.badge}</span>}
              <MediaSlot media={{ ...(p.cardCover || p.cover), alt: '', caption: '', fit: 'contain' }} ratio="16 / 10" label="Project cover" />
              {p.cardHover?.src && (
                <img className="pcard__hoverImg" src={p.cardHover.src} alt="" loading="lazy" decoding="async" />
              )}
              <div className="pcard__overlay" aria-hidden="true">
                <div className="pcard__chips">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
                <p className="pcard__overlaySum">{p.summary}</p>
                <span className="pcard__overlayCta">View case study <span>→</span></span>
              </div>
            </div>
            {/* Two text layers stacked in one cell: at rest the summary and "View →" with tags; on hover the
                panel slides up over the image and shows the tags, a short rule and the project's problem line. */}
            <div className="pcard__body">
              <H className={`pcard__title ${p.scaffold ? 'is-draft' : ''} ${p.hideCardTitle ? 'sr-only' : ''}`}>{p.title}</H>
              {p.aka && <p className="pcard__aka">{p.aka}</p>}
              <div className="pcard__layers">
                <div className="pcard__rest">
                  <p className={`pcard__sum ${p.scaffold ? 'is-draft' : ''}`}>{p.summary}</p>
                  <div className="pcard__foot">
                    <span className="pcard__view">View</span>
                    <span className="pcard__tags">{p.tags.slice(0, -1).join(' · ') || p.tags.join(' · ')}</span>
                  </div>
                </div>
                <div className="pcard__hover" aria-hidden="true">
                  <p className="pcard__kicker">{p.hoverKicker || p.tags.join(' · ')}</p>
                  <span className="pcard__rule" />
                  <p className="pcard__more">{p.hoverText || firstSentence(p.sections?.[1]?.body) || p.summary}</p>
                </div>
              </div>
            </div>
          </Link>
        </Reveal>
      ))}
      {soon && (
        <Reveal as="li" delay={projects.length * 70} className="pcard-soon">
          <img className="pcard-soon__flower" src="/media/lotus-small-a.webp" alt="" aria-hidden="true" />
          <p className="pcard-soon__text">{soon}</p>
        </Reveal>
      )}
    </ul>
  )
}
