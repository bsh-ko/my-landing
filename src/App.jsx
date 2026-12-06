import content from './content.js'
import Waitlist from './components/Waitlist.jsx'
import './App.css'

function App() {
  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#home" aria-label={content.navigation.home}>
            <span className="brand-mark" aria-hidden="true" />
            <span>{content.brand}</span>
          </a>
          <nav className="main-nav" aria-label={content.navigation.label}>
            {content.navigation.links.map((link) => (
              <a key={link.href} href={link.href}>{link.label}</a>
            ))}
          </nav>
          <a className="header-cta" href="#waitlist">{content.navigation.cta}</a>
        </div>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-inner content-width">
            <div className="hero-copy">
              <p className="eyebrow"><span aria-hidden="true">✦</span> {content.hero.eyebrow}</p>
              <h1>{content.hero.title}</h1>
              <p className="hero-description">{content.hero.description}</p>
              <a className="button button-primary" href="#waitlist">
                {content.hero.cta}<span aria-hidden="true">↗</span>
              </a>
              <p className="hero-note">{content.hero.note}</p>
            </div>

            <div className="meal-visual" aria-label={content.hero.visualLabel} role="img">
              <div className="visual-sun" />
              <div className="visual-card visual-card-top">
                <span className="visual-card-icon" aria-hidden="true">{content.hero.visual.topIcon}</span>
                <span>{content.hero.visual.topLabel}</span>
              </div>
              <div className="meal-plate">
                <div className="plate-food plate-rice">
                  <span>{content.hero.visual.riceLabel}</span>
                </div>
                <div className="plate-food plate-greens" />
                <div className="plate-food plate-main" />
                <div className="plate-food plate-side" />
              </div>
              <div className="visual-card visual-card-bottom">
                <span className="visual-card-icon" aria-hidden="true">{content.hero.visual.bottomIcon}</span>
                <span>{content.hero.visual.bottomLabel}</span>
              </div>
              <span className="visual-spark visual-spark-one" aria-hidden="true">✳</span>
              <span className="visual-spark visual-spark-two" aria-hidden="true">✦</span>
            </div>
          </div>
        </section>

        <section className="section problems-section" id="concerns">
          <div className="content-width">
            <div className="section-heading">
              <p className="eyebrow">{content.concerns.eyebrow}</p>
              <h2>{content.concerns.title}</h2>
              <p>{content.concerns.description}</p>
            </div>
            <div className="problem-grid">
              {content.concerns.items.map((item, index) => (
                <article className="problem-card" key={item.text}>
                  <span className={`problem-illustration problem-illustration-${index + 1}`} aria-hidden="true">
                    {item.icon}
                  </span>
                  <p>{item.text}</p>
                  <span className="card-arrow" aria-hidden="true">↗</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section solution-section" id="solution">
          <div className="content-width">
            <div className="section-heading">
              <p className="eyebrow">{content.solution.eyebrow}</p>
              <h2>{content.solution.title}</h2>
              <p>{content.solution.description}</p>
            </div>
            <div className="solution-grid">
              {content.solution.items.map((item, index) => (
                <article className="solution-card" key={item.title}>
                  <span className={`solution-icon solution-icon-${index + 1}`} aria-hidden="true">
                    {item.icon}
                  </span>
                  <span className="solution-number">0{index + 1}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section steps-section" id="how-it-works">
          <div className="content-width steps-inner">
            <div className="section-heading">
              <p className="eyebrow">{content.steps.eyebrow}</p>
              <h2>{content.steps.title}</h2>
              <p>{content.steps.description}</p>
            </div>
            <ol className="steps-list">
              {content.steps.items.map((item, index) => (
                <li className="step-item" key={item.title}>
                  <span className="step-number">0{index + 1}</span>
                  <span className="step-icon" aria-hidden="true">{item.icon}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section faq-section" id="faq">
          <div className="content-width">
            <div className="section-heading">
              <p className="eyebrow">{content.faq.eyebrow}</p>
              <h2>{content.faq.title}</h2>
              <p>{content.faq.description}</p>
            </div>
            <div className="faq-list">
              {content.faq.items.map((item) => (
                <details key={item.question}>
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <Waitlist />
      </main>

      <footer className="site-footer">
        <div className="content-width footer-inner">
          <a className="brand footer-brand" href="#home">
            <span className="brand-mark" aria-hidden="true" />
            <span>{content.brand}</span>
          </a>
          <p>{content.footer.copy}</p>
        </div>
      </footer>
    </>
  )
}

export default App
