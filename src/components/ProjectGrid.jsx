import { Link } from 'react-router-dom'
import { Reveal, MediaSlot } from './bits'

// Grid of project cards: whole cover (never cropped), title, one-line summary, then "View →" with tags.
// Card format adapted from a reference work page (pramitranjan-portfolio.vercel.app/work); colours and type are this site's.
// Hover / keyboard focus (from the owner's earlier site): the card lifts with an accent border, an optional
// second image fades in, and a dark gradient reveals tags, the summary and "View case study →".
// headingLevel: card titles are h3 under a section's h2 (Home), h2 directly under the page h1 (Work)
export default function ProjectGrid({ projects, headingLevel = 3 }) {
  const H = `h${headingLevel}`
  return (
    <ul className="pgrid">
      {projects.map((p, i) => (
        <Reveal as="li" key={p.id} delay={i * 70}>
          <Link to={`/work/${p.slug}`} className="pcard">
            <div className="pcard__media">
              <MediaSlot media={{ ...p.cover, alt: '', caption: '', fit: 'contain' }} ratio="16 / 10" label="Project cover" />
              {p.cardHover?.src && (
                <img className="pcard__hoverImg" src={p.cardHover.src} alt="" loading="lazy" decoding="async" />
              )}
              <div className="pcard__overlay" aria-hidden="true">
                <div className="pcard__chips">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
                <p className="pcard__overlaySum">{p.summary}</p>
                <span className="pcard__overlayCta">View case study <span>→</span></span>
              </div>
            </div>
            <H className={`pcard__title ${p.scaffold ? 'is-draft' : ''}`}>{p.title}</H>
            <span className="pcard__arrow" aria-hidden="true">→</span>
            <p className={`pcard__sum ${p.scaffold ? 'is-draft' : ''}`}>{p.summary}</p>
            <div className="pcard__foot">
              <span className="pcard__view">View <span aria-hidden="true">→</span></span>
              {/* chips: the project type and its year (first and last tag) */}
              <span className="pcard__tags">{[p.tags[0], p.tags.length > 1 && p.tags[p.tags.length - 1]].filter(Boolean).map((t) => <span key={t} className="chip">{t}</span>)}</span>
            </div>
          </Link>
        </Reveal>
      ))}
    </ul>
  )
}
