import { useState } from 'react';
import { MoreHorizontal, ExternalLink, Edit2, Trash2 } from 'lucide-react';
import StatusBadge from '../ui/StatusBadge';
import StatusDropdown from './StatusDropdown';
import ConfirmDialog from '../ui/ConfirmDialog';
import { useDeleteJob } from '../../hooks/useJobs';
import { useUIStore } from '../../store/uiStore';
import { formatRelativeTime } from '../../utils/formatDate';

const JobCard = ({ job }) => {
  const [showOptions, setShowOptions] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const deleteMutation = useDeleteJob();
  const { setJobToEdit } = useUIStore();

  const getInitials = (name) => name?.substring(0, 2).toUpperCase() || 'JB';

  return (
    <>
      <div className="glass-card rounded-card p-5 hover:border-text-muted/50 transition-micro relative group flex flex-col h-full">
        <div className="flex justify-between items-start mb-4 relative z-0">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded bg-elevated border border-text-muted/30 flex items-center justify-center font-bold text-accent">
              {getInitials(job.company)}
            </div>
            <div>
              <h3 className="font-semibold text-lg leading-tight truncate max-w-[200px]" title={job.role}>{job.role}</h3>
              <p className="text-text-secondary text-sm truncate max-w-[200px]" title={job.company}>{job.company}</p>
            </div>
          </div>
          
          <div className="relative z-20">
            <button 
              onClick={() => setShowOptions(!showOptions)}
              className="p-1 text-text-muted hover:text-text-primary transition-micro rounded-full hover:bg-elevated"
            >
              <MoreHorizontal size={20} />
            </button>
            
            {showOptions && (
              <>
                <div 
                  className="fixed inset-0 z-10" 
                  onClick={() => setShowOptions(false)}
                ></div>
                <div className="absolute right-0 mt-1 w-36 bg-elevated border border-text-muted/30 rounded-card shadow-xl z-20 overflow-hidden text-sm">
                  <button 
                    onClick={() => {
                      setJobToEdit(job);
                      setShowOptions(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-card flex items-center gap-2 text-text-primary"
                  >
                    <Edit2 size={14} /> Edit
                  </button>
                  {job.jobUrl && (
                    <a 
                      href={job.jobUrl.startsWith('http') ? job.jobUrl : `https://${job.jobUrl}`}
                      target="_blank" 
                      rel="noreferrer"
                      className="w-full text-left px-4 py-2 hover:bg-card flex items-center gap-2 text-text-primary relative z-30"
                    >
                      <ExternalLink size={14} /> View post
                    </a>
                  )}
                  <button 
                    onClick={() => {
                      setShowDeleteConfirm(true);
                      setShowOptions(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-card flex items-center gap-2 text-red-400 border-t border-text-muted/10"
                  >
                    <Trash2 size={14} /> Delete
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-y-3 gap-x-2 text-sm text-text-secondary mb-5 mt-auto">
          {job.location && (
            <div>
              <span className="block text-xs text-text-muted mb-0.5">Location</span>
              <span className="truncate block" title={job.location}>{job.location}</span>
            </div>
          )}
          {job.salary && (
            <div>
              <span className="block text-xs text-text-muted mb-0.5">Salary</span>
              <span className="truncate block" title={job.salary}>{job.salary}</span>
            </div>
          )}
          <div>
            <span className="block text-xs text-text-muted mb-0.5">Applied</span>
            <span>{formatRelativeTime(job.appliedAt)}</span>
          </div>
        </div>
        
        <div className="pt-4 border-t border-elevated mt-auto flex justify-between items-center relative z-10">
          <StatusDropdown jobId={job._id} currentStatus={job.status} />
        </div>
      </div>

      <ConfirmDialog
        isOpen={showDeleteConfirm}
        onClose={() => setShowDeleteConfirm(false)}
        onConfirm={() => deleteMutation.mutate(job._id)}
        title="Delete Application"
        message={`Are you sure you want to delete your application for ${job.role} at ${job.company}? This action cannot be undone.`}
        confirmText="Delete"
        variant="danger"
      />
    </>
  );
};

export default JobCard;
