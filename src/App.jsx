import { useEffect, useState } from 'react'
import content from './content.js'
import Waitlist from './components/Waitlist.jsx'
import './App.css'

const THEME_STORAGE_KEY = 'mylanding-theme'

function getInitialTheme() {
  try {
    const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY)
    if (savedTheme === 'dark' || savedTheme === 'light') return savedTheme
  } catch (error) {
    console.warn('Could not read the saved theme preference.', error)
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function SectionHeading({ eyebrow, title, description, centered = false }) {
  return (
    <div className={`section-heading${centered ? ' section-heading-centered' : ''}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  )
}

function App() {
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  function toggleTheme() {
    const nextTheme = theme === 'dark' ? 'light' : 'dark'
    setTheme(nextTheme)
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme)
    } catch (error) {
      console.warn('Could not save the theme preference.', error)
    }
  }

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#top" aria-label={content.brand.name}>
            <span className="brand-mark" aria-hidden="true">
              {content.brand.mark}
            </span>
            <span className="brand-copy">
              <span className="brand-name">{content.brand.name}</span>
              <span className="brand-tagline">{content.brand.tagline}</span>
            </span>
          </a>
          <nav className="navigation" aria-label={content.navigation.label}>
            {content.navigation.links.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
            <a className="navigation-action" href={content.navigation.actionHref}>
              {content.navigation.action}
            </a>
            <button
              className="theme-toggle"
              type="button"
              aria-label={theme === 'dark' ? content.theme.switchToLight : content.theme.switchToDark}
              onClick={toggleTheme}
            >
              <span className="theme-icon" aria-hidden="true">
                {theme === 'dark' ? '☀' : '☾'}
              </span>
              <span>{theme === 'dark' ? content.theme.lightLabel : content.theme.darkLabel}</span>
            </button>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero-section" id="top">
          <div className="hero-inner page-width">
            <div className="hero-copy">
              <p className="eyebrow hero-eyebrow">{content.hero.eyebrow}</p>
              <h1>{content.hero.title}</h1>
              <p className="hero-description">{content.hero.description}</p>
              <a className="button button-primary" href={content.hero.actionHref}>
                {content.hero.action}
                <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div
              className="hero-visual"
              role="img"
              aria-label={content.hero.visualLabel}
            >
              <div className="visual-orbit orbit-one" />
              <div className="visual-orbit orbit-two" />
              <div className="overview-card">
                <div className="overview-topline">
                  <span className="overview-icon" aria-hidden="true">✓</span>
                  <span>{content.hero.visualStatus}</span>
                  <span className="status-dot" aria-hidden="true" />
                </div>
                <h2>{content.hero.visualLabel}</h2>
                <div className="overview-metrics">
                  <div className="metric-card metric-primary">
                    <span className="metric-icon" aria-hidden="true">⌂</span>
                    <span className="metric-label">{content.hero.siteCount}</span>
                    <strong>{content.hero.siteCountValue}</strong>
                  </div>
                  <div className="metric-card">
                    <span className="metric-icon" aria-hidden="true">⌕</span>
                    <span className="metric-label">{content.hero.leakStatus}</span>
                    <strong>{content.hero.leakStatusValue}</strong>
                  </div>
                  <div className="metric-card">
                    <span className="metric-icon" aria-hidden="true">↗</span>
                    <span className="metric-label">{content.hero.responseStatus}</span>
                    <strong>{content.hero.responseStatusValue}</strong>
                  </div>
                </div>
                <p className="overview-footnote">{content.hero.visualFootnote}</p>
              </div>
              <span className="floating-seal" aria-hidden="true">✓</span>
            </div>
          </div>
          <a className="scroll-cue" href="#problem">
            <span aria-hidden="true" />
            {content.problem.eyebrow}
          </a>
        </section>

        <section className="content-section problem-section" id={content.problem.id}>
          <div className="page-width">
            <SectionHeading
              eyebrow={content.problem.eyebrow}
              title={content.problem.title}
              description={content.problem.description}
              centered
            />
            <div className="problem-grid">
              {content.problem.cards.map((card, index) => (
                <article className="problem-card" key={card}>
                  <span className="card-index">0{index + 1}</span>
                  <span className="problem-mark" aria-hidden="true">
                    {['?', '↻', '…'][index]}
                  </span>
                  <p>{card}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section solution-section" id={content.solution.id}>
          <div className="page-width">
            <SectionHeading
              eyebrow={content.solution.eyebrow}
              title={content.solution.title}
              description={content.solution.description}
              centered
            />
            <div className="steps-grid">
              {content.solution.steps.map((step, index) => (
                <article className="step-card" key={step.title}>
                  <div className="step-topline">
                    <span className="step-number">0{index + 1}</span>
                    {index < content.solution.steps.length - 1 && (
                      <span className="step-connector" aria-hidden="true" />
                    )}
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section faq-section" id={content.faq.id}>
          <div className="page-width">
            <SectionHeading
              eyebrow={content.faq.eyebrow}
              title={content.faq.title}
              centered
            />
            <div className="faq-list">
              {content.faq.items.map((item, index) => (
                <details className="faq-item" key={item.question}>
                  <summary>
                    <span className="faq-number">0{index + 1}</span>
                    <span className="faq-question">{item.question}</span>
                    <span className="faq-toggle" aria-hidden="true" />
                  </summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <Waitlist />

        <section className="content-section benefits-section" id={content.benefits.id}>
          <div className="page-width benefits-layout">
            <SectionHeading
              eyebrow={content.benefits.eyebrow}
              title={content.benefits.title}
            />
            <div className="benefit-list">
              {content.benefits.cards.map((card, index) => (
                <article className="benefit-card" key={card.title}>
                  <span className="benefit-check" aria-hidden="true">✓</span>
                  <div>
                    <h3>{card.title}</h3>
                    <p>{card.description}</p>
                  </div>
                  <span className="benefit-index">0{index + 1}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section privacy-section" id={content.privacy.id}>
          <div className="page-width privacy-panel">
            <div className="privacy-symbol" aria-hidden="true">i</div>
            <div className="privacy-copy">
              <SectionHeading
                eyebrow={content.privacy.eyebrow}
                title={content.privacy.title}
                description={content.privacy.description}
              />
              <a className="text-link" href={`#${content.privacy.detailsId}`}>
                {content.privacy.link}
                <span aria-hidden="true">↗</span>
              </a>
              <p className="privacy-details" id={content.privacy.detailsId}>
                {content.privacy.details}
              </p>
            </div>
          </div>
        </section>

        <section className="updates-section" id={content.updates.id}>
          <div className="updates-decoration" aria-hidden="true" />
          <div className="page-width updates-inner">
            <div>
              <p className="eyebrow">{content.updates.eyebrow}</p>
              <h2>{content.updates.title}</h2>
              <p className="updates-description">{content.updates.description}</p>
            </div>
            <a className="button button-light" href={content.updates.actionHref}>
              {content.updates.action}
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-width footer-inner">
          <p>{content.footer.note}</p>
          <a href="#top">
            {content.footer.backToTop}
            <span aria-hidden="true">↑</span>
          </a>
        </div>
      </footer>
    </>
  )
}

export default App
