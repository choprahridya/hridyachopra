import { useEffect, useRef, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { useContent, projectBySlug, redirectFor } from '../content'
import { Reveal, Copy, MediaSlot, usePageMeta } from '../components/bits'
import NotFound from './NotFound'

// Wide images (landscape boards, screen sets) read better full-width than side by side.
const isWide = (m) => {
  const [w, h] = String(m.ratio || '').split('/').map(Number)
  return w / h > 1.25
}

const META = [
  ['role', 'Role'],
  ['timeline', 'Timeline'],
  ['team', 'Team'],
  ['context', 'Context'],
]

// "Try it live" button, for projects with a public URL (project.live)
const LiveLink = ({ live }) => (
  <a className="case__live" href={live.url} target="_blank" rel="noreferrer">{live.label} <span aria-hidden="true">↗</span></a>
)

const TLDR = [['problem', 'Problem'], ['did', 'What I did'], ['result', 'Result']]

// the visible caption comes first so voice control can match it
const zoomLabel = (m) => [m.caption, `Open image full size${m.alt ? `: ${m.alt}` : ''}`].filter(Boolean).join('. ');

export default function Project() {
  const { slug } = useParams()
  const { site, preview } = useContent()
  const found = projectBySlug(site, slug)
  const p = found && (!found.hidden || preview) ? found : null
  const moved = !found && redirectFor(site, slug)
  const sections = p ? p.sections.filter((s) => !s.hidden) : []
  const [current, setCurrent] = useState(null)
  // Full-size viewer for big boards (research boards, style guides, journey maps): a native <dialog>,
  // so Esc closes it and focus returns to the image that opened it.
  const zoomRef = useRef(null)
  const [zoom, setZoom] = useState(null)
  const openZoom = (m) => { setZoom(m); requestAnimationFrame(() => zoomRef.current?.showModal()) }
  const closeZoom = () => zoomRef.current?.close()
  usePageMeta(p ? `${p.title} — ${site.identity.name}` : `Not found — ${site.identity.name}`, p?.summary)

  useEffect(() => {
    if (!p) return
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setCurrent(e.target.id)),
      { rootMargin: '-40% 0px -55% 0px' }
    )
    sections.forEach((s) => {
      const el = document.getElementById(s.id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [p, sections.map((s) => s.id).join()])

  if (moved) return <Navigate to={`/work/${moved.slug}`} replace />
  if (!p) return <NotFound />

  return (
    <article className="case">
      <header className="wrap case__head">
        <Reveal><Link to="/work" className="textlink back"><span aria-hidden="true">←</span> All work</Link></Reveal>
        <div className="case__top">
        <div className="case__lead">
        <Reveal as="p" className="eyebrow" delay={60}>UX case study · {p.tags.join(' · ')}</Reveal>
        <Reveal as="h1" className={`case__title ${p.scaffold ? 'is-draft' : ''}`} delay={120}>{p.title}</Reveal>
        {p.aka && <Reveal as="p" className="case__aka" delay={160}>{p.aka}</Reveal>}
        <Reveal delay={180}><Copy value={p.summary} className="lede case__sum" /></Reveal>
        {p.live && <Reveal delay={200}><LiveLink live={p.live} /></Reveal>}
        </div>
        <Reveal as="dl" className="case__meta" delay={240}>
          {META.filter(([k]) => p.meta[k]).map(([k, label]) => (
            <div key={k}>
              <dt>{label}</dt>
              <Copy as="dd" value={p.meta[k]} />
            </div>
          ))}
        </Reveal>
        </div>
        {p.tldr && (
          <Reveal as="dl" className="case__tldr" delay={280}>
            {TLDR.filter(([k]) => p.tldr[k]).map(([k, label]) => (
              <div key={k}><dt>{(k === 'did' && p.tldr.didLabel) || label}</dt><dd>{p.tldr[k]}</dd></div>
            ))}
          </Reveal>
        )}
      </header>

      <Reveal className="wrap case__cover">
        <MediaSlot media={p.cover} />
      </Reveal>

      <div className="wrap case__body">
        <nav className="case__toc" aria-label="Sections">
          {/* --toc-h ≈ list height (≈40px a row) so the sticky list rests in the vertical middle of the screen */}
          <ol style={{ '--toc-h': `${sections.length * 40}px` }}>
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className={current === s.id ? 'is-current' : ''}>{s.label}</a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="case__sections">
          {sections.map((s) => (
            <section key={s.id} id={s.id} className="case__section">
              {s.title ? (
                <Reveal>
                  <p className="eyebrow">{s.label}</p>
                  <h2 className="h3 case__secTitle">{s.title}</h2>
                </Reveal>
              ) : <Reveal as="h2" className="h3">{s.label}</Reveal>}
              {s.body && (
                <Reveal delay={80} className="case__text">
                  {String(s.body).split(/\n\s*\n/).map((para, i) => <Copy key={i} value={para.trim()} />)}
                </Reveal>
              )}
              {s.rows?.length > 0 && (
                <Reveal as="dl" className="case__rows" delay={100}>
                  {s.rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
                </Reveal>
              )}
              {s.cards?.length > 0 && (
                <Reveal className="case__cards" delay={100}>
                  {s.cards.map((c) => (
                    <div key={c.title} className="fcard">
                      <h3 className="fcard__title">{c.title}</h3>
                      {c.big && <p className="fcard__big">{c.big}</p>}
                      {c.items && <dl className="fcard__items">{c.items.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
                      {c.text && <p>{c.text}</p>}
                      {c.note && <p className="fcard__note">{c.note}</p>}
                      {c.strong && <p className="fcard__strong">{c.strong}</p>}
                    </div>
                  ))}
                </Reveal>
              )}
              {s.media && (
                <Reveal delay={120}>{s.media.src
                  ? <button type="button" className="case__zoom" onClick={() => openZoom(s.media)} aria-label={zoomLabel(s.media)}><MediaSlot media={s.media} /><span className="case__zoomHint" aria-hidden="true">⤢</span></button>
                  : <MediaSlot media={s.media} />}</Reveal>
              )}
              {s.gallery?.length > 0 && (
                <Reveal delay={120} className={`case__gallery ${s.layout ? `is-${s.layout}` : s.gallery.length === 1 || s.gallery.every(isWide) ? 'is-single' : ''}`}>
                  {s.gallery.map((m, i) => m.src
                    ? <button key={i} type="button" className="case__zoom" onClick={() => openZoom(m)} aria-label={zoomLabel(m)}><MediaSlot media={m} /><span className="case__zoomHint" aria-hidden="true">⤢</span></button>
                    : <MediaSlot key={i} media={m} />)}
                </Reveal>
              )}
              {s.galleryNote && <p className="case__note">{s.galleryNote}</p>}
              {s.live && p.live && <div><LiveLink live={p.live} /></div>}
            </section>
          ))}
        </div>
      </div>
      <dialog ref={zoomRef} className="zoom" onClose={() => setZoom(null)} onClick={(e) => { if (e.target === e.currentTarget) closeZoom() }} aria-label={zoom?.alt || 'Image'}>
        {zoom && <img className="zoom__img" src={zoom.src} alt={zoom.alt || ''} />}
        <button type="button" className="zoom__close" onClick={closeZoom} aria-label="Close full-size image">×</button>
      </dialog>
    </article>
  )
}
