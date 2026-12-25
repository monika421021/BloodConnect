import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Alert from '../components/Alert';
import { useAuth } from '../context/AuthContext';
import { authApi } from '../services/api';

export default function Register() {
  const { loginSuccess } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  function onChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    setMessage('');
    setErrors({});
    if (form.password.length < 8) {
      setErrors({ password: 'Password must be at least 8 characters.' });
      return;
    }
    setLoading(true);
    try {
      const res = await authApi.register(form);
      loginSuccess(res.data.token, res.data.user);
      navigate('/', { replace: true });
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
          <h1>Create your account</h1>
          <p className="muted">You’ll need an account to register as a donor or submit a blood request.</p>
          <Alert>{message}</Alert>
          <form className="form-grid" onSubmit={onSubmit}>
            <label>
              Full name
              <input name="name" value={form.name} onChange={onChange} required minLength={2} />
              {errors.name && <span className="field-error">{errors.name}</span>}
            </label>
            <label>
              Email
              <input type="email" name="email" value={form.email} onChange={onChange} required />
              {errors.email && <span className="field-error">{errors.email}</span>}
            </label>
            <label>
              Phone
              <input name="phone" value={form.phone} onChange={onChange} required />
              {errors.phone && <span className="field-error">{errors.phone}</span>}
            </label>
            <label>
              Password
              <input type="password" name="password" value={form.password} onChange={onChange} required minLength={8} />
              {errors.password && <span className="field-error">{errors.password}</span>}
            </label>
            <button className="btn btn-primary" type="submit" disabled={loading}>
              {loading ? 'Creating account…' : 'Register'}
            </button>
          </form>
          <p className="muted">
            Already registered? <Link to="/login">Login</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
