import { HiArrowDownTray, HiArrowTopRightOnSquare, HiDocumentText } from 'react-icons/hi2';
import recentDocumentUrl from './recentDocumentUrl';

export default function RecentDocumentCard({ document }) {
  const fileUrl = recentDocumentUrl(document.file_path);
  const coverUrl = recentDocumentUrl(document.cover_path);
  const downloadName = `${document.title.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').toLowerCase() || 'document'}.pdf`;

  return (
    <article className="group flex h-full snap-start flex-col overflow-hidden rounded-xl border border-[#E1E9F3] bg-white shadow-[0_8px_24px_rgba(16,43,78,.08)] transition hover:-translate-y-1 hover:shadow-xl">
      <a href={fileUrl} target="_blank" rel="noreferrer" aria-label={`Read ${document.title}`} className="block p-4 pb-0">
        <div className="relative grid aspect-[3/4] place-items-center overflow-hidden rounded-lg bg-[linear-gradient(145deg,#E7F2FC,#F7FAFD)]">
          {coverUrl ? (
            <img src={coverUrl} alt={`${document.title} cover`} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.025]" />
          ) : (
            <div className="flex h-full w-full flex-col justify-between bg-[linear-gradient(145deg,#0C3760,#0879C9)] p-5 text-white">
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-[9px] font-black uppercase tracking-[.15em] text-blue-50">
                <HiDocumentText size={14} /> PDF Guide
              </span>
              <span>
                <span className="mb-2 block h-1 w-12 rounded bg-[#68C7E9]" />
                <span className="line-clamp-5 block text-lg font-black leading-snug">{document.title}</span>
                <span className="mt-3 block text-[10px] font-bold uppercase tracking-wider text-blue-100">ILPHOTEX LTD</span>
              </span>
            </div>
          )}
          <span className="absolute bottom-3 right-3 rounded-md bg-black/75 px-2 py-1 text-[9px] font-black tracking-wide text-white">PDF</span>
        </div>
      </a>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="line-clamp-2 min-h-11 text-sm font-extrabold leading-snug text-[#243753]">{document.title}</h3>
        <p className="mt-1 text-xs font-medium text-[#526782]">Published Year: {document.published_year}</p>
        <p className="mt-2 line-clamp-3 flex-1 text-xs leading-5 text-[#64748B]">{document.description}</p>
        <div className="mt-4 flex gap-2 border-t border-[#E8EEF5] pt-3">
          <a
            href={fileUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#1554A6] px-3 text-xs font-extrabold text-white transition hover:bg-[#0D4389] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1554A6]"
          >
            Read <HiArrowTopRightOnSquare size={15} />
          </a>
          <a
            href={fileUrl}
            download={downloadName}
            aria-label={`Download ${document.title}`}
            className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg border border-[#D6E1EF] px-3 text-xs font-extrabold text-[#1554A6] transition hover:bg-[#F4F7FB] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1554A6]"
          >
            <HiArrowDownTray size={16} /> Download
          </a>
        </div>
      </div>
    </article>
  );
}
