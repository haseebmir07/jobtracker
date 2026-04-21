export const STATUS_COLORS = {
  wishlist: '#6366f1',
  applied: '#3b82f6',
  screening: '#06b6d4',
  interview_hr: '#f59e0b',
  interview_tech: '#f97316',
  offer: '#00ff88',
  rejected: '#ef4444',
  withdrawn: '#6b7280',
};

export const STATUS_LABELS = {
  wishlist: 'Wishlist',
  applied: 'Applied',
  screening: 'Screening',
  interview_hr: 'HR Interview',
  interview_tech: 'Tech Interview',
  offer: 'Offer',
  rejected: 'Rejected',
  withdrawn: 'Withdrawn',
};

export const STATUS_OPTIONS = Object.keys(STATUS_LABELS).map((key) => ({
  value: key,
  label: STATUS_LABELS[key],
  color: STATUS_COLORS[key],
}));
