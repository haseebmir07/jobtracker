import { useParams, useNavigate } from 'react-router-dom';
import { useJobs } from '../hooks/useJobs';
import Skeleton from '../components/ui/Skeleton';
import { ArrowLeft } from 'lucide-react';

const JobDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  // Simple fetch, usually we'd have a specific useJobById hook
  const { data, isLoading } = useJobs(); 
  
  const job = data?.data?.find(j => j._id === id);

  if (isLoading) return <Skeleton className="h-64 w-full" />;

  if (!job) {
    return (
      <div className="text-center p-12">
        <h2 className="text-xl">Job not found</h2>
        <button onClick={() => navigate('/jobs')} className="mt-4 text-accent hover:underline">
          Back to Applications
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <button 
        onClick={() => navigate('/jobs')}
        className="flex items-center gap-2 text-text-secondary hover:text-text-primary mb-6 transition-micro"
      >
        <ArrowLeft size={20} />
        Back
      </button>

      <div className="glass-card rounded-card p-8">
        <h1 className="text-3xl font-bold mb-2">{job.role}</h1>
        <p className="text-xl text-text-secondary mb-8">{job.company}</p>
        
        <div className="grid grid-cols-2 gap-6 text-sm">
          <div>
            <span className="block text-text-muted mb-1">Status</span>
            <span className="font-medium">{job.status}</span>
          </div>
          <div>
            <span className="block text-text-muted mb-1">Applied On</span>
            <span className="font-medium">{new Date(job.appliedAt).toLocaleDateString()}</span>
          </div>
          {job.location && (
            <div>
              <span className="block text-text-muted mb-1">Location</span>
              <span className="font-medium">{job.location}</span>
            </div>
          )}
          {job.salary && (
            <div>
              <span className="block text-text-muted mb-1">Salary</span>
              <span className="font-medium">{job.salary}</span>
            </div>
          )}
        </div>
        
        {job.notes && (
          <div className="mt-8 pt-8 border-t border-elevated">
            <h3 className="text-lg font-semibold mb-4">Notes</h3>
            <p className="whitespace-pre-wrap text-text-secondary">{job.notes}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default JobDetailPage;
