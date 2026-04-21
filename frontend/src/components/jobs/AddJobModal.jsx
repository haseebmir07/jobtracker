import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { X } from 'lucide-react';
import { useUIStore } from '../../store/uiStore';
import { useCreateJob, useUpdateJob } from '../../hooks/useJobs';
import { STATUS_OPTIONS } from '../../utils/statusConfig';

const jobSchema = z.object({
  role: z.string().min(1, 'Role is required'),
  company: z.string().min(1, 'Company is required'),
  location: z.string().optional(),
  salary: z.string().optional(),
  status: z.string(),
  appliedAt: z.string().optional(),
  jobUrl: z.string().url('Must be a valid URL').optional().or(z.literal('')),
  notes: z.string().max(2000, 'Notes cannot exceed 2000 characters').optional(),
  followUpDate: z.string().optional().or(z.literal('')),
});

const AddJobModal = () => {
  const { isAddJobModalOpen, setAddJobModalOpen, jobToEdit, setJobToEdit } = useUIStore();
  const createMutation = useCreateJob();
  const updateMutation = useUpdateJob();

  const isEdit = !!jobToEdit;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
    setValue
  } = useForm({
    resolver: zodResolver(jobSchema),
    defaultValues: {
      status: 'wishlist',
      appliedAt: new Date().toISOString().split('T')[0],
      role: '',
      company: '',
      location: '',
      salary: '',
      jobUrl: '',
      notes: '',
      followUpDate: ''
    }
  });

  useEffect(() => {
    if (jobToEdit) {
      Object.keys(jobToEdit).forEach(key => {
        if (key === 'appliedAt' || key === 'followUpDate') {
          if (jobToEdit[key]) {
            setValue(key, new Date(jobToEdit[key]).toISOString().split('T')[0]);
          }
        } else {
          setValue(key, jobToEdit[key]);
        }
      });
    } else {
      reset();
    }
  }, [jobToEdit, setValue, reset]);

  const onClose = () => {
    setAddJobModalOpen(false);
    setTimeout(() => {
      setJobToEdit(null);
      reset();
    }, 200);
  };

  if (!isAddJobModalOpen) return null;

  const onSubmit = async (data) => {
    try {
      if (isEdit) {
        await updateMutation.mutateAsync({ id: jobToEdit._id, data });
      } else {
        await createMutation.mutateAsync(data);
      }
      onClose();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-4 sm:p-0">
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      ></div>
      
      <div 
        className="bg-card w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-t-2xl sm:rounded-card border border-elevated shadow-2xl relative z-10 transform transition-transform"
        role="dialog"
      >
        <div className="sticky top-0 bg-card/90 backdrop-blur-sm p-5 border-b border-elevated flex justify-between items-center z-20">
          <h2 className="text-xl font-semibold">{isEdit ? 'Edit Application' : 'Add New Application'}</h2>
          <button onClick={onClose} className="p-1 text-text-secondary hover:text-text-primary transition-micro rounded-full hover:bg-elevated">
            <X size={20} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit(onSubmit)} className="p-5 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1">Role *</label>
              <input
                type="text"
                {...register('role')}
                className="w-full bg-elevated border border-text-muted/30 text-text-primary rounded-input py-2 px-3 focus:outline-none focus:border-accent transition-micro"
                placeholder="e.g. Frontend Developer"
              />
              {errors.role && <p className="text-red-400 text-xs mt-1">{errors.role.message}</p>}
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1">Company *</label>
              <input
                type="text"
                {...register('company')}
                className="w-full bg-elevated border border-text-muted/30 text-text-primary rounded-input py-2 px-3 focus:outline-none focus:border-accent transition-micro"
                placeholder="e.g. Google"
              />
              {errors.company && <p className="text-red-400 text-xs mt-1">{errors.company.message}</p>}
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1">Location</label>
              <input
                type="text"
                {...register('location')}
                className="w-full bg-elevated border border-text-muted/30 text-text-primary rounded-input py-2 px-3 focus:outline-none focus:border-accent transition-micro"
                placeholder="e.g. Remote, NY"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1">Salary</label>
              <input
                type="text"
                {...register('salary')}
                className="w-full bg-elevated border border-text-muted/30 text-text-primary rounded-input py-2 px-3 focus:outline-none focus:border-accent transition-micro"
                placeholder="e.g. $120k - $140k"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1">Status</label>
              <select
                {...register('status')}
                className="w-full bg-elevated border border-text-muted/30 text-text-primary rounded-input py-2 px-3 focus:outline-none focus:border-accent transition-micro"
              >
                {STATUS_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1">Date Applied</label>
              <input
                type="date"
                {...register('appliedAt')}
                className="w-full bg-elevated border border-text-muted/30 text-text-primary rounded-input py-2 px-3 focus:outline-none focus:border-accent transition-micro"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">Job URL</label>
            <input
              type="text"
              {...register('jobUrl')}
              className="w-full bg-elevated border border-text-muted/30 text-text-primary rounded-input py-2 px-3 focus:outline-none focus:border-accent transition-micro"
              placeholder="https://..."
            />
            {errors.jobUrl && <p className="text-red-400 text-xs mt-1">{errors.jobUrl.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">Notes</label>
            <textarea
              {...register('notes')}
              rows={4}
              className="w-full bg-elevated border border-text-muted/30 text-text-primary rounded-input py-2 px-3 focus:outline-none focus:border-accent transition-micro resize-none"
              placeholder="Any details about the role, interviewers, etc."
            ></textarea>
            {errors.notes && <p className="text-red-400 text-xs mt-1">{errors.notes.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">Follow-up Date</label>
            <input
              type="date"
              {...register('followUpDate')}
              className="w-full bg-elevated border border-text-muted/30 text-text-primary rounded-input py-2 px-3 focus:outline-none focus:border-accent transition-micro max-w-[50%]"
            />
          </div>

          <div className="pt-4 border-t border-elevated flex justify-end gap-3 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 rounded-input text-text-secondary hover:text-text-primary hover:bg-elevated transition-micro font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting || createMutation.isPending || updateMutation.isPending}
              className="px-5 py-2 rounded-input bg-accent text-page font-medium hover:opacity-90 transition-micro disabled:opacity-70 flex items-center gap-2"
            >
              {(isSubmitting || createMutation.isPending || updateMutation.isPending) && (
                <div className="w-4 h-4 border-2 border-page border-t-transparent rounded-full animate-spin"></div>
              )}
              {isEdit ? 'Save Changes' : 'Add Application'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddJobModal;
