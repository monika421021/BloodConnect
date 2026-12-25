import { useEffect, useState } from 'react';
import Alert from '../components/Alert';
import Loader from '../components/Loader';
import { BLOOD_GROUPS, donorApi } from '../services/api';

export default function Dashboard() {
  const [donor, setDonor] = useState(null);
  const [form, setForm] = useState(null);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  async function load() {
    setError('');
    setLoading(true);
    try {
      const [profile, matching] = await Promise.all([donorApi.me(), donorApi.matchingRequests()]);
      setDonor(profile.data.donor);
      setForm({
        name: profile.data.donor.name,
        bloodGroup: profile.data.donor.bloodGroup,
        city: profile.data.donor.city,
        area: profile.data.donor.area || '',
        available: profile.data.donor.available,
        shareContactConsent: true,
      });
      setRequests(matching.data.requests);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  function onChange(e) {
    const { name, type, checked, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError('');
    setSuccess('');
    try {
      const res = await donorApi.update({
        ...form,
        available: Boolean(form.available),
        shareContactConsent: true,
      });
      setDonor(res.data.donor);
      setSuccess('Donor profile updated.');
      const matching = await donorApi.matchingRequests();
      setRequests(matching.data.requests);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function accept(id) {
    setError('');
    setSuccess('');
    try {
      await donorApi.acceptRequest(id);
      setSuccess('You accepted this request.');
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) return <Loader label="Loading donor dashboard…" />;
  if (!form) {
    return (
      <section className="page">
        <div className="container">
          <Alert>{error || 'Unable to load donor profile.'}</Alert>
        </div>
      </section>
    );
  }

  return (
    <section className="page">
      <div className="container">
        <h1>Donor dashboard</h1>
        <p className="muted">Update your availability and respond to matching blood requests in your city.</p>
        <Alert>{error}</Alert>
        <Alert type="success">{success}</Alert>
        <div className="info-grid">
          <form className="card form-grid" onSubmit={onSubmit}>
            <h3>Your donor profile</h3>
            <label>
              Name
              <input name="name" value={form.name} onChange={onChange} required />
            </label>
            <div className="form-row">
              <label>
                Blood group
                <select name="bloodGroup" value={form.bloodGroup} onChange={onChange}>
                  {BLOOD_GROUPS.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                City
                <input name="city" value={form.city} onChange={onChange} required />
              </label>
            </div>
            <label>
              Area
              <input name="area" value={form.area} onChange={onChange} />
            </label>
            <label className="checkbox">
              <input type="checkbox" name="available" checked={form.available} onChange={onChange} />
              Available to donate
            </label>
            <p className="muted">Consent remains active so logged-in users can request your contact details.</p>
            <button className="btn btn-primary" type="submit" disabled={saving}>
              {saving ? 'Saving…' : 'Save changes'}
            </button>
          </form>
          <div className="card">
            <h3>Matching requests</h3>
            {requests.length === 0 && <div className="empty">No open requests match your blood group and city.</div>}
            {requests.map((req) => (
              <article key={req.id} className="donor-card" style={{ marginBottom: 16 }}>
                <div>
                  <span className="badge badge-red">{req.bloodGroup}</span>{' '}
                  <span className="badge badge-warn">{req.urgency}</span>{' '}
                  <span className="badge badge-muted">{req.status}</span>
                </div>
                <strong>{req.hospitalName}</strong>
                <p className="muted">
                  {req.city} {req.requesterName ? `· ${req.requesterName}` : ''}
                </p>
                {req.notes && <p>{req.notes}</p>}
                {['pending', 'approved'].includes(req.status) && donor?.available && (
                  <button className="btn btn-outline" type="button" onClick={() => accept(req.id)}>
                    Accept request
                  </button>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
