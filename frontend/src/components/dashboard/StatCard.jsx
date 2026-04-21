const StatCard = ({ title, count, icon: Icon, color = '#00ff88' }) => {
  return (
    <div className="glass-card rounded-card p-6 border-b-2" style={{ borderBottomColor: color }}>
      <div className="flex justify-between items-start">
        <div>
          <p className="text-text-secondary text-sm font-medium mb-1">{title}</p>
          <h3 className="text-4xl font-bold text-text-primary" style={{ color }}>{count || 0}</h3>
        </div>
        {Icon && (
          <div className="p-3 rounded-full bg-elevated text-text-secondary">
            <Icon size={24} />
          </div>
        )}
      </div>
    </div>
  );
};

export default StatCard;
