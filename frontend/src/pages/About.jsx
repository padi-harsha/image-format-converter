import { Link } from 'react-router-dom'
import Icon from '../components/Icon'
import { APP_NAME, FORMATS, MAX_SIZE_MB } from '../utils/helpers'
import './About.css'

const STEPS = [
  {
    title: 'Upload your image',
    text: 'Choose a file from your device or drag it in. The file type and size are checked before anything else happens.',
  },
  {
    title: 'Choose a format',
    text: 'Select JPG, PNG or WebP and, for JPG and WebP, set the quality you want.',
  },
  {
    title: 'Convert',
    text: 'The image is sent to the conversion server, which creates a new file in the format you selected.',
  },
  {
    title: 'Download',
    text: 'Compare the original and converted file sizes, then download the result.',
  },
]

// NOTE: keep this text in sync with what the backend really does.
const PRIVACY = [
  {
    icon: 'lock',
    title: 'Only what is needed',
    text: 'Only the image you select and your chosen settings are sent for conversion. No account or personal details are required.',
  },
  {
    icon: 'shield',
    title: 'Checked before it is sent',
    text: `Files are validated for type and size (up to ${MAX_SIZE_MB} MB) in your browser before they are sent.`,
  },
  {
    icon: 'refresh',
    title: 'Temporary processing',
    text: 'Images are processed only to create your converted file and are not meant to be stored.',
  },
  {
    icon: 'checkCircle',
    title: 'No hidden extras',
    text: 'The app does not edit, sell or share your images.',
  },
]

const FORMAT_DETAILS = {
  JPG: { bestFor: 'Photos', transparency: 'No', compression: 'Lossy' },
  PNG: { bestFor: 'Graphics and screenshots', transparency: 'Yes', compression: 'Lossless' },
  WebP: { bestFor: 'Websites', transparency: 'Yes', compression: 'Lossy or lossless' },
}

function About() {
  return (
    <>
      {/* ---------- Intro ---------- */}
      <section className="about-intro">
        <div className="container">
          <div className="page-header">
            <span className="eyebrow">About {APP_NAME}</span>
            <h1>Image conversion, made simple</h1>
            <p>
              {APP_NAME} is a web application that converts images from one format to
              another. Upload a picture, choose the format you need and download the
              result in a few clicks.
            </p>
          </div>
        </div>
      </section>

      {/* ---------- Supported formats ---------- */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <h2>Supported formats</h2>
            <p>
              Convert to JPG, PNG or WebP. You can also upload GIF and BMP images and
              convert them to any of these three formats.
            </p>
          </div>

          <div className="table-wrap card">
            <table className="format-table">
              <thead>
                <tr>
                  <th>Format</th>
                  <th>Best for</th>
                  <th>Transparency</th>
                  <th>Compression</th>
                </tr>
              </thead>
              <tbody>
                {FORMATS.map((format) => (
                  <tr key={format.id}>
                    <td><strong>{format.id}</strong></td>
                    <td>{FORMAT_DETAILS[format.id].bestFor}</td>
                    <td>{FORMAT_DETAILS[format.id].transparency}</td>
                    <td>{FORMAT_DETAILS[format.id].compression}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ---------- How it works ---------- */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>How the conversion works</h2>
            <p>Four simple steps from upload to download.</p>
          </div>

          <div className="process-grid">
            {STEPS.map((step, index) => (
              <div key={step.title} className="card card-hover process-card">
                <span className="process-number">{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Privacy and security ---------- */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <h2>Privacy and security</h2>
            <p>Your images are yours. Here is how they are handled.</p>
          </div>

          <div className="privacy-grid">
            {PRIVACY.map((item) => (
              <div key={item.title} className="card card-hover privacy-card">
                <div className="icon-box">
                  <Icon name={item.icon} size={22} />
                </div>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Call to action ---------- */}
      <section className="cta">
        <div className="container">
          <div className="cta-box">
            <h2>Try it yourself</h2>
            <p>Convert your first image in under a minute.</p>
            <Link to="/converter" className="btn btn-light btn-lg">
              Get Started
              <Icon name="arrowRight" size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

export default About