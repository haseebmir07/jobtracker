import { STATUS_COLORS, STATUS_LABELS } from '../../utils/statusConfig';

const PipelineBar = ({ counts = {}, total = 0 }) => {
  if (total === 0) {
    return (
      <div className="w-full h-8 bg-elevated rounded-pill overflow-hidden flex items-center justify-center">
        <span className="text-xs text-text-muted">No data</span>
      </div>
    );
  }

  // Define the order of statuses for the pipeline
  const pipelineOrder = [
    'wishlist',
    'applied',
    'screening',
    'interview_hr',
    'interview_tech',
    'offer',
    'rejected',
    'withdrawn'
  ];

  return (
    <div className="space-y-4">
      <div className="w-full h-8 bg-elevated rounded-pill overflow-hidden flex">
        {pipelineOrder.map((status) => {
          const count = counts[status] || 0;
          if (count === 0) return null;
          
          const percentage = (count / total) * 100;
          return (
            <div
              key={status}
              className="h-full flex items-center justify-center transition-micro hover:opacity-80"
              style={{
                width: `${percentage}%`,
                backgroundColor: STATUS_COLORS[status],
              }}
              title={`${STATUS_LABELS[status]}: ${count} (${Math.round(percentage)}%)`}
            >
              {percentage > 5 && (
                <span className="text-[10px] font-bold text-page mix-blend-difference">{count}</span>
              )}
            </div>
          );
        })}
      </div>
      
      <div className="flex flex-wrap gap-4 text-xs font-mono">
        {pipelineOrder.filter(s => counts[s] > 0).map(status => (
          <div key={status} className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: STATUS_COLORS[status] }}></span>
            <span className="text-text-secondary">{STATUS_LABELS[status]}: <span className="text-text-primary">{counts[status]}</span></span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PipelineBar;
