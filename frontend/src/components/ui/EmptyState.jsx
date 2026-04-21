import { Briefcase } from 'lucide-react';
import { useUIStore } from '../../store/uiStore';

const EmptyState = ({ title = 'No applications yet', message = 'Add your first one to get started.', showAddButton = true }) => {
  const { setAddJobModalOpen } = useUIStore();

  return (
    <div className="flex flex-col items-center justify-center p-12 text-center h-full min-h-[400px]">
      <div className="w-16 h-16 bg-elevated rounded-full flex items-center justify-center mb-4 text-text-muted">
        <Briefcase size={32} />
      </div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-text-secondary mb-6 max-w-sm">{message}</p>
      
      {showAddButton && (
        <button
          onClick={() => setAddJobModalOpen(true)}
          className="bg-accent text-page px-6 py-2.5 rounded-input font-medium hover:opacity-90 transition-micro"
        >
          Add Application
        </button>
      )}
    </div>
  );
};

export default EmptyState;
