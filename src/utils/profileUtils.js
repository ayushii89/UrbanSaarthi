export const STATUS_COLORS = {
    submitted: { bg: 'bg-amber-50', text: 'text-amber-800', border: 'border-amber-200', label: 'Submitted' },
    under_review: { bg: 'bg-blue-50', text: 'text-blue-800', border: 'border-blue-200', label: 'Under Review' },
    resolved: { bg: 'bg-green-50', text: 'text-green-800', border: 'border-green-200', label: 'Resolved' },
    pending: { bg: 'bg-amber-50', text: 'text-amber-800', border: 'border-amber-200', label: 'Pending' },
    completed: { bg: 'bg-green-50', text: 'text-green-800', border: 'border-green-200', label: 'Completed' },
};

export function formatTimestamp(ts) {
    if (!ts) return '-';
    const d = new Date(ts);
    return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) + ' · ' + d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
}
