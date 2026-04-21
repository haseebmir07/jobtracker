import { X } from 'lucide-react';

const ConfirmDialog = ({ isOpen, onClose, onConfirm, title, message, confirmText = 'Confirm', variant = 'danger' }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div 
        className="bg-card w-full max-w-md rounded-card border border-elevated shadow-2xl overflow-hidden"
        role="dialog"
        aria-modal="true"
      >
        <div className="p-5 border-b border-elevated flex justify-between items-center">
          <h3 className="text-lg font-semibold">{title}</h3>
          <button onClick={onClose} className="text-text-secondary hover:text-text-primary transition-micro">
            <X size={20} />
          </button>
        </div>
        
        <div className="p-5">
          <p className="text-text-secondary">{message}</p>
        </div>
        
        <div className="p-5 bg-elevated/30 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-input text-text-secondary hover:text-text-primary hover:bg-elevated transition-micro font-medium"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className={`px-4 py-2 rounded-input font-medium text-page transition-micro ${
              variant === 'danger' ? 'bg-red-500 hover:bg-red-400' : 'bg-accent hover:opacity-90'
            }`}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDialog;
