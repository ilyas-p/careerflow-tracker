import { useState } from 'react';
import { createJob } from '../services/api';

const STATUSES = ['Applied', 'Interviewing', 'Offer', 'Rejected'];

export default function JobForm({ onCreated }) {
  const [form, setForm] = useState({ company: '', position: '', status: 'Applied', notes: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.company.trim() || !form.position.trim()) {
      setError('Company and position are required.');
      return;
    }
    setLoading(true);
    try {
      await createJob(form);
      setForm({ company: '', position: '', status: 'Applied', notes: '' });
      onCreated();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add job.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="job-form" onSubmit={handleSubmit}>
      <h2>Add Application</h2>
      {error && <p className="form-error">{error}</p>}
      <div className="form-grid">
        <input name="company" placeholder="Company *" value={form.company} onChange={handleChange} />
        <input name="position" placeholder="Position *" value={form.position} onChange={handleChange} />
        <select name="status" value={form.status} onChange={handleChange}>
          {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <textarea name="notes" placeholder="Notes (optional)" value={form.notes} onChange={handleChange} />
      </div>
      <button type="submit" disabled={loading}>{loading ? 'Adding…' : 'Add Application'}</button>
    </form>
  );
}