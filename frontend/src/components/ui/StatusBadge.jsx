import { STATUS_LABELS, STATUS_COLORS } from '../../utils/statusConfig';

const StatusBadge = ({ status, className = '' }) => {
  const label = STATUS_LABELS[status] || 'Unknown';
  const color = STATUS_COLORS[status] || '#6b7280';

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-pill text-xs font-mono font-medium border ${className}`}
      style={{
        backgroundColor: `${color}15`,
        color: color,
        borderColor: `${color}30`
      }}
    >
      <span
        className="w-1.5 h-1.5 rounded-full mr-1.5 flex-shrink-0"
        style={{ backgroundColor: color }}
      ></span>
      {label}
    </span>
  );
};

export default StatusBadge;
