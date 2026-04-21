import { NavLink, useLocation } from 'react-router-dom';
import { LayoutDashboard, Briefcase, LogOut, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const Sidebar = ({ isOpen, onClose }) => {
  const { logout } = useAuth();
  
  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Applications', path: '/jobs', icon: Briefcase },
  ];

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        ></div>
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-card border-r border-elevated transform transition-transform duration-300 ease-in-out flex flex-col
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
      >
        <div className="flex items-center justify-between h-16 px-6 border-b border-elevated">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-accent rounded flex items-center justify-center font-bold text-page">A</div>
            <span className="text-xl font-bold tracking-tight text-text-primary">EaseMyJob</span>
          </div>
          <button onClick={onClose} className="lg:hidden text-text-secondary hover:text-text-primary transition-micro">
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 py-6 px-3 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={() => {
                if (window.innerWidth < 1024) onClose();
              }}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-input font-medium transition-micro
                ${isActive 
                  ? 'text-accent nav-active-glow' 
                  : 'text-text-secondary hover:text-text-primary hover:bg-elevated'
                }`
              }
            >
              <item.icon size={20} />
              {item.name}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-elevated">
          <button
            onClick={logout}
            className="flex items-center gap-3 w-full px-3 py-2.5 text-text-secondary hover:text-red-400 hover:bg-elevated/50 rounded-input transition-micro font-medium"
          >
            <LogOut size={20} />
            Sign Out
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
