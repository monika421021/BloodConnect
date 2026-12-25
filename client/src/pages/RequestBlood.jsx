import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Alert from '../components/Alert';
import { BLOOD_GROUPS, URGENCY_LEVELS, requestApi } from '../services/api';

export default function RequestBlood() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    bloodGroup: '',
    city: '',
    hospitalName: '',
    urgency: 'medium',
    notes: '',
  });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  function onChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    setErrors({});
    setMessage('');
    setLoading(true);
    try {
      await requestApi.create(form);
      navigate('/my-requests', { replace: true });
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
          <h1>Request blood</h1>
          <p className="muted">Tell hospitals and donors what you need. You can track status on My Requests.</p>
          <Alert>{message}</Alert>
          <form className="form-grid" onSubmit={onSubmit}>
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
                Urgency
                <select name="urgency" value={form.urgency} onChange={onChange}>
                  {URGENCY_LEVELS.map((u) => (
                    <option key={u} value={u}>
                      {u}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <label>
              City
              <input name="city" value={form.city} onChange={onChange} required />
              {errors.city && <span className="field-error">{errors.city}</span>}
            </label>
            <label>
              Hospital name
              <input name="hospitalName" value={form.hospitalName} onChange={onChange} required />
              {errors.hospitalName && <span className="field-error">{errors.hospitalName}</span>}
            </label>
            <label>
              Notes
              <textarea name="notes" rows="4" value={form.notes} onChange={onChange} />
            </label>
            <button className="btn btn-primary" type="submit" disabled={loading}>
              {loading ? 'Submitting…' : 'Submit request'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
