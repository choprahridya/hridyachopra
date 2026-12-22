import { lazy, Suspense } from 'react'
import { useContent } from '../content'
import Optional from '../components/Optional'
import { Reveal, Copy, MediaSlot, usePageMeta } from '../components/bits'

// About page, laid out after the owner's mockup (inspiration, not a copy), with her own content only:
// left column — portrait, name and role, Email / LinkedIn, focus areas (skills) and tools;
// right column — "A little about me." with her paragraphs, Education and Experience as compact timelines
// (company logo where one exists, otherwise a quiet initials badge); a rounded "Let's talk." banner to close.
const SteelBloom = lazy(() => import('../components/SteelBloom'))

const linkedinHandle = (url) => url.replace(/\/+$/, '').split('/').pop() || url
// "SCAD (Savannah College of Art and Design)" → ["SCAD", "Savannah College of Art and Design"]
const splitName = (t) => { const m = String(t).match(/^(.*?)\s*\((.*)\)\s*$/); return m ? [m[1], m[2]] : [t, ''] }
const initials = (s) => String(s).split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase()

const MailIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="M4 7l8 6 8-6" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
)
const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><rect x="3" y="3" width="18" height="18" rx="3" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="M8 10.5V17M8 7.5v.01M11.5 17v-6.5M11.5 13.2c0-1.6 1-2.7 2.4-2.7s2.1 1 2.1 2.6V17" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
)

export default function About() {
  const { about, contact, identity, meta } = useContent().site
  usePageMeta(meta.about.title, meta.about.description)
  const education = about.education.filter((e) => !e.hidden)
  const experience = about.experience.filter((e) => !e.hidden)
  const words = String(about.heading || 'About me').replace(/\.$/, '').split(' ')
  const accent = words.length > 2 ? words.slice(-2).join(' ') : ''
  const lead = accent ? words.slice(0, -2).join(' ') : words.join(' ')

  return (
    <div className="ab ab2">
      <div className="ab2__grid">
        <aside className="ab2__side">
          <Reveal className="ab2__portrait"><MediaSlot media={{ ...about.portrait, ratio: '4 / 5' }} /></Reveal>
          <Reveal className="ab2__who">
            <p className="ab2__name">{identity.name}</p>
            <p className="ab2__role">{identity.discipline} · SCAD</p>
          </Reveal>
          <Reveal className="ab2__block ab2__links">
            {contact.email && <a href={`mailto:${contact.email}`}><MailIcon /> Email <span aria-hidden="true">↗</span></a>}
            {contact.linkedin && <a href={contact.linkedin} target="_blank" rel="noreferrer" aria-label={`LinkedIn: ${linkedinHandle(contact.linkedin)}`}><LinkedInIcon /> LinkedIn <span aria-hidden="true">↗</span></a>}
          </Reveal>
          {about.skills?.length > 0 && (
            <Reveal className="ab2__block">
              <h2 className="ab2__label">Skills</h2>
              <ul className="ab2__tools">{about.skills.map((s) => <li key={s}>{s}</li>)}</ul>
            </Reveal>
          )}
          {about.tools?.length > 0 && (
            <Reveal className="ab2__block">
              <h2 className="ab2__label">Tools</h2>
              <ul className="ab2__tools">{about.tools.map((t) => <li key={t}>{t.replace(/^Adobe\s+/, '')}</li>)}</ul>
            </Reveal>
          )}
        </aside>

        <div className="ab2__main">
          <Reveal as="section" aria-labelledby="about-heading" className="ab2__intro">
            <h1 id="about-heading" className="ab2__h1">{lead}{accent && <> <em>{accent}</em></>}<span className="ab2__stop">.</span></h1>
            {about.paragraphs.map((p, i) => <Copy key={i} value={p} className="ab2__p" />)}
          </Reveal>

          {education.length > 0 && (
            <Reveal as="section" aria-labelledby="edu-heading" className="ab2__sec">
              <h2 id="edu-heading" className="ab2__h2">Education</h2>
              <ol className="ab2__tl">
                {education.map((e) => {
                  const [short, long] = splitName(e.title)
                  return (
                    <li key={e.id}>
                      {e.years && <p className="ab2__when">{e.years}</p>}
                      <h3 className="ab2__title">{short}{long && <> — {long}</>}</h3>
                      {e.detail && <p className="ab2__detail">{e.detail}</p>}
                    </li>
                  )
                })}
              </ol>
            </Reveal>
          )}

          {experience.length > 0 && (
            <Reveal as="section" aria-labelledby="exp-heading" className="ab2__sec">
              <h2 id="exp-heading" className="ab2__h2">Experience</h2>
              <ol className="ab2__tl">
                {experience.map((e) => (
                  <li key={e.id} className="ab2__job">
                    <div>
                      {e.dates && <p className="ab2__when">{e.dates}</p>}
                      <h3 className="ab2__title"><span className="ab2__org">{e.org}</span>{e.role && <span className="ab2__jobRole"> · {e.role}</span>}</h3>
                      {e.description && <p className="ab2__desc">{e.description}</p>}
                    </div>
                    {e.logo
                      ? <img className="ab2__logo" src={e.logo} alt="" loading="lazy" />
                      : <span className="ab2__logo ab2__logo--mono" aria-hidden="true">{initials(e.org)}</span>}
                  </li>
                ))}
              </ol>
            </Reveal>
          )}
        </div>
      </div>

      {/* closing card, matched to the owner's mockup: a wide rounded panel at the very bottom of the page holding a
          large glass flower cut by its left edge, two small flowers rising from its lower edge, a drifting petal,
          and centred "Hiring a UX intern?" / "Let's talk." / Email · LinkedIn · Resume. It replaces the flower footer here. */}
      <section className="ab2__talk" aria-label="Let’s talk">
        <div className="ab2__fl ab2__fl--big"><Optional><Suspense fallback={null}><SteelBloom variant="corner" /></Suspense></Optional></div>
        <div className="ab2__fl ab2__fl--sm1"><Optional><Suspense fallback={null}><SteelBloom variant="corner" /></Suspense></Optional></div>
        <div className="ab2__fl ab2__fl--sm2"><Optional><Suspense fallback={null}><SteelBloom variant="corner" /></Suspense></Optional></div>
        <svg className="ab2__petal" viewBox="0 0 40 80" aria-hidden="true" focusable="false"><defs><linearGradient id="ab2-petal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c9d8ff" stopOpacity="0.9" /><stop offset="1" stopColor="#4b6fe0" stopOpacity="0.55" /></linearGradient></defs><path d="M20 2 C 34 18, 38 44, 22 78 C 6 50, 4 22, 20 2 Z" fill="url(#ab2-petal)" /><path d="M20 6 C 22 30, 22 52, 22 76" stroke="#e6edff" strokeOpacity="0.6" strokeWidth="1" fill="none" /></svg>
        <div className="ab2__talkText">
          <p className="ab2__talkKicker">Hiring a UX intern?</p>
          <p className="ab2__talkTitle"><em>Let’s talk.</em></p>
          <div className="ab2__talkLinks">
            {contact.email && <a className="textlink" href={`mailto:${contact.email}`}>Email <span aria-hidden="true">↗</span></a>}
            {contact.linkedin && <a className="textlink" href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>}
            {contact.resume && <a className="textlink" href={contact.resume} target="_blank" rel="noreferrer">Resume <span aria-hidden="true">↗</span></a>}
          </div>
        </div>
      </section>
    </div>
  )
}
