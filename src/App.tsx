import { useEffect, useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUp, Menu, X, MapPin, CalendarDays, Mail, Phone } from 'lucide-react'

const collections = [
  { number: '01', title: 'Leicht & fließend', note: 'Für dieses mühelose Gefühl.', shape: 'flow', image: 'https://static.wixstatic.com/media/745c41_c964b79441d149368040ac5f507cdb5e~mv2.jpg/v1/fit/w_1000%2Ch_1500%2Cq_90%2Cenc_avif%2Cquality_auto/745c41_c964b79441d149368040ac5f507cdb5e~mv2.jpg' },
  { number: '02', title: 'Modern kombiniert', note: 'Mix & Match mit Persönlichkeit.', shape: 'modern', image: 'https://static.wixstatic.com/media/745c41_e56c4a808a3a417da09a72fde0a68552~mv2.jpg/v1/fit/w_1000%2Ch_1500%2Cq_90%2Cenc_avif%2Cquality_auto/745c41_e56c4a808a3a417da09a72fde0a68552~mv2.jpg' },
  { number: '03', title: 'Besondere Details', note: 'Zurückhaltend. Und ganz besonders.', shape: 'detail', image: null },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [showBackToTop, setShowBackToTop] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    const root = document.documentElement
    let animationFrame = 0
    let cancelAnimation: (() => void) | null = null

    const scrollOffset = 18
    const targetTop = (target: HTMLElement) =>
      Math.max(0, target.getBoundingClientRect().top + window.scrollY - scrollOffset)

    const focusTarget = (target: HTMLElement) => {
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
      target.focus({ preventScroll: true })
    }

    const stopAnimation = () => {
      if (animationFrame) window.cancelAnimationFrame(animationFrame)
      animationFrame = 0
      cancelAnimation?.()
      cancelAnimation = null
      root.style.scrollBehavior = ''
    }

    const smoothScrollTo = (target: HTMLElement, destinationOverride?: number) => {
      stopAnimation()
      const destination = destinationOverride ?? targetTop(target)
      const start = window.scrollY
      const distance = destination - start
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      if (reducedMotion || Math.abs(distance) < 2) {
        root.style.scrollBehavior = 'auto'
        window.scrollTo({ top: destination, behavior: 'instant' as ScrollBehavior })
        root.style.scrollBehavior = ''
        focusTarget(target)
        return
      }

      // Native CSS smooth scrolling would fight the frame-by-frame animation,
      // so it is paused while this controlled glide runs.
      root.style.scrollBehavior = 'auto'
      const duration = Math.min(1400, Math.max(950, Math.abs(distance) * 0.55))
      const startedAt = window.performance.now()
      const easeInOutCubic = (value: number) =>
        value < 0.5 ? 4 * value * value * value : 1 - Math.pow(-2 * value + 2, 3) / 2

      // Do not cancel on wheel/touchmove: some Edge/Windows setups emit
      // synthetic wheel events right after a click, which killed the glide.

      const step = (now: number) => {
        const progress = Math.min(1, (now - startedAt) / duration)
        window.scrollTo({ top: start + distance * easeInOutCubic(progress), behavior: 'instant' as ScrollBehavior })
        if (progress < 1) {
          animationFrame = window.requestAnimationFrame(step)
          return
        }
        stopAnimation()
        window.scrollTo({ top: destination, behavior: 'instant' as ScrollBehavior })
        focusTarget(target)
      }
      animationFrame = window.requestAnimationFrame(step)
    }

    const onAnchorClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]')
      if (!link) return
      const hash = link.getAttribute('href')
      if (!hash || hash.length < 2) return
      const target = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (!target) return
      event.preventDefault()
      setMenuOpen(false)
      window.history.pushState(null, '', hash)
      // Let the mobile menu close before measuring the destination.
      window.requestAnimationFrame(() => smoothScrollTo(target))
    }

    document.addEventListener('click', onAnchorClick, true)

    const onBackToTop = () => {
      const target = document.getElementById('start')
      window.history.pushState(null, '', window.location.pathname + window.location.search)
      if (target) smoothScrollTo(target, 0)
    }
    document.addEventListener('back-to-top', onBackToTop)

    // A direct load with a hash must land on the section immediately,
    // not glide there from the top of the page.
    if (window.location.hash.length > 1) {
      const target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)))
      if (target) {
        const frame = window.requestAnimationFrame(() => {
          root.style.scrollBehavior = 'auto'
          window.scrollTo({ top: targetTop(target), behavior: 'instant' as ScrollBehavior })
          root.style.scrollBehavior = ''
        })
        return () => {
          window.cancelAnimationFrame(frame)
          document.removeEventListener('click', onAnchorClick, true)
          document.removeEventListener('back-to-top', onBackToTop)
          stopAnimation()
        }
      }
    }

    return () => {
      document.removeEventListener('click', onAnchorClick, true)
      document.removeEventListener('back-to-top', onBackToTop)
      stopAnimation()
    }
  }, [])

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 600)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <a className="skip-link" href="#main-content">Zum Inhalt springen</a>
      <div className="demo-banner">Konzeptentwurf · unabhängige Website-Demo · nicht die offizielle Website</div>
      <header className="site-header">
        <a className="wordmark" href="#start" aria-label="Petra M. Brautatelier – Startseite">
          <span>Petra M.</span><small>B R A U T A T E L I E R</small>
        </a>
        <button className="menu-toggle" type="button" onClick={() => setMenuOpen(!menuOpen)} onKeyDown={(event) => { if (event.key === 'Escape') closeMenu() }} aria-label={menuOpen ? 'Menü schließen' : 'Menü öffnen'} aria-expanded={menuOpen} aria-controls="primary-navigation">
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav id="primary-navigation" className={menuOpen ? 'nav nav-open' : 'nav'} aria-label="Hauptnavigation" onKeyDown={(event) => { if (event.key === 'Escape') closeMenu() }}>
          <a href="#kollektion" onClick={closeMenu}>Kollektion</a>
          <a href="#anprobe" onClick={closeMenu}>Die Anprobe</a>
          <a href="#atelier" onClick={closeMenu}>Das Atelier</a>
          <a href="#faq" onClick={closeMenu}>FAQ</a>
          <a href="#kontakt" onClick={closeMenu}>Kontakt</a>
          <a className="nav-cta" href="#anprobe" onClick={closeMenu}>Termin anfragen <ArrowRight size={15} /></a>
        </nav>
      </header>

      <main id="main-content">
      <section className="hero" id="start">
        <div className="hero-copy">
          <p className="eyebrow"><span /> RAVENSBURG · BRAUTMODE MIT GEFÜHL</p>
          <h1>Ein Kleid.<br /><em>Dein Gefühl.</em></h1>
          <p className="hero-lede">Schlichte Brautmode in Ravensburg. Kombiniere Röcke, Tops und Pullover zu deinem eigenen Brautlook.</p>
          <div className="hero-actions">
            <a className="button button-dark" href="#anprobe">Anprobe anfragen <ArrowRight size={16} /></a>
            <a className="text-link" href="#kollektion">Kollektion entdecken <ArrowDown size={15} /></a>
          </div>
          <div className="hero-footnote"><span>Persönliche Beratung</span><span>Nach Terminvereinbarung</span></div>
        </div>
        <div className="hero-art hero-photo">
          <img src="https://static.wixstatic.com/media/745c41_e41d7da1a8194c07999e329af6fd8fdc~mv2.jpg/v1/fit/w_1080%2Ch_720%2Cq_90%2Cenc_avif%2Cquality_auto/745c41_e41d7da1a8194c07999e329af6fd8fdc~mv2.jpg" alt="" aria-hidden="true" fetchPriority="high" decoding="async" />
          <div className="art-caption">THE ART OF<br />FEELING YOURSELF</div>
          <span className="art-index">PETRA M. BRAUTATELIER</span>
        </div>
      </section>

      <section className="intro section-wrap">
        <p className="eyebrow">WENIGER, ABER GENAU RICHTIG</p>
        <p className="intro-statement">Ein besonderer Tag verdient einen Look, der sich <em>nicht verkleidet anfühlt.</em></p>
        <p className="intro-note">Entdecke die Möglichkeiten, Röcke, Tops und Pullover zu deinem eigenen Stil zusammenzustellen.</p>
      </section>

      <section className="collections section-wrap" id="kollektion">
        <div className="section-heading">
          <div><p className="eyebrow">DEIN STIL, DEINE GESCHICHTE</p><h2>Finde, was <em>zu dir passt.</em></h2></div>
          <p>Von fließend und entspannt bis modern kombiniert – lass dich inspirieren und entdecke die Möglichkeiten.</p>
        </div>
        <div className="collection-grid">
          {collections.map((item) => (
            <article className="collection-card" key={item.number}>
              <div className={`collection-art ${item.shape} ${item.image ? '' : 'collection-placeholder'}`}>{item.image ? <img src={item.image} alt="" aria-hidden="true" loading="lazy" decoding="async" /> : <p>Weitere Detailaufnahmen<br />nach Abstimmung mit Petra</p>}<span>{item.number}</span></div>
              <div className="card-meta"><div><h3>{item.title}</h3><p>{item.note}</p></div></div>
            </article>
          ))}
        </div>
        <p className="source-note">Bildmaterial aus den öffentlich zugänglichen Kollektionsseiten des bestehenden Petra M. Brautatelier-Webauftritts.</p>
      </section>

      <section className="labels-band" aria-labelledby="labels-heading">
        <h2 className="visually-hidden" id="labels-heading">Bisherige Kollektionen</h2>
        <p className="eyebrow">EINBLICKE IN DIE BISHERIGEN KOLLEKTIONEN</p>
        <div><span>Rembo Styling</span><span>Marylise</span></div>
        <p>Diese Labels werden in den bisherigen Bildergalerien meines Ateliers gezeigt. Bitte frage mich direkt nach dem aktuellen Sortiment.</p>
      </section>

      <section className="experience section-wrap" id="anprobe">
        <div className="experience-copy">
          <p className="eyebrow">DIE ANPROBE</p>
          <h2>Deine<br /><em>Anprobe.</em></h2>
          <p>Die Anprobe findet nach vorheriger Terminvereinbarung statt. Schreibe Petra am besten direkt, wann du heiratest und welche Tage oder Uhrzeiten für dich passen.</p>
          <div className="appointment-actions">
            <a className="button button-dark" href="mailto:petra@brautatelier-petra-m.de?subject=Anfrage%20zur%20Anprobe&body=Hallo%20Petra%2C%0A%0AMein%20Hochzeitstermin%3A%20%0AMeine%20Wunschtermine%3A%20%0A%0AViele%20Gr%C3%BC%C3%9Fe"><Mail size={15} /> Per E-Mail anfragen</a>
            <a className="button button-outline" href="tel:+4975131844"><Phone size={15} /> Anrufen</a>
          </div>
          <small>Eine Anfrage ist noch keine bestätigte Terminvereinbarung. Petra meldet sich zur Abstimmung zurück. Anproben finden nur Dienstag bis Samstag nach vorheriger Terminvereinbarung statt. Montags ist das Atelier geschlossen.</small>
        </div>
        <div className="experience-art experience-placeholder"><div><span className="placeholder-kicker">EINBLICKE INS ATELIER</span><p>Foto von Petra und dem Atelier<br />nach persönlicher Abstimmung</p></div></div>
      </section>

      <section className="owner section-wrap" id="atelier">
        <p className="eyebrow">PERSÖNLICH. MIT LIEBE AUSGESUCHT.</p>
        <h2>Petra <em>Meßmer.</em></h2>
        <p>Ich bin Petra Meßmer. Im Mittelpunkt meines Ateliers steht die Idee, schlichte Einzelteile wie Röcke, Tops und Pullover zu einem persönlichen Brautlook zu kombinieren.</p>
        <a className="button button-outline" href="#kontakt">Kontakt zum Atelier <ArrowRight size={16} /></a>
      </section>

      <section className="faq section-wrap" id="faq">
        <p className="eyebrow">GUT ZU WISSEN</p>
        <div className="faq-heading"><h2>Ein paar <em>Antworten.</em></h2><p>Die wichtigsten Informationen für deinen ersten Schritt.</p></div>
        <div className="faq-list">
          <details><summary>Welche Labels zeigen die bisherigen Kollektionen?</summary><p>Auf der bisherigen Website werden Rembo Styling und Marylise in den bisherigen Bildergalerien gezeigt. Das aktuelle Sortiment bitte direkt bei Petra erfragen.</p></details>
          <details><summary>Wie kann ich einen Anprobetermin anfragen?</summary><p>Schreibe eine E-Mail an petra@brautatelier-petra-m.de oder rufe unter +49 751 31844 an.</p></details>
          <details><summary>Wann sind Anprobetermine möglich?</summary><p>Anproben finden nur von Dienstag bis Samstag nach vorheriger Terminvereinbarung statt. Montags ist das Atelier geschlossen.</p></details>
          <details><summary>Wo befindet sich das Atelier?</summary><p>Du findest das Petra M. Brautatelier in der Seestraße 2, 88214 Ravensburg.</p></details>
        </div>
      </section>

      <section className="contact" id="kontakt">
        <div><p className="eyebrow">DER ERSTE SCHRITT</p><h2>Bereit für<br /><em>deinen Moment?</em></h2><p>Ich freue mich darauf, von dir zu hören.</p></div>
        <div className="contact-details">
          <a href="mailto:petra@brautatelier-petra-m.de">petra@brautatelier-petra-m.de <ArrowRight size={16} /></a>
          <a href="tel:+4975131844">+49 751 31844 <ArrowRight size={16} /></a>
          <p><MapPin size={16} /> Seestraße 2, 88214 Ravensburg</p>
          <p><CalendarDays size={16} /> Dienstag–Samstag nach Vereinbarung · Montag geschlossen</p>
        </div>
      </section>

      <footer className="footer">
        <a className="wordmark" href="#start"><span>Petra M.</span><small>B R A U T A T E L I E R</small></a>
        <p>Ein Kleid, das sich nach dir anfühlt.</p>
        <div><a href="mailto:petra@brautatelier-petra-m.de">Kontakt</a><a href="https://www.brautatelier-petra-m.de/" target="_blank" rel="noreferrer">Bisherige Website</a></div>
        <small>© Konzeptentwurf · Demo von Ebram · Nicht offiziell</small>
      </footer>
      <button
        className={showBackToTop ? 'back-to-top back-to-top-visible' : 'back-to-top'}
        type="button"
        aria-label="Nach oben"
        aria-hidden={!showBackToTop}
        tabIndex={showBackToTop ? 0 : -1}
        onClick={() => document.dispatchEvent(new Event('back-to-top'))}
      >
        <ArrowUp size={20} aria-hidden="true" />
      </button>
      </main>
    </>
  )
}

export default App
