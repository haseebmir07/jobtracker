import { useState } from 'react';
import { useJobs } from '../hooks/useJobs';
import { useDebounce } from '../hooks/useDebounce';
import { useUIStore } from '../store/uiStore';
import JobFilters from '../components/jobs/JobFilters';
import JobCard from '../components/jobs/JobCard';
import JobTable from '../components/jobs/JobTable';
import Pagination from '../components/ui/Pagination';
import EmptyState from '../components/ui/EmptyState';
import Skeleton from '../components/ui/Skeleton';

const JobsPage = () => {
  const { viewMode } = useUIStore();
  const [filters, setFilters] = useState({
    search: '',
    status: 'all',
    sort: 'appliedAt',
    order: 'desc',
    page: 1,
    limit: 10,
  });

  const debouncedSearch = useDebounce(filters.search, 300);
  
  // Use debounced search for the API call
  const apiFilters = {
    ...filters,
    search: debouncedSearch,
  };

  const { data, isLoading, isError } = useJobs(apiFilters);
  
  const jobs = data?.data || [];
  const pagination = data?.pagination || { totalPages: 1 };

  return (
    <div className="space-y-6 flex flex-col h-full">
      <JobFilters filters={filters} setFilters={setFilters} />
      
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map(i => <Skeleton key={i} className="h-64 w-full" />)}
        </div>
      ) : isError ? (
        <div className="p-8 text-center text-red-400 bg-red-400/10 rounded-card border border-red-400/20">
          Failed to load applications. Please try again.
        </div>
      ) : jobs.length === 0 ? (
        <EmptyState 
          title={filters.search || filters.status !== 'all' ? "No applications found" : undefined}
          message={filters.search || filters.status !== 'all' ? "Try adjusting your filters" : undefined}
        />
      ) : (
        <>
          {viewMode === 'grid' || window.innerWidth < 768 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {jobs.map(job => (
                <JobCard key={job._id} job={job} />
              ))}
            </div>
          ) : (
            <JobTable jobs={jobs} />
          )}
          
          {pagination.totalPages > 1 && (
            <div className="mt-auto pt-6 border-t border-elevated">
              <Pagination 
                current={filters.page} 
                totalPages={pagination.totalPages} 
                onPageChange={(page) => setFilters({ ...filters, page })} 
              />
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default JobsPage;
