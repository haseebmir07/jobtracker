import { useState } from 'react';
import { useUpdateJobStatus } from '../../hooks/useJobs';
import { STATUS_OPTIONS, STATUS_LABELS, STATUS_COLORS } from '../../utils/statusConfig';
import StatusBadge from '../ui/StatusBadge';

const StatusDropdown = ({ jobId, currentStatus }) => {
  const [isOpen, setIsOpen] = useState(false);
  const statusMutation = useUpdateJobStatus();

  const handleStatusChange = (newStatus) => {
    if (newStatus !== currentStatus) {
      statusMutation.mutate({ id: jobId, status: newStatus });
    }
    setIsOpen(false);
  };

  return (
    <div className="relative z-10 w-full rounded-pill">
      <button
        onClick={() => setIsOpen(!isOpen)}
        disabled={statusMutation.isPending}
        className={`relative w-full text-left transition-micro focus:outline-none ${statusMutation.isPending ? 'opacity-70 cursor-wait' : 'hover:opacity-80'}`}
      >
        <StatusBadge status={currentStatus} className="w-full justify-center py-1 cursor-pointer" />
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-20" onClick={() => setIsOpen(false)}></div>
          <div className="absolute bottom-full mb-1 left-0 w-48 bg-elevated border border-text-muted/30 rounded-card shadow-2xl z-30 overflow-hidden py-1">
            {STATUS_OPTIONS.map((option) => (
              <button
                key={option.value}
                onClick={() => handleStatusChange(option.value)}
                className={`w-full text-left px-3 py-1.5 text-sm flex items-center gap-2 transition-micro ${
                  currentStatus === option.value ? 'bg-card text-text-primary' : 'text-text-secondary hover:bg-card hover:text-text-primary'
                }`}
              >
                <span
                  className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{ backgroundColor: option.color }}
                ></span>
                {option.label}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default StatusDropdown;
