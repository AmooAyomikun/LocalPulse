import { format, formatDistanceToNow, isToday, isTomorrow, isThisWeek } from 'date-fns';

export const formatEventDate = (dateStr) => {
  const date = new Date(dateStr);
  return format(date, 'EEE d MMM yyyy');
};

export const formatEventTime = (dateStr) => {
  const date = new Date(dateStr);
  return format(date, 'HH:mm');
};

export const formatEventDateTime = (dateStr) => {
  const date = new Date(dateStr);
  return format(date, 'EEE d MMM · HH:mm');
};

export const formatRelativeDate = (dateStr) => {
  const date = new Date(dateStr);
  if (isToday(date)) return 'Today';
  if (isTomorrow(date)) return 'Tomorrow';
  if (isThisWeek(date)) return format(date, 'EEEE');
  return format(date, 'd MMM yyyy');
};

export const formatTimeAgo = (dateStr) => {
  return formatDistanceToNow(new Date(dateStr), { addSuffix: true });
};

export const formatShortDate = (dateStr) => {
  return format(new Date(dateStr), 'MMM d');
};

export const formatMonoDate = (dateStr) => {
  return format(new Date(dateStr), 'EEE dd MMM yyyy').toUpperCase();
};
