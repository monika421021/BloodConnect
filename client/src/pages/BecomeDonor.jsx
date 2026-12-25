import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import Alert from '../components/Alert';
import { useAuth } from '../context/AuthContext';
import { BLOOD_GROUPS, donorApi } from '../services/api';

export default function BecomeDonor() {
  const { user, setUser, isDonor } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: user?.name || '',
    bloodGroup: '',
    city: '',
    area: '',
    available: true,
    shareContactConsent: false,
  });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  if (isDonor) return <Navigate to="/dashboard" replace />;

  function onChange(e) {
    const { name, type, checked, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    setErrors({});
    setMessage('');
    if (!form.shareContactConsent) {
      setErrors({ shareContactConsent: 'Consent is required to register as a donor.' });
      return;
    }
    setLoading(true);
    try {
      await donorApi.create({
        ...form,
        available: Boolean(form.available),
        shareContactConsent: true,
      });
      setUser((prev) => ({ ...prev, isDonor: true }));
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setMessage(err.message);
      setErrors(err.errors || {});
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="page">
      <div className="container auth-wrap">
        <div className="card">
          <h1>Register as a donor</h1>
          <p className="muted">Your phone is stored privately. It is shared only after an authenticated contact request.</p>
          <Alert>{message}</Alert>
          <form className="form-grid" onSubmit={onSubmit}>
            <label>
              Display name
              <input name="name" value={form.name} onChange={onChange} required minLength={2} />
              {errors.name && <span className="field-error">{errors.name}</span>}
            </label>
            <div className="form-row">
              <label>
                Blood group
                <select name="bloodGroup" value={form.bloodGroup} onChange={onChange} required>
                  <option value="">Select</option>
                  {BLOOD_GROUPS.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
                {errors.bloodGroup && <span className="field-error">{errors.bloodGroup}</span>}
              </label>
              <label>
                City
                <input name="city" value={form.city} onChange={onChange} required />
                {errors.city && <span className="field-error">{errors.city}</span>}
              </label>
            </div>
            <label>
              Area (optional)
              <input name="area" value={form.area} onChange={onChange} />
            </label>
            <label className="checkbox">
              <input type="checkbox" name="available" checked={form.available} onChange={onChange} />
              I am currently available to donate
            </label>
            <label className="checkbox">
              <input type="checkbox" name="shareContactConsent" checked={form.shareContactConsent} onChange={onChange} />
              I consent to share my phone and email with logged-in users who request contact.
            </label>
            {errors.shareContactConsent && <span className="field-error">{errors.shareContactConsent}</span>}
            <button className="btn btn-primary" type="submit" disabled={loading}>
              {loading ? 'Saving…' : 'Create donor profile'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
