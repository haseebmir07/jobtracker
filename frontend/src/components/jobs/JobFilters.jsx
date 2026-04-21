import { Search, LayoutGrid, List } from 'lucide-react';
import { STATUS_OPTIONS } from '../../utils/statusConfig';
import { useUIStore } from '../../store/uiStore';

const JobFilters = ({ filters, setFilters }) => {
  const { viewMode, setViewMode } = useUIStore();

  const handleSearchChange = (e) => {
    setFilters({ ...filters, search: e.target.value, page: 1 });
  };

  const handleStatusChange = (e) => {
    setFilters({ ...filters, status: e.target.value, page: 1 });
  };

  const handleSortChange = (e) => {
    const [sort, order] = e.target.value.split(':');
    setFilters({ ...filters, sort, order, page: 1 });
  };

  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 w-full bg-card p-4 rounded-card border border-elevated">
      <div className="relative w-full md:w-96">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search size={18} className="text-text-muted" />
        </div>
        <input
          type="text"
          placeholder="Search company or role..."
          value={filters.search}
          onChange={handleSearchChange}
          className="w-full bg-elevated border border-text-muted/20 text-text-primary rounded-input py-2 pl-10 pr-4 focus:outline-none focus:border-accent transition-micro placeholder-text-muted"
        />
      </div>

      <div className="flex items-center gap-3 w-full md:w-auto">
        <select
          value={filters.status}
          onChange={handleStatusChange}
          className="bg-elevated border border-text-muted/20 text-sm rounded-input py-2 px-3 focus:outline-none focus:border-accent transition-micro"
        >
          <option value="all">All Statuses</option>
          {STATUS_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>

        <select
          value={`${filters.sort}:${filters.order}`}
          onChange={handleSortChange}
          className="bg-elevated border border-text-muted/20 text-sm rounded-input py-2 px-3 focus:outline-none focus:border-accent transition-micro"
        >
          <option value="appliedAt:desc">Newest First</option>
          <option value="appliedAt:asc">Oldest First</option>
          <option value="company:asc">Company A-Z</option>
          <option value="role:asc">Role A-Z</option>
        </select>
        
        <div className="hidden md:flex items-center ml-2 border border-text-muted/20 rounded-input overflow-hidden">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-2 transition-micro ${viewMode === 'grid' ? 'bg-accent text-page' : 'bg-elevated text-text-secondary hover:text-text-primary'}`}
            title="Grid View"
          >
            <LayoutGrid size={18} />
          </button>
          <button
            onClick={() => setViewMode('table')}
            className={`p-2 transition-micro ${viewMode === 'table' ? 'bg-accent text-page' : 'bg-elevated text-text-secondary hover:text-text-primary'}`}
            title="Table View"
          >
            <List size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default JobFilters;
