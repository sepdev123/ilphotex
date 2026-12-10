import { Link } from 'react-router-dom';
import { HiArrowLeft, HiBookOpen } from 'react-icons/hi2';
import RecentDocumentCard from '../../components/documents/RecentDocumentCard';
import useRecentDocuments from '../../components/documents/useRecentDocuments';

export default function RecentDocumentsPage() {
  const { documents, loading, error } = useRecentDocuments();

  return (
    <main className="min-h-[60vh] bg-[#F3F7FC] px-4 py-10 sm:px-8 sm:py-14">
      <div className="mx-auto max-w-7xl">
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-bold text-[#1554A6] hover:underline">
          <HiArrowLeft size={17} /> Home
        </Link>
        <header className="mt-7 max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-[10px] font-black uppercase tracking-[.16em] text-[#1554A6] ring-1 ring-[#DAE6F3]">
            <HiBookOpen size={15} /> Learning Library
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#142847] sm:text-5xl">Recent Documents</h1>
          <p className="mt-3 text-sm leading-7 text-[#5A6E8C] sm:text-base">
            Browse published course guides and documents. Open a PDF to read it in your browser or download a copy.
          </p>
        </header>

        {loading ? (
          <p role="status" className="mt-8 rounded-xl border border-[#E1E9F3] bg-white p-10 text-center text-sm font-semibold text-[#64748B]">
            Loading recent documents…
          </p>
        ) : error ? (
          <p role="alert" className="mt-8 rounded-xl border border-red-200 bg-red-50 p-5 text-sm font-semibold text-red-800">
            {error}
          </p>
        ) : documents.length ? (
          <div className="mt-8 grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {documents.map((document) => <RecentDocumentCard key={document.id} document={document} />)}
          </div>
        ) : (
          <div className="mt-8 rounded-xl border border-dashed border-[#C9D7E8] bg-white p-10 text-center">
            <h2 className="font-bold text-[#243753]">No documents published yet</h2>
            <p className="mt-1 text-sm text-[#64748B]">New course guides and documents will appear here when they are published.</p>
          </div>
        )}
      </div>
    </main>
  );
}
