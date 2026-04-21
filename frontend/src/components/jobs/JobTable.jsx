import { formatRelativeTime } from '../../utils/formatDate';
import StatusDropdown from './StatusDropdown';
import { MoreHorizontal, ExternalLink, Edit2, Trash2 } from 'lucide-react';
import { useState } from 'react';
import ConfirmDialog from '../ui/ConfirmDialog';
import { useDeleteJob } from '../../hooks/useJobs';
import { useUIStore } from '../../store/uiStore';

const JobTable = ({ jobs }) => {
  const [activeMenuId, setActiveMenuId] = useState(null);
  const [jobToDelete, setJobToDelete] = useState(null);
  const deleteMutation = useDeleteJob();
  const { setJobToEdit } = useUIStore();

  return (
    <>
      <div className="overflow-x-auto bg-card border border-elevated rounded-card hidden md:block">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-elevated text-text-secondary text-sm">
              <th className="px-6 py-4 font-medium">Company</th>
              <th className="px-6 py-4 font-medium">Role</th>
              <th className="px-6 py-4 font-medium">Location</th>
              <th className="px-6 py-4 font-medium">Salary</th>
              <th className="px-6 py-4 font-medium">Status</th>
              <th className="px-6 py-4 font-medium">Applied</th>
              <th className="px-6 py-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {jobs.map((job, idx) => (
              <tr 
                key={job._id} 
                className={`border-b border-elevated ${idx % 2 === 0 ? 'bg-[#111111]' : 'bg-[#0d0d0d]'} hover:bg-elevated/50 transition-micro group`}
              >
                <td className="px-6 py-4 truncate max-w-[150px]" title={job.company}>{job.company}</td>
                <td className="px-6 py-4 font-medium truncate max-w-[200px]" title={job.role}>{job.role}</td>
                <td className="px-6 py-4 text-text-secondary truncate max-w-[150px]">{job.location || '-'}</td>
                <td className="px-6 py-4 text-text-secondary truncate max-w-[150px]">{job.salary || '-'}</td>
                <td className="px-6 py-4">
                  <div className="w-32">
                    <StatusDropdown jobId={job._id} currentStatus={job.status} />
                  </div>
                </td>
                <td className="px-6 py-4 text-text-secondary">{formatRelativeTime(job.appliedAt)}</td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2 relative">
                    {job.jobUrl && (
                      <a 
                        href={job.jobUrl.startsWith('http') ? job.jobUrl : `https://${job.jobUrl}`}
                        target="_blank" 
                        rel="noreferrer"
                        className="p-1.5 text-text-muted hover:text-accent transition-micro rounded"
                        title="View post"
                      >
                        <ExternalLink size={16} />
                      </a>
                    )}
                    <button 
                      onClick={() => setJobToEdit(job)}
                      className="p-1.5 text-text-muted hover:text-text-primary transition-micro rounded"
                      title="Edit"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button 
                      onClick={() => setJobToDelete(job)}
                      className="p-1.5 text-text-muted hover:text-red-400 transition-micro rounded"
                      title="Delete"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ConfirmDialog
        isOpen={!!jobToDelete}
        onClose={() => setJobToDelete(null)}
        onConfirm={() => {
          if (jobToDelete) {
            deleteMutation.mutate(jobToDelete._id);
          }
        }}
        title="Delete Application"
        message={`Are you sure you want to delete your application for ${jobToDelete?.role} at ${jobToDelete?.company}? This action cannot be undone.`}
        confirmText="Delete"
        variant="danger"
      />
    </>
  );
};

export default JobTable;
