import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Alert from '../components/Alert';
import { useAuth } from '../context/AuthContext';
import { authApi } from '../services/api';

export default function Login() {
  const { loginSuccess } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: '', password: '' });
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
    setLoading(true);
    try {
      const res = await authApi.login(form);
      loginSuccess(res.data.token, res.data.user);
      const dest = location.state?.from || (res.data.user.role === 'admin' ? '/admin' : '/');
      navigate(dest, { replace: true });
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
          <h1>Welcome back</h1>
          <p className="muted">Log in to request contact details, donate, or manage requests.</p>
          <Alert>{message}</Alert>
          <form className="form-grid" onSubmit={onSubmit}>
            <label>
              Email
              <input type="email" name="email" value={form.email} onChange={onChange} required />
              {errors.email && <span className="field-error">{errors.email}</span>}
            </label>
            <label>
              Password
              <input type="password" name="password" value={form.password} onChange={onChange} required />
              {errors.password && <span className="field-error">{errors.password}</span>}
            </label>
            <button className="btn btn-primary" type="submit" disabled={loading}>
              {loading ? 'Signing in…' : 'Login'}
            </button>
          </form>
          <p className="muted">
            New here? <Link to="/register">Create an account</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
