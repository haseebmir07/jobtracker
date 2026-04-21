import { useJobs, useJobStats } from '../hooks/useJobs';
import StatCard from '../components/dashboard/StatCard';
import PipelineBar from '../components/dashboard/PipelineBar';
import RecentActivity from '../components/dashboard/RecentActivity';
import Skeleton from '../components/ui/Skeleton';
import { Briefcase, CheckCircle2, XCircle, Clock } from 'lucide-react';

const DashboardPage = () => {
  const { data: statsData, isLoading: isLoadingStats } = useJobStats();
  // Fetch up to 10 jobs to get recent activity (sorted by updatedAt on server optionally, but we fetch default sorting here)
  const { data: jobsData, isLoading: isLoadingJobs } = useJobs({ limit: 50 });

  if (isLoadingStats || isLoadingJobs) {
    return (
      <div className="space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map(i => <Skeleton key={i} className="h-28 w-full" />)}
        </div>
        <Skeleton className="h-16 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  const stats = statsData?.data || { counts: {}, total: 0 };
  const jobs = jobsData?.data || [];
  
  const activeCount = (stats.counts.applied || 0) + (stats.counts.screening || 0) + (stats.counts.interview_hr || 0) + (stats.counts.interview_tech || 0);

  return (
    <div className="space-y-8">
      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Applications" 
          count={stats.total} 
          icon={Briefcase} 
          color="#ffffff" 
        />
        <StatCard 
          title="Active Processes" 
          count={activeCount} 
          icon={Clock} 
          color="#3b82f6" 
        />
        <StatCard 
          title="Offers Received" 
          count={stats.counts.offer || 0} 
          icon={CheckCircle2} 
          color="#00ff88" 
        />
        <StatCard 
          title="Rejected" 
          count={stats.counts.rejected || 0} 
          icon={XCircle} 
          color="#ef4444" 
        />
      </div>

      {/* Pipeline Bar */}
      <div className="glass-card rounded-card p-6">
        <h2 className="text-lg font-semibold mb-6">Application Pipeline</h2>
        <PipelineBar counts={stats.counts} total={stats.total} />
      </div>

      {/* Recent Activity */}
      <div>
        <h2 className="text-lg font-semibold mb-4 mx-1">Recent Activity</h2>
        <RecentActivity jobs={jobs} />
      </div>
    </div>
  );
};

export default DashboardPage;
