import { Menu, Plus } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useUIStore } from '../../store/uiStore';
import { useLocation } from 'react-router-dom';

const Topbar = ({ onMenuClick }) => {
  const { user } = useAuth();
  const location = useLocation();
  const { setAddJobModalOpen, setJobToEdit } = useUIStore();

  const isJobsPage = location.pathname.startsWith('/jobs');

  const handleAddJob = () => {
    setJobToEdit(null);
    setAddJobModalOpen(true);
  };

  return (
    <header className="h-16 bg-card/80 backdrop-blur-md border-b border-elevated flex items-center justify-between px-4 lg:px-8 sticky top-0 z-30">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="p-2 -ml-2 text-text-secondary hover:text-text-primary lg:hidden transition-micro"
          aria-label="Open menu"
        >
          <Menu size={24} />
        </button>
        <h1 className="text-xl font-semibold capitalize hidden sm:block">
          {location.pathname.split('/')[1] || 'Dashboard'}
        </h1>
      </div>

      <div className="flex items-center gap-4">
        {isJobsPage && (
          <button
            onClick={handleAddJob}
            className="flex items-center gap-2 bg-accent text-page px-4 py-2 rounded-input font-medium hover:opacity-90 transition-micro"
          >
            <Plus size={18} />
            <span className="hidden sm:inline">Add Application</span>
          </button>
        )}
        
        <div className="hidden sm:flex items-center gap-3 pl-4 border-l border-elevated">
          <div className="text-right">
            <p className="text-sm font-medium text-text-primary leading-none">{user?.email.split('@')[0]}</p>
            <p className="text-xs text-text-muted mt-1">{user?.email}</p>
          </div>
          <div className="w-9 h-9 rounded-full bg-elevated border border-text-muted/30 flex items-center justify-center font-bold text-accent text-sm">
            {user?.email[0].toUpperCase()}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
