import { HiArrowDownTray } from 'react-icons/hi2';

const reports = [
  { title: 'Monthly Quotation Report', description: 'Summary of all quotations received this month.', date: 'August 2026', status: 'ready' },
  { title: 'Customer Activity Report', description: 'Customer engagement and request tracking.', date: 'August 2026', status: 'ready' },
  { title: 'Department Performance', description: 'Performance metrics for all departments.', date: 'Q2 2026', status: 'ready' },
  { title: 'Revenue Summary', description: 'Financial summary of approved quotations.', date: 'July 2026', status: 'ready' },
];

export default function Reports() {
  const downloadReport = (report) => {
    const csv = [
      ['Report', 'Description', 'Date', 'Status'],
      [report.title, report.description, report.date, report.status],
    ].map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(',')).join('\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `${report.title.toLowerCase().replace(/[^a-z0-9]+/gi, '-')}.csv`;
    anchor.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#172033]">Reports</h1>
        <p className="text-[#64748B] mt-1">View and download system reports.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {reports.map((report) => (
          <div key={report.title} className="bg-white rounded-xl border border-[#E2E8F0] p-6 hover:shadow-md transition-shadow">
            <h3 className="text-lg font-bold text-[#12004A] mb-2">{report.title}</h3>
            <p className="text-[#64748B] text-sm mb-4">{report.description}</p>
            <div className="flex items-center justify-between">
              <span className="text-xs text-[#64748B] bg-[#F5F7FB] px-3 py-1 rounded-full">{report.date}</span>
              <button type="button" onClick={() => downloadReport(report)} className="flex items-center gap-2 text-sm font-medium text-[#0879C9] hover:underline">
                <HiArrowDownTray size={18} /> Download
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
