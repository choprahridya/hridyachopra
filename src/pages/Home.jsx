import { lazy, Suspense, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Optional from '../components/Optional'
import { useContent, featuredProjects, publicProjects } from '../content'
import ProjectGrid from '../components/ProjectGrid'
import { Reveal, Copy, usePageMeta } from '../components/bits'
import Contact from '../components/Contact'
import Carousel3D from '../components/Carousel3D'
import WaterBackground from '../components/WaterBackground'
import HeroEditorial from '../components/HeroEditorial'

const SteelBloom = lazy(() => import('../components/SteelBloom'))

export default function Home() {
  // "Let's talk" in the nav links to /#contact: scroll there once the page has rendered
  const { hash } = useLocation()
  useEffect(() => { if (hash) setTimeout(() => document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' }), 60) }, [hash])
  const { site, settings } = useContent()
  const { identity, home, about, meta } = site
  usePageMeta(meta.home.title, meta.home.description)
  const [first, ...rest] = identity.name.split(' ')
  const featured = featuredProjects(site)
  const carouselProjects = publicProjects(site) // every project shown on Work (Selected work stays curated)
  const showCarousel = home.carousel?.enabled && carouselProjects.length > 0
  const carouselHero = showCarousel && settings.variants.heroLayout === 'carousel'
  const editorialHero = settings.variants.heroLayout === 'editorial'
  const heroWater = settings.variants.background === 'waterHero' && <WaterBackground contained />
  const carouselItems = carouselProjects.map((p) => ({ key: p.id, href: `/work/${p.slug}`, title: p.title, media: p.cover, scaffold: p.scaffold }))
  return (
    <>
      {editorialHero ? (
        <HeroEditorial identity={identity} home={home} />
      ) : carouselHero ? (
        <section className="hero-c">
          {heroWater}
          <h1 className="hero-c__name wrap" aria-label={identity.name}>
            <span className="line"><span><em>{first}</em></span></span>{' '}
            {rest.length > 0 && <span className="line"><span><em>{rest.join(' ')}</em></span></span>}
          </h1>
          <Carousel3D label="Selected projects" autoplay={home.carousel.autoplay} items={carouselItems} variant="hero" />
        </section>
      ) : (<>
      <section className="hero wrap">
        {heroWater}
        <p className="eyebrow hero__eyebrow"><span className="dot" aria-hidden="true" />{identity.discipline}</p>
        <h1 className="hero__name" aria-label={identity.name}>
          <span className="line"><span>{first}</span></span>
          {rest.length > 0 && <span className="line"><span>{rest.join(' ')}</span></span>}
        </h1>
        <p className="hero__statement">
          <span className="line"><span>{identity.statement.lead}</span></span>
          {identity.statement.emphasis && (
            <span className="line"><span><em className="draw">{identity.statement.emphasis}<svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true"><path d="M4 14 C 70 4, 150 4, 296 11" /></svg></em></span></span>
          )}
        </p>
        <div className="hero__foot">
          <Copy value={home.intro} className="hero__intro" />
          {featured.length > 0 && <a href="#selected" className="textlink">Selected work <span aria-hidden="true">↓</span></a>}
        </div>
      </section>

      {showCarousel && <Carousel3D label="Selected projects" autoplay={home.carousel.autoplay} items={carouselItems} />}
      </>)}

      {featured.length > 0 && (
        <section id="selected" className="wrap section">
          <Reveal className="section__head">
            {home.workHeading ? (
              <div>
                <p className="kicker">Selected work</p>
                <h2 className="h2 h2--light">{home.workHeading.lines.map((l, i) => <span key={i} className="h2__line">{l}{i === home.workHeading.lines.length - 1 && <> <em>{home.workHeading.emphasis}</em></>}</span>)}</h2>
              </div>
            ) : <h2 className="h2">Selected <em>work</em></h2>}
            <Link to="/work" className="textlink">View all work <span aria-hidden="true">→</span></Link>
          </Reveal>
          <ProjectGrid projects={featured} />
        </section>
      )}

      {/* About, after the owner's mockup: heading, two paragraphs, link (no photo) */}
      <section className="wrap section about-t">
        <Optional><Suspense fallback={null}><SteelBloom variant="corner" /></Suspense></Optional>
        <Reveal className="about-t__body" delay={120}>
          <p className="kicker">About me</p>
          {home.aboutTeaser ? (<>
            <h2 className="h2 h2--light">{home.aboutTeaser.heading} <em>{home.aboutTeaser.emphasis}</em></h2>
            {home.aboutTeaser.paragraphs.map((t) => <p key={t} className="about-t__p">{t}</p>)}
          </>) : <Copy value={about.paragraphs[0]} className="lede" />}
          <Link to="/about" className="textlink">Learn more about me <span aria-hidden="true">→</span></Link>
        </Reveal>
      </section>

      <Contact />
    </>
  )
}
