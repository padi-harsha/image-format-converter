import { Link } from 'react-router-dom'
import Icon from '../components/Icon'
import { FORMATS, MAX_SIZE_MB } from '../utils/helpers'
import './Home.css'

const FEATURES = [
  {
    icon: 'zap',
    title: 'Fast',
    text: 'Upload an image, pick a format and get your converted file within seconds.',
  },
  {
    icon: 'pointer',
    title: 'Simple',
    text: 'A clear three-step workflow. No account and no complicated settings.',
  },
  {
    icon: 'shield',
    title: 'Secure',
    text: 'Your image is only used to perform the conversion you asked for.',
  },
  {
    icon: 'layers',
    title: 'Multiple Formats',
    text: 'Convert between JPG, PNG and WebP, with more formats planned.',
  },
]

function Home() {
  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-text">
            <span className="eyebrow">Free online image converter</span>
            <h1>
              Convert your images to any format,{' '}
              <span className="highlight">in seconds.</span>
            </h1>
            <p>
              Switch between JPG, PNG and WebP with a clean and simple workflow.
              Upload, choose a format and download. No sign-up needed.
            </p>

            <div className="hero-actions">
              <Link to="/converter" className="btn btn-primary btn-lg">
                Get Started
                <Icon name="arrowRight" size={18} />
              </Link>
              <Link to="/about" className="btn btn-secondary btn-lg">
                How it works
              </Link>
            </div>

            <ul className="hero-points">
              <li><Icon name="check" size={16} /> No account needed</li>
              <li><Icon name="check" size={16} /> JPG, PNG and WebP</li>
              <li><Icon name="check" size={16} /> Up to {MAX_SIZE_MB} MB per image</li>
            </ul>
          </div>

          {/* Decorative preview card (not real data) */}
          <div className="hero-visual" aria-hidden="true">
            <div className="visual-card">
              <div className="visual-row">
                <div className="file-chip">
                  <Icon name="image" size={22} />
                  <div>
                    <strong>photo.png</strong>
                    <span>2.4 MB</span>
                  </div>
                </div>
                <div className="visual-arrow">
                  <Icon name="arrowRight" size={20} />
                </div>
                <div className="file-chip file-chip-accent">
                  <Icon name="image" size={22} />
                  <div>
                    <strong>photo.webp</strong>
                    <span>640 KB</span>
                  </div>
                </div>
              </div>

              <div className="visual-progress">
                <span />
              </div>

              <div className="visual-footer">
                <span className="visual-status">
                  <Icon name="checkCircle" size={16} />
                  Conversion complete
                </span>
                <span className="badge">73% smaller</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Supported formats ---------- */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <h2>Supported formats</h2>
            <p>Choose the format that fits your needs. More formats are coming soon.</p>
          </div>

          <div className="formats-grid">
            {FORMATS.map((format) => (
              <div key={format.id} className="card card-hover format-tile">
                <span className="format-name">{format.id}</span>
                <span className="format-ext">.{format.extension}</span>
                <p>{format.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Features ---------- */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Why use {`this converter`}?</h2>
            <p>Everything you need for quick image conversion, nothing you don't.</p>
          </div>

          <div className="features-grid">
            {FEATURES.map((feature) => (
              <div key={feature.title} className="card card-hover">
                <div className="icon-box">
                  <Icon name={feature.icon} size={22} />
                </div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-text">{feature.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Call to action ---------- */}
      <section className="cta">
        <div className="container">
          <div className="cta-box">
            <h2>Ready to convert your first image?</h2>
            <p>It only takes three steps: upload, choose a format and download.</p>
            <Link to="/converter" className="btn btn-light btn-lg">
              Open the Converter
              <Icon name="arrowRight" size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home