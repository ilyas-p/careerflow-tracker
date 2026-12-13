import { updateJob, deleteJob } from '../services/api';

const STATUSES = ['Applied', 'Interviewing', 'Offer', 'Rejected'];

export default function JobCard({ job, onChange }) {
  const handleStatus = async (e) => {
    try {
      await updateJob(job._id, { ...job, status: e.target.value });
      onChange();
    } catch (err) {
      alert('Could not update status.');
    }
  };

  const handleDelete = async () => {
    if (!window.confirm(`Delete ${job.company}?`)) return;
    try {
      await deleteJob(job._id);
      onChange();
    } catch (err) {
      alert('Could not delete job.');
    }
  };

  return (
    <article className="job-card">
      <div className="job-head">
        <h3>{job.company}</h3>
        <span className={`badge badge-${job.status.toLowerCase()}`}>{job.status}</span>
      </div>
      <p className="job-position">{job.position}</p>
      {job.notes && <p className="job-notes">{job.notes}</p>}
      <div className="job-foot">
        <span className="job-date">
          Applied: {new Date(job.dateApplied).toLocaleDateString()}
        </span>
        <div className="job-actions">
          <select value={job.status} onChange={handleStatus}>
            {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          <button className="btn-delete" onClick={handleDelete}>Delete</button>
        </div>
      </div>
    </article>
  );
}