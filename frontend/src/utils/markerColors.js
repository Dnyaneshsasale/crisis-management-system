export const getMarkerColor = (urgency) => {
  switch (urgency) {
    case 'critical': return '#dc2626'; // red
    case 'high':     return '#ea580c'; // orange
    case 'medium':   return '#ca8a04'; // yellow
    case 'low':      return '#16a34a'; // green
    default:         return '#64748b'; // slate
  }
};

export const getUrgencyBadgeClass = (urgency) => {
  switch (urgency) {
    case 'critical': return 'bg-red-100 text-red-800 border-red-200';
    case 'high':     return 'bg-orange-100 text-orange-800 border-orange-200';
    case 'medium':   return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    case 'low':      return 'bg-green-100 text-green-800 border-green-200';
    default:         return 'bg-gray-100 text-gray-800 border-gray-200';
  }
};