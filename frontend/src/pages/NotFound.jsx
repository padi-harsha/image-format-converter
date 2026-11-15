import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <section className="container not-found">
      <h1>404</h1>
      <p>Sorry, we couldn't find that page.</p>
      <Link to="/" className="btn btn-primary">
        Back to Home
      </Link>
    </section>
  )
}

export default NotFound
