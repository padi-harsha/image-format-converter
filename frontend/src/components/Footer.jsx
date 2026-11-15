import { Link } from 'react-router-dom'
import Icon from './Icon'
import { APP_NAME, FORMATS } from '../utils/helpers'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="footer-logo">
            <span className="logo-mark">
              <Icon name="refresh" size={18} />
            </span>
            {APP_NAME}
          </div>
          <p>
            A simple, modern image format converter. Upload an image, choose a
            format and download the result.
          </p>
        </div>

        <div>
          <h4>Pages</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/converter">Converter</Link></li>
            <li><Link to="/about">About</Link></li>
          </ul>
        </div>

        <div>
          <h4>Formats</h4>
          <ul>
            {FORMATS.map((format) => (
              <li key={format.id}>{format.id}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>
          © {new Date().getFullYear()} {APP_NAME}. All rights reserved.
        </span>
        <span>Built with React and Spring Boot</span>
      </div>
    </footer>
  )
}

export default Footer