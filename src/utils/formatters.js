// Salary Formatter Pipeline: 50000 -> ₹50,000
export const formatSalary = (amount) => {
  if (!amount || isNaN(amount)) return '₹0';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);
};

// Distance Formatter Pipeline: 800 -> 800 m, 2200 -> 2.2 km
export const formatDistance = (meters) => {
  if (meters === undefined || isNaN(meters)) return '0 m';
  if (meters < 1000) {
    return `${meters} m`;
  } else {
    return `${(meters / 1000).toFixed(1)} km`;
  }
};

// Date Formatter Pipeline: 2026-05-29T10:30:00 -> 29 May 2026, 10:30 AM
export const formatDate = (dateInput) => {
  if (!dateInput) return '';
  const date = new Date(dateInput);
  return date.toLocaleString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  }).replace(',', '');
};