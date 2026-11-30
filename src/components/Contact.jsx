import { useContent } from '../content'
import { Reveal } from './bits'

// Closing invitation. Only links that actually exist are rendered.
export default function Contact() {
  const { site } = useContent()
  const { email, linkedin } = site.contact // under "Let's talk": Email and LinkedIn only
  const connect = site.about?.connect
  const links = [
    email && { label: 'Email', href: `mailto:${email}` },
    linkedin && { label: 'LinkedIn', href: linkedin },
  ].filter(Boolean)

  return (
    <section id="contact" className="wrap section closing">
      <Reveal>
        <h2 className="closing__title">Let’s <em>talk.</em></h2>
        {(site.home?.contactLine || connect?.text) && <p className="closing__line">{site.home?.contactLine || connect.text}</p>}
      </Reveal>
      <Reveal className="closing__links" delay={120}>
        {links.length ? (
          links.map((l) => (
            <a key={l.label} href={l.href} className="textlink" download={l.download || undefined} target={l.download || l.href.startsWith('mailto:') ? undefined : '_blank'} rel="noreferrer">
              {l.label} <span aria-hidden="true">{l.download ? '↓' : '↗'}</span>
            </a>
          ))
        ) : (
          <p className="is-draft" data-scaffold>[Email · LinkedIn · Resume]</p>
        )}
      </Reveal>
    </section>
  )
}
