import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Alert from '../components/Alert';
import Loader from '../components/Loader';
import { requestApi } from '../services/api';

export default function MyRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  async function load() {
    setLoading(true);
    setError('');
    try {
      const res = await requestApi.mine();
      setRequests(res.data.requests);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function cancel(id) {
    setError('');
    setSuccess('');
    try {
      await requestApi.cancel(id);
      setSuccess('Request cancelled.');
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section className="page">
      <div className="container">
        <div className="section-head">
          <div>
            <h1>My requests</h1>
            <p className="muted">Track hospital requests and their current status.</p>
          </div>
          <Link className="btn btn-primary" to="/request-blood">
            New request
          </Link>
        </div>
        <Alert>{error}</Alert>
        <Alert type="success">{success}</Alert>
        {loading && <Loader label="Loading your requests…" />}
        {!loading && requests.length === 0 && (
          <div className="empty">You have not submitted any blood requests yet.</div>
        )}
        <div className="cards">
          {requests.map((req) => (
            <article className="card donor-card" key={req.id}>
              <div>
                <span className="badge badge-red">{req.bloodGroup}</span>{' '}
                <span className="badge badge-warn">{req.urgency}</span>{' '}
                <span className="badge badge-muted">{req.status}</span>
              </div>
              <h3>{req.hospitalName}</h3>
              <p className="muted">{req.city}</p>
              {req.notes && <p>{req.notes}</p>}
              <p className="muted">Updated {new Date(req.updatedAt).toLocaleString()}</p>
              {!['fulfilled', 'cancelled', 'rejected'].includes(req.status) && (
                <button className="btn btn-outline" type="button" onClick={() => cancel(req.id)}>
                  Cancel request
                </button>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
