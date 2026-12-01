import { useEffect, useRef, useState } from 'react'

const services = [
  {
    number: '01',
    icon: '↗',
    title: 'Outdoor advertising',
    description:
      'High-visibility formats designed to make an impact across roads, developments and open spaces.',
    items: ['Unipoles', 'Billboards', 'Hoarding banners', 'Giant banners', 'Mesh vinyl'],
  },
  {
    number: '02',
    icon: '▦',
    title: 'Building & property',
    description:
      'Distinctive signage that gives properties a strong identity and helps visitors find their way.',
    items: [
      'Shop-lot signage',
      'Hilltop & entrance statement signage',
      'Rooftop signage',
      'OHB & parapet signs',
      'Building sales gallery signage',
    ],
  },
  {
    number: '03',
    icon: '⌖',
    title: 'Retail & wayfinding',
    description:
      'Clear, well-finished signs that help customers recognize, navigate and engage with a place.',
    items: ['Box-up lettering', 'Directional signs', 'Buntings'],
  },
  {
    number: '04',
    icon: '◈',
    title: 'Exhibitions & events',
    description:
      'Flexible display solutions for exhibitions, launches and events of every size.',
    items: ['Exhibition rod systems', 'Exhibition posters'],
  },
]

const contactEmail = 'iklaniagacorp@gmail.com'
const contactPhone = '+60123773178'

const galleryCategories = [
  { id: 'all', label: 'All work' },
  { id: 'outdoor', label: 'Outdoor advertising' },
  { id: 'property', label: 'Building & property' },
  { id: 'wayfinding', label: 'Retail & wayfinding' },
  { id: 'exhibitions', label: 'Exhibitions & events' },
]

const projects = [
  { title: 'Unipole', category: 'outdoor', image: '01-unipole.png' },
  { title: 'Hoarding banner', category: 'outdoor', image: '02-hoarding-banner.png' },
  { title: 'Hoarding banner', category: 'outdoor', image: '03-hoarding-banner.png' },
  { title: 'Bunting', category: 'outdoor', image: '04-bunting.png' },
  { title: 'Bunting', category: 'outdoor', image: '05-bunting.png' },
  { title: 'Bunting', category: 'outdoor', image: '06-bunting.png' },
  { title: 'Shop-lot signage', category: 'property', image: '07-shop-lot-signage.png' },
  { title: 'Shop-lot signage', category: 'property', image: '08-shop-lot-signage.png' },
  { title: 'Shop-lot signage', category: 'property', image: '09-shop-lot-signage.png' },
  { title: 'Billboard', category: 'outdoor', image: '10-billboard.png' },
  { title: 'Billboard', category: 'outdoor', image: '11-billboard.png' },
  { title: 'Billboard', category: 'outdoor', image: '12-billboard.png' },
  { title: 'Box-up lettering', category: 'wayfinding', image: '13-box-up-lettering.png' },
  { title: 'Box-up lettering', category: 'wayfinding', image: '14-box-up-lettering.png' },
  { title: 'Box-up lettering', category: 'wayfinding', image: '15-box-up-lettering.png' },
  { title: 'Box-up lettering', category: 'wayfinding', image: '16-box-up-lettering.png' },
  { title: 'Directional sign', category: 'wayfinding', image: '17-directional-sign.png' },
  { title: 'Directional sign', category: 'wayfinding', image: '18-directional-sign.png' },
  { title: 'Directional sign', category: 'wayfinding', image: '19-directional-sign.png' },
  { title: 'Directional sign', category: 'wayfinding', image: '20-directional-sign.png' },
  { title: 'Exhibition rod systems', category: 'exhibitions', image: '21-exhibition-rod-systems.png' },
  { title: 'Exhibition posters', category: 'exhibitions', image: '22-exhibition-posters.png' },
  { title: 'Giant banner', category: 'outdoor', image: '23-giant-banner.png' },
  { title: 'Giant banner', category: 'outdoor', image: '24-giant-banner.png' },
  { title: 'Giant banner', category: 'outdoor', image: '25-giant-banner.png' },
  { title: 'Hilltop & entrance statement', category: 'property', image: '26-hilltop-entrance.png' },
  { title: 'Hilltop & entrance statement', category: 'property', image: '27-hilltop-entrance.png' },
  { title: 'Mesh vinyl', category: 'outdoor', image: '28-mesh-vinyl.png' },
  { title: 'OHB & parapet sign', category: 'property', image: '29-ohb-parapet-sign.png' },
  { title: 'Rooftop signage', category: 'property', image: '30-rooftop-signage.png' },
  { title: 'Building sales gallery', category: 'property', image: '31-sales-gallery.png' },
]

const clientIndustries = [
  {
    title: 'Property & construction',
    logos: [
      ['Masteron', 'masteron'],
      ['Bolton Group', 'bolton-group'],
      ['MKH Berhad', 'mkh-berhad'],
      ['Prinsiptek', 'prinsiptek'],
      ['Kemayan Heights', 'kemayan-heights'],
      ['MCT', 'mct'],
      ['The Mines', 'the-mines'],
      ['Fajarbaru Builder Group', 'fajarbaru'],
      ['Sunway', 'sunway'],
      ['Sunway SPK', 'sunway-spk'],
      ['Tanco Holdings', 'tanco'],
      ['IJM', 'ijm'],
      ['SP Setia', 'sp-setia'],
      ['Low Yat Group', 'low-yat-group'],
      ['MK Land', 'mk-land'],
      ['EcoWorld', 'ecoworld'],
      ['Berjaya Times Square', 'berjaya-times-square'],
      ['Malton', 'malton'],
      ['Setia Haruman', 'setia-haruman'],
      ['Country View', 'country-view'],
      ['WCT', 'wct'],
      ['Tropicana', 'tropicana'],
      ['Tan & Tan', 'tan-tan'],
      ['RBLand', 'rbland'],
      ['Setia EcoHill', 'setia-ecohill'],
      ['IREKA', 'ireka'],
    ],
  },
  {
    title: 'Finance & insurance',
    logos: [
      ['Alliance Bank', 'alliance-bank'],
      ['Allianz', 'allianz'],
      ['AXA', 'axa'],
      ['MBF', 'mbf'],
      ['Visa', 'visa'],
    ],
  },
  {
    title: 'Education, healthcare & wellness',
    logos: [
      ['ACMAR International & Private Schools', 'acmar-schools'],
      ['Rafflesia International & Private Schools', 'rafflesia-schools'],
      ['Qualitas Health', 'qualitas-health'],
      ['Adonis Beauty Studio', 'adonis'],
      ['Herbalife Nutrition', 'herbalife'],
    ],
  },
  {
    title: 'Retail, food & lifestyle',
    logos: [
      ['AEON', 'aeon'],
      ['Ayam A1', 'ayam-a1'],
      ['Amalan Setar', 'amalan-setar'],
      ['Econsave', 'econsave'],
      ["Gulati's", 'gulatis'],
      ['MK Curtain', 'mk-curtain'],
      ['Johnnie Walker', 'johnnie-walker'],
      ['Sure-Max', 'sure-max'],
    ],
  },
  {
    title: 'Hospitality, leisure & tourism',
    logos: [
      ['Berjaya', 'berjaya'],
      ['SIM Leisure Group', 'sim-leisure'],
      ['Swiss-Garden', 'swiss-garden'],
      ['Holiday Villa', 'holiday-villa'],
      ['Langkawi Fair', 'langkawi-fair'],
      ['Palm Springs', 'palm-springs'],
    ],
  },
  {
    title: 'Media, industry & utilities',
    logos: [
      ['Big Tree', 'big-tree'],
      ['Seni Jaya', 'seni-jaya'],
      ['Alloy Advertising', 'alloy-advertising'],
      ['Heidelberg', 'heidelberg'],
      ['Tenaga Nasional', 'tenaga-nasional'],
      ['U1', 'u1'],
      ['Lion Group', 'lion-group'],
      ['UMW', 'umw'],
    ],
  },
]

const clientLogoFiles = {
  'acmar-schools': 'acmar-internation-school-logo.jpg',
  aeon: 'Eon-Logo.jpeg',
  'alliance-bank': 'alliance-bank-logo.jpg',
  allianz: 'allianz-logo.png',
  'amalan-setar': 'amalansetar-logo.png',
  adonis: 'adonis-logo.jpg',
  axa: 'axa-logo.jpg',
  'ayam-a1': 'ayam-a1-logo.gif',
  berjaya: 'berjaya-logo.png',
  'big-tree': 'big-tree-logo.svg',
  'bolton-group': 'bolton-logo.png',
  'country-view': 'country-view-logo.jpg',
  econsave: 'econsave-logo.png',
  ecoworld: 'ecoworld-logo.png',
  fajarbaru: 'fajarbaru-logo.png',
  gulatis: 'gulatis-logo.jpg',
  heidelberg: 'heidelberg-logo.png',
  herbalife: 'herbalife-logo.png',
  'holiday-villa': 'holiday-villa-logo.png',
  ijm: 'ijm-logo.png',
  ireka: 'ireka-logo.jpg',
  'johnnie-walker': 'johnny-walker-logo.svg',
  'kemayan-heights': 'kemayan-heights-logo.png',
  'langkawi-fair': 'langkawi fair logo.png',
  'lion-group': 'lion-group-logo.png',
  'low-yat-group': 'low-yat-logo.jpg',
  malton: 'malton-logo.png',
  masteron: 'masteron-logo.png',
  mbf: 'mbf-logo.jpg',
  'mk-curtain': 'MK-Curtain-Logo.png',
  'mk-land': 'mk-land-logo.jpg',
  'mkh-berhad': 'mkh-logo.jpg',
  'prinsiptek': 'prinsiptek-logo.jpg',
  'qualitas-health': 'qualitas-logo.png',
  'rafflesia-schools': 'rafflesia-logo.jpg',
  rbland: 'rb-land-logo.png',
  'seni-jaya': 'seni-jaya-logo.png',
  'setia-ecohill': 'setia-ecohill-logo.jpg',
  'setia-haruman': 'setia-haruman-logo.jpg',
  'sp-setia': 'setia-logo.png',
  'sim-leisure': 'sim-leisure-group-logo.jpg',
  sunway: 'sunway-logo.png',
  'swiss-garden': 'swiss-garden-logo.jpg',
  'tan-tan': 'tan-and-tan-logo.png',
  tanco: 'tanco-logo.png',
  'tenaga-nasional': 'tenaga-nasional-logo.jpg',
  'the-mines': 'the-mines-logo.png',
  tropicana: 'tropicana-logo.jpg',
  umw: 'umw-logo.jpg',
  visa: 'visa-logo.svg',
  wct: 'wct-logo.png',
}

function ArrowIcon({ diagonal = false }) {
  return <span aria-hidden="true">{diagonal ? '↗' : '→'}</span>
}

function ClientCarousel({ industry }) {
  const trackRef = useRef(null)
  const [isHovered, setIsHovered] = useState(false)
  const [hasFocus, setHasFocus] = useState(false)

  const scrollLogos = (direction) => {
    const track = trackRef.current
    if (!track) return
    track.scrollBy({ left: direction * track.clientWidth * 0.8, behavior: 'smooth' })
  }

  useEffect(() => {
    const track = trackRef.current
    if (!track || isHovered || hasFocus || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const interval = window.setInterval(() => {
      if (document.visibilityState === 'hidden') return

      const card = track.querySelector('.client-logo-card')
      const maxScroll = track.scrollWidth - track.clientWidth
      if (!card || maxScroll <= 1) return

      const gap = parseFloat(window.getComputedStyle(track).columnGap) || 0
      const step = card.getBoundingClientRect().width + gap
      const nextScroll = track.scrollLeft >= maxScroll - 1
        ? 0
        : Math.min(track.scrollLeft + step, maxScroll)

      track.scrollTo({ left: nextScroll, behavior: 'smooth' })
    }, 3000)

    return () => window.clearInterval(interval)
  }, [hasFocus, isHovered])

  return (
    <div
      className="client-industry"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setHasFocus(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setHasFocus(false)
      }}
    >
      <div className="client-industry-heading">
        <h3>{industry.title}</h3>
        <div className="client-carousel-controls" aria-label={`${industry.title} carousel controls`}>
          <button type="button" aria-label={`Previous ${industry.title} logos`} onClick={() => scrollLogos(-1)}>
            <span aria-hidden="true">←</span>
          </button>
          <button type="button" aria-label={`Next ${industry.title} logos`} onClick={() => scrollLogos(1)}>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
      <div
        className="client-logo-track"
        ref={trackRef}
        role="region"
        aria-label={`${industry.title} client logos`}
        aria-roledescription="carousel"
        tabIndex={0}
      >
        {industry.logos.map(([name, file]) => {
          const imageFile = clientLogoFiles[file]

          return (
            <article className={`client-logo-card${imageFile ? '' : ' client-logo-card-wordmark'}`} key={file}>
              {imageFile ? (
                <>
                  <div className="client-logo-image">
                    <img src={`/client-logo/${encodeURIComponent(imageFile)}`} alt="" loading="lazy" />
                  </div>
                  <span className="client-logo-label">{name}</span>
                </>
              ) : (
                <div className="client-logo-wordmark">{name}</div>
              )}
            </article>
          )
        })}
      </div>
    </div>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeGalleryCategory, setActiveGalleryCategory] = useState('all')
  const mainRef = useRef(null)

  const closeMenu = () => setMenuOpen(false)
  const visibleProjects = activeGalleryCategory === 'all'
    ? projects
    : projects.filter((project) => project.category === activeGalleryCategory)

  useEffect(() => {
    const main = mainRef.current
    if (
      !main
      || !('IntersectionObserver' in window)
      || window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) return

    const sections = Array.from(main.children)
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0, rootMargin: '0px 0px -48px 0px' })

    sections.forEach((section) => {
      section.classList.add('section-reveal')
      observer.observe(section)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Iklaniaga home">
          <img className="brand-logo" src="/ikalaniaga-logo.svg" alt="Iklaniaga Corporation Sdn Bhd" />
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
          <a href="#leadership" onClick={closeMenu}>Leadership</a>
          <a href="#services" onClick={closeMenu}>What we do</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a href="#clients" onClick={closeMenu}>Clients</a>
          <a href="#approach" onClick={closeMenu}>Our approach</a>
          <a className="nav-cta" href="#contact" onClick={closeMenu}>
            Let&apos;s talk <ArrowIcon diagonal />
          </a>
        </nav>
      </header>

      <main ref={mainRef}>
        <section className="hero" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span /> The Iklaniaga promise</div>
            <h1>Always Deliver More<br />Than <em>Expected.</em></h1>
            <p className="hero-attribution">
              — Larry Page<br />
              <span>Co-founder of Google</span>
            </p>
            <p className="hero-description">
              We connect ambition with opportunity—helping businesses build
              meaningful relationships and create lasting growth.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#contact">
                Start a conversation <ArrowIcon />
              </a>
              <a className="text-link" href="#about">Discover Iklaniaga</a>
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
              <div className="card-topline"><span>IKLANIAGA / 01</span><span>✳</span></div>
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
          <div className="section-label"><span>01</span> About Iklaniaga</div>
          <div className="intro-content">
            <h2>Built on experience.<br /><span>Made to be seen.</span></h2>
            <div className="intro-aside">
              <p>
                With more than 40 years in Kuala Lumpur&apos;s advertising industry,
                Iklaniaga Corporation Sdn Bhd delivers signage projects from
                design and engineering drawings through supply, construction,
                and installation. From commercial billboards and unipoles to
                overhead-bridge, digital LED, and traditional signage, our
                committed team brings trusted, reliable service and a focus on
                lasting client relationships to every project.
              </p>
              <a className="underlined-link" href="#approach">Get to know us <ArrowIcon /></a>
            </div>
          </div>
        </section>

        <section className="leadership-section section-wrap" id="leadership">
          <div className="leadership-portrait">
            <img
              src="/director-image.jpeg"
              alt="Casey Cheng, Managing Director of Iklaniaga Corporation"
              loading="lazy"
            />
          </div>
          <div className="leadership-copy">
            <div className="section-label"><span>02</span> Leadership</div>
            <p className="leadership-role">Managing Director</p>
            <h2>Casey <em>Cheng.</em></h2>
            <p className="leadership-bio">
              With more than 40 years of experience behind the company, Casey
              Cheng helps guide Iklaniaga&apos;s trusted approach to designing,
              building, and installing signage.
            </p>
            <div className="leadership-signoff">
              <span aria-hidden="true">CC</span>
              <p><strong>Casey Cheng</strong><br />Iklaniaga Corporation</p>
            </div>
          </div>
        </section>

        <section className="services-section" id="services">
          <div className="section-wrap">
            <div className="services-heading">
              <div>
                <div className="section-label"><span>03</span> Signage solutions</div>
                <h2>From skyline<br />to <em>storefront.</em></h2>
              </div>
              <p>
                From design and engineering drawings to supply, build and installation,
                we deliver signage for every scale and setting.
              </p>
            </div>
            <div className="service-grid">
              {services.map((service) => (
                <article className="service-card" key={service.number}>
                  <div className="service-card-top">
                    <span className="service-number">{service.number}</span>
                    <span className="service-icon" aria-hidden="true">{service.icon}</span>
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <ul className="service-list">
                    {service.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                  <a className="service-card-link" href="#contact" aria-label={`Discuss ${service.title.toLowerCase()} signage`}>
                    Discuss a project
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
                <div className="section-label"><span>04</span> Selected work</div>
                <h2>Made to be seen.<br /><em>Built to last.</em></h2>
              </div>
              <p>
                Explore examples of our signage work, from high-impact outdoor
                advertising to detailed building and wayfinding signs.
              </p>
            </div>

            <div className="gallery-filters" role="group" aria-label="Filter project examples">
              {galleryCategories.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  className={activeGalleryCategory === category.id ? 'is-active' : ''}
                  aria-pressed={activeGalleryCategory === category.id}
                  onClick={() => setActiveGalleryCategory(category.id)}
                >
                  {category.label}
                </button>
              ))}
            </div>

            <p className="gallery-count" aria-live="polite">
              Showing {visibleProjects.length} {visibleProjects.length === 1 ? 'example' : 'examples'}
            </p>

            <div className="project-gallery">
              {visibleProjects.map((project) => (
                <article className="project-card" key={project.image}>
                  <a
                    className="project-image-link"
                    href={`/project-gallery/${project.image}`}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open full-size ${project.title} examples`}
                  >
                    <img
                      src={`/project-gallery/${project.image}`}
                      alt={`${project.title} project examples`}
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="project-watermark" aria-hidden="true">
                      Iklaniaga Corporation Sdn Bhd
                    </span>
                  </a>
                  <h3>{project.title}</h3>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="clients-section" id="clients">
          <div className="section-wrap">
            <div className="section-label"><span>05</span> Client industries</div>
            <div className="clients-heading">
              <h2>Trusted across<br /><em>industries.</em></h2>
              <p>Brands and organizations we&apos;ve helped bring into view.</p>
            </div>
            <div className="client-industries">
              {clientIndustries.map((industry) => (
                <ClientCarousel key={industry.title} industry={industry} />
              ))}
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
            <div className="section-label"><span>06</span> How we work</div>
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
            <div className="section-label"><span>07</span> Start something good</div>
            <h2>Your next chapter<br />starts with <em>hello.</em></h2>
            <p>
              Tell us where you want to go. We&apos;ll help you find a way forward.
              Email us at{' '}
              <a className="contact-method-link" href={`mailto:${contactEmail}`}>{contactEmail}</a>
              {' '}or call{' '}
              <a className="contact-method-link" href={`tel:${contactPhone}`}>{contactPhone}</a>.
            </p>
            <a className="button button-light" href={`mailto:${contactEmail}`}>
              Get in touch <ArrowIcon diagonal />
            </a>
            <blockquote className="closing-quote">
              <p>“Quality means doing it right, even when no one is watching.”</p>
              <footer>
                <cite>Henry Ford</cite>
                <span>Founder of the Ford Motor Company</span>
              </footer>
            </blockquote>
            <span className="contact-decoration decoration-one">✳</span>
            <span className="contact-decoration decoration-two">✳</span>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#home">
          <img className="brand-logo" src="/ikalaniaga-logo.svg" alt="Iklaniaga Corporation Sdn Bhd" />
        </a>
        <p>Building better business, together.</p>
        <span className="copyright">© {new Date().getFullYear()} Iklaniaga. All rights reserved.</span>
      </footer>
    </>
  )
}
