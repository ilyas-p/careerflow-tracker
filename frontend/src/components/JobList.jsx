import JobCard from './JobCard';

export default function JobList({ jobs, filter, onChange }) {
  const visible = filter === 'All' ? jobs : jobs.filter((j) => j.status === filter);

  if (!visible.length) return <p className="empty">No applications to show.</p>;

  return (
    <div className="job-list">
      {visible.map((job) => (
        <JobCard key={job._id} job={job} onChange={onChange} />
      ))}
    </div>
  );
}