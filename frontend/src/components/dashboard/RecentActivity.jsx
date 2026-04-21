import { formatRelativeTime } from '../../utils/formatDate';
import StatusBadge from '../ui/StatusBadge';
import { Briefcase } from 'lucide-react';

const RecentActivity = ({ jobs }) => {
  if (!jobs || jobs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center bg-card rounded-card border border-elevated">
        <Briefcase className="text-text-muted mb-2" size={24} />
        <p className="text-text-secondary text-sm">No activity yet</p>
      </div>
    );
  }

  // Sort by updatedAt, not appliedAt for recent activity
  const recentJobs = [...jobs]
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
    .slice(0, 5);

  return (
    <div className="bg-card rounded-card border border-elevated overflow-hidden">
      <ul className="divide-y divide-elevated">
        {recentJobs.map((job) => (
          <li key={job._id} className="p-4 hover:bg-elevated/50 transition-micro flex items-center justify-between">
            <div>
              <p className="font-medium text-text-primary mb-1">{job.role}</p>
              <p className="text-xs text-text-secondary">{job.company}</p>
            </div>
            <div className="text-right flex flex-col items-end gap-2">
              <StatusBadge status={job.status} />
              <p className="text-xs text-text-muted">{formatRelativeTime(job.updatedAt)}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RecentActivity;
