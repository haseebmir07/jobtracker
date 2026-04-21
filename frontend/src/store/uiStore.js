import { create } from 'zustand';

export const useUIStore = create((set) => ({
  viewMode: localStorage.getItem('viewMode') || 'grid',
  setViewMode: (mode) => {
    localStorage.setItem('viewMode', mode);
    set({ viewMode: mode });
  },
  isAddJobModalOpen: false,
  setAddJobModalOpen: (isOpen) => set({ isAddJobModalOpen: isOpen }),
  jobToEdit: null,
  setJobToEdit: (job) => set({ jobToEdit: job, isAddJobModalOpen: !!job }),
}));
