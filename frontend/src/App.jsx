import { useEffect, useState } from 'react';
import JobForm from './components/JobForm';
import JobList from './components/JobList';
import { getJobs } from './services/api';

const FILTERS = ['All', 'Applied', 'Interviewing', 'Offer', 'Rejected'];

export default function App() {
  const [jobs, setJobs] = useState([]);
  const [filter, setFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchJobs = async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await getJobs();
      setJobs(data);
    } catch (err) {
      setError('Could not load jobs. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchJobs(); }, []);

  const counts = FILTERS.slice(1).reduce((acc, s) => {
    acc[s] = jobs.filter((j) => j.status === s).length;
    return acc;
  }, {});

  return (
    <div className="app">
      <header className="app-header">
        <h1>CareerFlow</h1>
        <p>Track your job applications in one place.</p>
      </header>

      <div className="stats">
        {FILTERS.slice(1).map((s) => (
          <div key={s} className="stat"><strong>{counts[s]}</strong><span>{s}</span></div>
        ))}
      </div>

      <JobForm onCreated={fetchJobs} />

      <div className="filters">
        {FILTERS.map((f) => (
          <button
            key={f}
            className={f === filter ? 'filter active' : 'filter'}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {loading ? <p className="empty">Loading…</p> : error ? <p className="form-error">{error}</p> : (
        <JobList jobs={jobs} filter={filter} onChange={fetchJobs} />
      )}
    </div>
  );
}