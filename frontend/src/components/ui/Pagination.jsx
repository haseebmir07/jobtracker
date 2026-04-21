import { ChevronLeft, ChevronRight } from 'lucide-react';

const Pagination = ({ current, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;

  return (
    <div className="flex items-center justify-between px-4 py-3 sm:px-6">
      <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-text-secondary">
            Page <span className="font-medium text-text-primary">{current}</span> of{' '}
            <span className="font-medium text-text-primary">{totalPages}</span>
          </p>
        </div>
        <div>
          <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
            <button
              onClick={() => onPageChange(current - 1)}
              disabled={current === 1}
              className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-elevated bg-card text-sm font-medium text-text-secondary hover:bg-elevated disabled:opacity-50 disabled:cursor-not-allowed transition-micro"
            >
              <span className="sr-only">Previous</span>
              <ChevronLeft size={20} />
            </button>
            
            {/* Simple pagination for brevity - just showing nearest pages */}
            {[...Array(totalPages)].map((_, i) => {
              const page = i + 1;
              if (page === 1 || page === totalPages || (page >= current - 1 && page <= current + 1)) {
                return (
                  <button
                    key={page}
                    onClick={() => onPageChange(page)}
                    className={`relative inline-flex items-center px-4 py-2 border border-elevated text-sm font-medium transition-micro ${
                      current === page
                        ? 'z-10 bg-accent text-page border-accent'
                        : 'bg-card text-text-secondary hover:bg-elevated'
                    }`}
                  >
                    {page}
                  </button>
                );
              } else if (page === current - 2 || page === current + 2) {
                return <span key={page} className="relative inline-flex items-center px-4 py-2 border border-elevated bg-card text-sm font-medium text-text-secondary">...</span>;
              }
              return null;
            })}

            <button
              onClick={() => onPageChange(current + 1)}
              disabled={current === totalPages}
              className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-elevated bg-card text-sm font-medium text-text-secondary hover:bg-elevated disabled:opacity-50 disabled:cursor-not-allowed transition-micro"
            >
              <span className="sr-only">Next</span>
              <ChevronRight size={20} />
            </button>
          </nav>
        </div>
      </div>
      
      {/* Mobile pagination */}
      <div className="flex items-center justify-between w-full sm:hidden">
        <button
          onClick={() => onPageChange(current - 1)}
          disabled={current === 1}
          className="relative inline-flex items-center px-4 py-2 border border-elevated text-sm font-medium rounded-md text-text-primary bg-card hover:bg-elevated disabled:opacity-50"
        >
          Previous
        </button>
        <span className="text-sm text-text-secondary">
          Page {current} of {totalPages}
        </span>
        <button
          onClick={() => onPageChange(current + 1)}
          disabled={current === totalPages}
          className="relative inline-flex items-center px-4 py-2 border border-elevated text-sm font-medium rounded-md text-text-primary bg-card hover:bg-elevated disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Pagination;
