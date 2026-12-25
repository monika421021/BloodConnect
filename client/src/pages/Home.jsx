import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import SearchForm from '../components/SearchForm';
import Alert from '../components/Alert';
import Loader from '../components/Loader';
import { statsApi } from '../services/api';

export default function Home() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ bloodGroup: '', city: '' });
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');
  const [loadingStats, setLoadingStats] = useState(true);

  useEffect(() => {
    let cancelled = false;
    statsApi
      .get()
      .then((res) => {
        if (!cancelled) setStats(res.data.stats);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoadingStats(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  function onChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function onSubmit(e) {
    e.preventDefault();
    navigate(`/search?bloodGroup=${encodeURIComponent(form.bloodGroup)}&city=${encodeURIComponent(form.city)}`);
  }

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">Find a donor. Save a life.</span>
            <h1>BloodConnect helps patients reach willing donors in their city.</h1>
            <p className="lead">
              Search by blood group and city, register as a donor, or post a hospital request. Contact details stay private
              until a logged-in user requests them and the donor has given consent.
            </p>
            <div className="card">
              <h3>Search donors</h3>
              <SearchForm {...form} onChange={onChange} onSubmit={onSubmit} />
            </div>
          </div>
          <div className="hero-visual">
            <div>
              <h2>Every unit counts</h2>
              <p>Register once, keep availability updated, and help hospitals nearby.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {error && <Alert>{error}</Alert>}
          {loadingStats ? (
            <Loader label="Loading live statistics…" />
          ) : (
            <div className="stats">
              <div className="stat">
                <b>{stats?.donors ?? 0}</b>
                Registered donors
              </div>
              <div className="stat">
                <b>{stats?.availableDonors ?? 0}</b>
                Currently available
              </div>
              <div className="stat">
                <b>{stats?.requests ?? 0}</b>
                Blood requests
              </div>
              <div className="stat">
                <b>{stats?.cities ?? 0}</b>
                Cities covered
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="section">
        <div className="container info-grid">
          <article className="card">
            <h3>Become a donor</h3>
            <p className="muted">Add your blood group, city, and consent so verified patients can reach you.</p>
            <Link className="btn btn-primary" to="/become-donor">
              Register as donor
            </Link>
          </article>
          <article className="card">
            <h3>Need blood urgently?</h3>
            <p className="muted">Create an account and submit a hospital request with urgency and city.</p>
            <Link className="btn btn-outline" to="/request-blood">
              Request blood
            </Link>
          </article>
        </div>
      </section>
    </>
  );
}
