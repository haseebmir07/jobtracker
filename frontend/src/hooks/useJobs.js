import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../services/api';

export const useJobs = (filters = {}) => {
  return useQuery({
    queryKey: ['jobs', filters],
    queryFn: async () => {
      const { data } = await api.get('/jobs', { params: filters });
      return data;
    },
  });
};

export const useJobStats = () => {
  return useQuery({
    queryKey: ['jobs', 'stats'],
    queryFn: async () => {
      const { data } = await api.get('/jobs/stats');
      return data;
    },
  });
};

export const useCreateJob = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (jobData) => {
      const { data } = await api.post('/jobs', jobData);
      return data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['jobs'] });
    },
  });
};

export const useUpdateJob = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, data }) => {
      const response = await api.patch(`/jobs/${id}`, data);
      return response.data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['jobs'] });
    },
  });
};

export const useUpdateJobStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, status }) => {
      const { data } = await api.patch(`/jobs/${id}/status`, { status });
      return data.data;
    },
    onMutate: async ({ id, status }) => {
      // Cancel any outgoing refetches so they don't overwrite optimistic update
      await queryClient.cancelQueries({ queryKey: ['jobs'] });

      // Snapshot previous value for rollback
      const previousJobs = queryClient.getQueryData(['jobs']);

      // Optimistically update the cache where possible
      queryClient.setQueriesData({ queryKey: ['jobs'] }, (old) => {
        if (!old || !old.data) return old;
        return {
          ...old,
          data: old.data.map(job => job._id === id ? { ...job, status } : job)
        };
      });

      return { previousJobs };
    },
    onError: (err, newStatus, context) => {
      // Rollback on error
      if (context?.previousJobs) {
        queryClient.setQueriesData({ queryKey: ['jobs'] }, context.previousJobs);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['jobs'] });
      queryClient.invalidateQueries({ queryKey: ['jobs', 'stats'] });
    },
  });
};

export const useDeleteJob = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      await api.delete(`/jobs/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['jobs'] });
      queryClient.invalidateQueries({ queryKey: ['jobs', 'stats'] });
    },
  });
};
