import { BLOOD_GROUPS } from '../services/api';

export default function SearchForm({ bloodGroup, city, onChange, onSubmit, loading, submitLabel = 'Search donors' }) {
  return (
    <form className="form-grid" onSubmit={onSubmit}>
      <div className="form-row">
        <label>
          Blood group
          <select name="bloodGroup" value={bloodGroup} onChange={onChange} required>
            <option value="">Select group</option>
            {BLOOD_GROUPS.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </label>
        <label>
          City
          <input name="city" value={city} onChange={onChange} placeholder="e.g. Mumbai" required minLength={2} />
        </label>
      </div>
      <button className="btn btn-primary" type="submit" disabled={loading}>
        {loading ? 'Searching…' : submitLabel}
      </button>
    </form>
  );
}
