import { useEffect, useState } from 'react';
import Alert from '../components/Alert';
import Loader from '../components/Loader';
import { REQUEST_STATUSES, adminApi } from '../services/api';

export default function AdminDashboard() {
  const [tab, setTab] = useState('users');
  const [users, setUsers] = useState([]);
  const [donors, setDonors] = useState([]);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  async function load() {
    setLoading(true);
    setError('');
    try {
      const [u, d, r] = await Promise.all([adminApi.users(), adminApi.donors(), adminApi.requests()]);
      setUsers(u.data.users);
      setDonors(d.data.donors);
      setRequests(r.data.requests);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function toggleAvailability(donor) {
    setError('');
    setSuccess('');
    try {
      await adminApi.updateDonor(donor.id, { available: !donor.available });
      setSuccess('Donor availability updated.');
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  async function changeStatus(id, status) {
    setError('');
    setSuccess('');
    try {
      await adminApi.updateRequestStatus(id, status);
      setSuccess('Request status updated.');
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) return <Loader label="Loading admin dashboard…" />;

  return (
    <section className="page">
      <div className="container">
        <h1>Admin dashboard</h1>
        <p className="muted">Manage users, donor profiles, and blood request status.</p>
        <div className="btn-row" style={{ marginBottom: 16 }}>
          <button className={`btn ${tab === 'users' ? 'btn-primary' : 'btn-ghost'}`} type="button" onClick={() => setTab('users')}>
            Users
          </button>
          <button className={`btn ${tab === 'donors' ? 'btn-primary' : 'btn-ghost'}`} type="button" onClick={() => setTab('donors')}>
            Donors
          </button>
          <button className={`btn ${tab === 'requests' ? 'btn-primary' : 'btn-ghost'}`} type="button" onClick={() => setTab('requests')}>
            Requests
          </button>
        </div>
        <Alert>{error}</Alert>
        <Alert type="success">{success}</Alert>

        {tab === 'users' && (
          <div className="card table-wrap">
            {users.length === 0 ? (
              <div className="empty">No users found.</div>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Role</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u.id}>
                      <td>{u.name}</td>
                      <td>{u.email}</td>
                      <td>{u.phone}</td>
                      <td>{u.role}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {tab === 'donors' && (
          <div className="card table-wrap">
            {donors.length === 0 ? (
              <div className="empty">No donor profiles yet.</div>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Group</th>
                    <th>City</th>
                    <th>Available</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {donors.map((d) => (
                    <tr key={d.id}>
                      <td>{d.name}</td>
                      <td>{d.bloodGroup}</td>
                      <td>{d.city}</td>
                      <td>{d.available ? 'Yes' : 'No'}</td>
                      <td>
                        <button className="btn btn-outline" type="button" onClick={() => toggleAvailability(d)}>
                          {d.available ? 'Mark unavailable' : 'Mark available'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {tab === 'requests' && (
          <div className="card table-wrap">
            {requests.length === 0 ? (
              <div className="empty">No blood requests yet.</div>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th>Hospital</th>
                    <th>Group</th>
                    <th>City</th>
                    <th>Status</th>
                    <th>Update</th>
                  </tr>
                </thead>
                <tbody>
                  {requests.map((r) => (
                    <tr key={r.id}>
                      <td>{r.hospitalName}</td>
                      <td>{r.bloodGroup}</td>
                      <td>{r.city}</td>
                      <td>{r.status}</td>
                      <td>
                        <select value={r.status} onChange={(e) => changeStatus(r.id, e.target.value)}>
                          {REQUEST_STATUSES.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
