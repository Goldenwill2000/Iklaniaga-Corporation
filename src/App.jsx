import { useRef, useState } from 'react'

const services = [
  {
    number: '01',
    icon: '↗',
    title: 'Business growth',
    description:
      'Find the right opportunities, make confident decisions, and move your business into its next chapter.',
  },
  {
    number: '02',
    icon: '⌘',
    title: 'Strategic partnerships',
    description:
      'Build valuable relationships with the people and organizations that help your business thrive.',
  },
  {
    number: '03',
    icon: '◈',
    title: 'Market connections',
    description:
      'Bring your products, services, and ideas closer to the customers who need them.',
  },
]

const projects = [
  {
    number: '01',
    category: 'Growth strategy',
    title: 'Opening a new path to market',
    description:
      'A focused expansion plan connecting a growing business with its next market opportunity.',
    visual: 'market',
  },
  {
    number: '02',
    category: 'Digital commerce',
    title: 'A clearer way to do business online',
    description:
      'A more connected digital experience designed to make it easier for customers to discover and engage.',
    visual: 'commerce',
  },
  {
    number: '03',
    category: 'Strategic partnerships',
    title: 'Bringing the right partners together',
    description:
      'A partnership program built around shared goals, stronger relationships, and new possibilities.',
    visual: 'partnership',
  },
  {
    number: '04',
    category: 'Brand development',
    title: 'A brand ready for its next chapter',
    description:
      'A more focused business story and market position to support the next stage of growth.',
    visual: 'brand',
  },
]

function ArrowIcon({ diagonal = false }) {
  return <span aria-hidden="true">{diagonal ? '↗' : '→'}</span>
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeProject, setActiveProject] = useState(0)
  const projectsTrack = useRef(null)

  const closeMenu = () => setMenuOpen(false)
  const goToProject = (index) => {
    const track = projectsTrack.current
    if (!track) return
    const nextIndex = (index + projects.length) % projects.length
    track.scrollTo({ left: track.clientWidth * nextIndex, behavior: 'smooth' })
    setActiveProject(nextIndex)
  }
  const updateActiveProject = () => {
    const track = projectsTrack.current
    if (!track?.clientWidth) return
    setActiveProject(
      Math.min(projects.length - 1, Math.round(track.scrollLeft / track.clientWidth)),
    )
  }

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Ikalaniaga home">
          <span className="brand-symbol">i</span>
          <span>ikalaniaga<span className="brand-period">.</span></span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>

        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          <a href="#about" onClick={closeMenu}>About us</a>
          <a href="#services" onClick={closeMenu}>What we do</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a href="#approach" onClick={closeMenu}>Our approach</a>
          <a className="nav-cta" href="#contact" onClick={closeMenu}>
            Let&apos;s talk <ArrowIcon diagonal />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span /> Business, moving forward</div>
            <h1>Good business<br />moves <em>together.</em></h1>
            <p className="hero-description">
              We connect ambition with opportunity—helping businesses build
              meaningful relationships and create lasting growth.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#contact">
                Start a conversation <ArrowIcon />
              </a>
              <a className="text-link" href="#about">Discover Ikalaniaga</a>
            </div>
            <div className="hero-note">
              <span className="note-avatars" aria-hidden="true">
                <i>i</i><i>k</i><i>+</i>
              </span>
              <span>Built on trust. Focused on what&apos;s next.</span>
            </div>
          </div>

          <div className="hero-art" aria-label="Illustration of connected businesses">
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />
            <div className="art-sun" />
            <div className="art-card card-main">
              <div className="card-topline"><span>IKALANIAGA / 01</span><span>✳</span></div>
              <div className="growth-graphic">
                <span className="graph-line line-one" />
                <span className="graph-line line-two" />
                <span className="graph-line line-three" />
                <span className="graph-point point-one" />
                <span className="graph-point point-two" />
                <span className="graph-point point-three" />
                <span className="graph-point point-four" />
                <span className="graph-path" />
              </div>
              <div className="card-caption">
                <span>Ideas into impact</span><b>↗</b>
              </div>
            </div>
            <div className="floating-chip chip-connect"><span>✳</span> Better together</div>
            <div className="floating-chip chip-growth"><b>+∞</b><span>Room to grow</span></div>
            <div className="art-caption">THE POWER OF CONNECTION</div>
          </div>
        </section>

        <section className="trust-strip" aria-label="Our values">
          <p>Progress starts with the right people around the table.</p>
          <div><span>People-first</span><i /> <span>Opportunity-led</span><i /> <span>Built for growth</span></div>
        </section>

        <section className="intro section-wrap" id="about">
          <div className="section-label"><span>01</span> A better way forward</div>
          <div className="intro-content">
            <h2>Business is personal.<br /><span>Let&apos;s make it meaningful.</span></h2>
            <div className="intro-aside">
              <p>
                At Ikalaniaga, we believe progress happens when the right people
                connect. We bring businesses and opportunities closer—so good
                ideas can go further.
              </p>
              <a className="underlined-link" href="#approach">Get to know us <ArrowIcon /></a>
            </div>
          </div>
        </section>

        <section className="services-section" id="services">
          <div className="section-wrap">
            <div className="services-heading">
              <div>
                <div className="section-label"><span>02</span> What we do</div>
                <h2>Make your next move<br /><em>your best one.</em></h2>
              </div>
              <p>Thoughtful support and useful connections to help turn your business goals into real momentum.</p>
            </div>
            <div className="service-grid">
              {services.map((service) => (
                <article className="service-card" key={service.number}>
                  <div className="service-card-top">
                    <span className="service-number">{service.number}</span>
                    <span className="service-icon">{service.icon}</span>
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <a href="#contact" aria-label={`Learn about ${service.title}`}>
                    <ArrowIcon diagonal />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="projects-section" id="projects">
          <div className="section-wrap">
            <div className="projects-heading">
              <div>
                <div className="section-label"><span>03</span> Selected work</div>
                <h2>Completed projects.<br /><em>Lasting progress.</em></h2>
              </div>
              <div className="carousel-controls" aria-label="Project carousel controls">
                <button
                  type="button"
                  aria-label="Previous project"
                  onClick={() => goToProject(activeProject - 1)}
                >
                  <span aria-hidden="true">←</span>
                </button>
                <button
                  type="button"
                  aria-label="Next project"
                  onClick={() => goToProject(activeProject + 1)}
                >
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>

            <div
              className="projects-track"
              ref={projectsTrack}
              onScroll={updateActiveProject}
              role="region"
              aria-label="Completed projects carousel"
              aria-roledescription="carousel"
            >
              {projects.map((project, index) => (
                <article
                  className="project-slide"
                  key={project.number}
                  role="group"
                  aria-label={`${index + 1} of ${projects.length}: ${project.title}`}
                  aria-roledescription="slide"
                >
                  <div className={`project-cover cover-${project.visual}`} aria-hidden="true">
                    <span className="cover-kicker">IKALANIAGA / {project.number}</span>
                    <span className="cover-orbit orbit-a" />
                    <span className="cover-orbit orbit-b" />
                    <span className="cover-shape shape-a" />
                    <span className="cover-shape shape-b" />
                    <span className="cover-word">{project.category}</span>
                    <span className="cover-caption">IDEAS INTO IMPACT</span>
                  </div>
                  <div className="project-details">
                    <div className="project-meta">
                      <span>{project.category}</span>
                      <span className="completed-label"><i /> Completed</span>
                    </div>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <a href="#contact" className="project-link">
                      Discuss a similar project <ArrowIcon diagonal />
                    </a>
                  </div>
                </article>
              ))}
            </div>

            <div className="carousel-footer">
              <div className="carousel-dots" aria-label="Choose a project">
                {projects.map((project, index) => (
                  <button
                    key={project.number}
                    type="button"
                    className={activeProject === index ? 'is-active' : ''}
                    aria-label={`Show project ${index + 1}: ${project.title}`}
                    aria-current={activeProject === index ? 'true' : undefined}
                    onClick={() => goToProject(index)}
                  />
                ))}
              </div>
              <span className="carousel-count">
                {String(activeProject + 1).padStart(2, '0')} <i /> {String(projects.length).padStart(2, '0')}
              </span>
            </div>
          </div>
        </section>

        <section className="approach section-wrap" id="approach">
          <div className="approach-graphic">
            <div className="approach-circle circle-outer" />
            <div className="approach-circle circle-middle" />
            <div className="approach-circle circle-inner">
              <span>IK</span>
              <small>GROW<br />TOGETHER</small>
            </div>
            <span className="orbit-tag tag-one">Listen</span>
            <span className="orbit-tag tag-two">Connect</span>
            <span className="orbit-tag tag-three">Grow</span>
          </div>
          <div className="approach-copy">
            <div className="section-label"><span>04</span> How we work</div>
            <h2>Good partnerships<br />start with <em>listening.</em></h2>
            <p>
              Every business has its own story. We take time to understand
              yours, find where the opportunity lies, and help you take the
              next step with confidence.
            </p>
            <a className="button button-outline" href="#contact">
              Meet your next opportunity <ArrowIcon />
            </a>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-inner">
            <div className="section-label"><span>05</span> Start something good</div>
            <h2>Your next chapter<br />starts with <em>hello.</em></h2>
            <p>Tell us where you want to go. We&apos;ll help you find a way forward.</p>
            <a className="button button-light" href="mailto:hello@ikalaniaga.com">
              Get in touch <ArrowIcon diagonal />
            </a>
            <span className="contact-decoration decoration-one">✳</span>
            <span className="contact-decoration decoration-two">✳</span>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#home">
          <span className="brand-symbol">i</span>
          <span>ikalaniaga<span className="brand-period">.</span></span>
        </a>
        <p>Building better business, together.</p>
        <span className="copyright">© {new Date().getFullYear()} Ikalaniaga. All rights reserved.</span>
      </footer>
    </>
  )
}
