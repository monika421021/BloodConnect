import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="page">
      <div className="container">
        <div className="card">
          <h1>Page not found</h1>
          <p className="muted">The page you requested does not exist.</p>
          <Link className="btn btn-primary" to="/">
            Back home
          </Link>
        </div>
      </div>
    </section>
  );
}
