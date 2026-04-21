import { formatDistanceToNow, format } from 'date-fns';

export const formatRelativeTime = (date) => {
  if (!date) return '';
  return formatDistanceToNow(new Date(date), { addSuffix: true });
};

export const formatDateSimple = (date) => {
  if (!date) return '';
  return format(new Date(date), 'MMM d, yyyy');
};
