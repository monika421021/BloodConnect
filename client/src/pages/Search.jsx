import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Alert from '../components/Alert';
import DonorCard from '../components/DonorCard';
import Loader from '../components/Loader';
import SearchForm from '../components/SearchForm';
import { useAuth } from '../context/AuthContext';
import { donorApi } from '../services/api';

export default function Search() {
  const { isAuthenticated } = useAuth();
  const [params, setParams] = useSearchParams();
  const [form, setForm] = useState({
    bloodGroup: params.get('bloodGroup') || '',
    city: params.get('city') || '',
  });
  const [donors, setDonors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [contact, setContact] = useState(null);
  const [contactingId, setContactingId] = useState(null);

  async function runSearch(bloodGroup, city) {
    setError('');
    setMessage('');
    setContact(null);
    setLoading(true);
    setSearched(true);
    try {
      const res = await donorApi.search(bloodGroup, city);
      setDonors(res.data.donors);
      setMessage(res.message);
    } catch (err) {
      setDonors([]);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const bloodGroup = params.get('bloodGroup');
    const city = params.get('city');
    if (bloodGroup && city) {
      setForm({ bloodGroup, city });
      runSearch(bloodGroup, city);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params]);

  function onChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function onSubmit(e) {
    e.preventDefault();
    setParams({ bloodGroup: form.bloodGroup, city: form.city });
  }

  async function onContact(id) {
    setContactingId(id);
    setError('');
    try {
      const res = await donorApi.contact(id);
      setContact(res.data.contact);
      setMessage(res.message);
    } catch (err) {
      setError(err.message);
    } finally {
      setContactingId(null);
    }
  }

  return (
    <section className="page">
      <div className="container">
        <div className="section-head">
          <div>
            <h1>Find blood donors</h1>
            <p className="muted">Results come from MongoDB. Phone numbers stay hidden until you request them.</p>
          </div>
        </div>
        <div className="card">
          <SearchForm {...form} onChange={onChange} onSubmit={onSubmit} loading={loading} />
        </div>
        <div style={{ marginTop: 18 }}>
          <Alert>{error}</Alert>
          {message && !error && <Alert type="success">{message}</Alert>}
          {contact && (
            <Alert type="info">
              {contact.name}: {contact.phone} · {contact.email}
            </Alert>
          )}
        </div>
        {loading && <Loader label="Searching donors…" />}
        {!loading && searched && donors.length === 0 && <div className="empty">No donors found for this blood group and city.</div>}
        {!loading && donors.length > 0 && (
          <div className="cards" style={{ marginTop: 20 }}>
            {donors.map((donor) => (
              <DonorCard
                key={donor.id}
                donor={donor}
                canRequestContact={isAuthenticated}
                contactingId={contactingId}
                onContact={onContact}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
