import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <strong>BloodConnect</strong>
          <p className="muted">A community platform that helps patients find willing blood donors nearby.</p>
        </div>
        <div>
          <strong>Explore</strong>
          <p><Link to="/search">Search donors</Link></p>
          <p><Link to="/register">Create account</Link></p>
        </div>
        <div>
          <strong>Safety</strong>
          <p>Phone numbers are never shown publicly. Contact is shared only after login and donor consent.</p>
        </div>
      </div>
    </footer>
  );
}
