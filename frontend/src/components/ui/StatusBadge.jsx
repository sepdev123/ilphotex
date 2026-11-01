const statusStyles = {
  approved: 'bg-green-50 text-[#16A34A] border-green-200',
  completed: 'bg-green-50 text-[#16A34A] border-green-200',
  paid: 'bg-green-50 text-[#16A34A] border-green-200',
  pending: 'bg-amber-50 text-[#F59E0B] border-amber-200',
  warning: 'bg-amber-50 text-[#F59E0B] border-amber-200',
  rejected: 'bg-red-50 text-[#DC2626] border-red-200',
  error: 'bg-red-50 text-[#DC2626] border-red-200',
  failed: 'bg-red-50 text-[#DC2626] border-red-200',
  new: 'bg-sky-50 text-[#0879C9] border-sky-200',
  under_review: 'bg-amber-50 text-[#F59E0B] border-amber-200',
  need_more_info: 'bg-amber-50 text-[#F59E0B] border-amber-200',
  quotation_preparing: 'bg-amber-50 text-[#F59E0B] border-amber-200',
  quotation_sent: 'bg-blue-50 text-[#173A9B] border-blue-200',
  in_progress: 'bg-blue-50 text-[#173A9B] border-blue-200',
  ready: 'bg-blue-50 text-[#173A9B] border-blue-200',
  dispatched: 'bg-blue-50 text-[#173A9B] border-blue-200',
  delivered: 'bg-green-50 text-[#16A34A] border-green-200',
  cancelled: 'bg-red-50 text-[#DC2626] border-red-200',
  info: 'bg-sky-50 text-[#0879C9] border-sky-200',
  draft: 'bg-slate-100 text-[#64748B] border-slate-200',
  archived: 'bg-slate-100 text-[#64748B] border-slate-200',
  disabled: 'bg-slate-100 text-[#64748B] border-slate-200',
};

const statusIcons = {
  approved: '✓',
  completed: '✓',
  paid: '✓',
  pending: '!',
  warning: '!',
  rejected: '✕',
  error: '✕',
  failed: '✕',
  new: '●',
  info: '●',
  draft: '○',
  archived: '○',
  disabled: '○',
};

export default function StatusBadge({ status, label }) {
  const style = statusStyles[status?.toLowerCase()] || statusStyles.draft;
  const icon = statusIcons[status?.toLowerCase()] || '○';

  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${style}`}>
      <span>{icon}</span>
      {label || status}
    </span>
  );
}
