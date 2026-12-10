import { useCallback, useEffect, useState } from 'react';
import {
  HiArrowPath,
  HiBookOpen,
  HiCheckCircle,
  HiDocumentArrowUp,
  HiEye,
  HiEyeSlash,
  HiTrash,
} from 'react-icons/hi2';
import RecentDocumentCard from '../../components/documents/RecentDocumentCard';
import api from '../../utils/api';

const currentYear = new Date().getFullYear();

export default function RecentDocuments() {
  const [documents, setDocuments] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [year, setYear] = useState(String(currentYear));
  const [documentFile, setDocumentFile] = useState(null);
  const [coverFile, setCoverFile] = useState(null);
  const [fileInputKey, setFileInputKey] = useState(0);
  const [isPublished, setIsPublished] = useState(true);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [updatingId, setUpdatingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const loadDocuments = useCallback(async () => {
    try {
      const { data } = await api.get('/admin/recent-documents');
      setDocuments(data.documents || []);
      setError('');
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to load Recent Documents.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    const loadInitialDocuments = async () => {
      try {
        const { data } = await api.get('/admin/recent-documents');
        if (active) {
          setDocuments(data.documents || []);
          setError('');
        }
      } catch (requestError) {
        if (active) setError(requestError.response?.data?.message || 'Unable to load Recent Documents.');
      } finally {
        if (active) setLoading(false);
      }
    };
    void loadInitialDocuments();
    return () => { active = false; };
  }, []);

  const addDocument = async (event) => {
    event.preventDefault();
    if (!documentFile) {
      setError('Choose a PDF document to upload.');
      return;
    }

    setUploading(true);
    setError('');
    setMessage('');
    const formData = new FormData();
    formData.append('title', title);
    formData.append('description', description);
    formData.append('published_year', year);
    formData.append('is_published', String(isPublished));
    formData.append('document', documentFile);
    if (coverFile) formData.append('cover', coverFile);

    try {
      await api.post('/admin/recent-documents', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setTitle('');
      setDescription('');
      setYear(String(currentYear));
      setDocumentFile(null);
      setCoverFile(null);
      setFileInputKey((current) => current + 1);
      setIsPublished(true);
      setMessage(isPublished ? 'Document uploaded and published.' : 'Document uploaded as a draft.');
      await loadDocuments();
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to upload this document.');
    } finally {
      setUploading(false);
    }
  };

  const togglePublication = async (document) => {
    const nextPublished = !document.is_published;
    setUpdatingId(document.id);
    setError('');
    setMessage('');
    try {
      await api.patch(`/admin/recent-documents/${document.id}`, { is_published: nextPublished });
      setDocuments((current) => current.map((item) => item.id === document.id ? { ...item, is_published: nextPublished } : item));
      setMessage(nextPublished ? `"${document.title}" is now visible on the public page.` : `"${document.title}" is now hidden from the public page.`);
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to update document visibility.');
    } finally {
      setUpdatingId(null);
    }
  };

  const removeDocument = async (document) => {
    if (!window.confirm(`Delete "${document.title}" and its uploaded files?`)) return;
    setDeletingId(document.id);
    setError('');
    setMessage('');
    try {
      await api.delete(`/admin/recent-documents/${document.id}`);
      setDocuments((current) => current.filter((item) => item.id !== document.id));
      setMessage('Document deleted.');
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to delete this document.');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <main className="p-5 text-[#172033] sm:p-8">
      <div className="mx-auto max-w-7xl">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#0879C9]">Super Admin</p>
            <h1 className="mt-2 flex items-center gap-2 text-3xl font-extrabold text-[#12004A]">
              <HiBookOpen /> Recent Documents
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-[#64748B]">
              Upload PDF guides, add a cover, and choose which documents appear on the public website.
            </p>
          </div>
          <button type="button" onClick={() => { setLoading(true); void loadDocuments(); }} disabled={loading} className="inline-flex items-center gap-2 rounded-lg border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm font-semibold text-[#173A9B] hover:bg-[#EAF5FF] disabled:opacity-50">
            <HiArrowPath /> Refresh
          </button>
        </header>

        {message && <p role="status" className="mt-5 flex items-center gap-2 rounded-xl bg-emerald-50 p-4 text-sm font-semibold text-emerald-800"><HiCheckCircle size={19} />{message}</p>}
        {error && <p role="alert" className="mt-5 rounded-xl bg-red-50 p-4 text-sm font-semibold text-red-800">{error}</p>}

        <div className="mt-7 grid items-start gap-6 lg:grid-cols-[390px_minmax(0,1fr)]">
          <form onSubmit={addDocument} className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#EAF5FF] text-[#173A9B]"><HiDocumentArrowUp size={22} /></span>
              <div>
                <h2 className="text-xl font-bold text-[#12004A]">Add a document</h2>
                <p className="text-xs text-[#64748B]">PDF required; cover image optional</p>
              </div>
            </div>
            <label className="mt-5 block text-sm font-semibold text-[#475569]">
              Document title
              <input value={title} onChange={(event) => setTitle(event.target.value)} required maxLength={180} className="mt-2 w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3 font-normal outline-none focus:border-[#173A9B] focus:ring-2 focus:ring-[#173A9B]/10" placeholder="e.g. Internship Course Guide" />
            </label>
            <label className="mt-4 block text-sm font-semibold text-[#475569]">
              Description
              <textarea value={description} onChange={(event) => setDescription(event.target.value)} required maxLength={3000} rows={4} className="mt-2 w-full resize-y rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3 font-normal outline-none focus:border-[#173A9B] focus:ring-2 focus:ring-[#173A9B]/10" placeholder="Describe what readers will find in this document..." />
            </label>
            <label className="mt-4 block text-sm font-semibold text-[#475569]">
              Published year
              <input type="number" value={year} onChange={(event) => setYear(event.target.value)} min="1900" max={currentYear + 1} required className="mt-2 w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3 font-normal outline-none focus:border-[#173A9B] focus:ring-2 focus:ring-[#173A9B]/10" />
            </label>
            <label className="mt-4 block text-sm font-semibold text-[#475569]">
              PDF document
              <input key={`pdf-${fileInputKey}`} type="file" accept="application/pdf,.pdf" required onChange={(event) => setDocumentFile(event.target.files?.[0] || null)} className="mt-2 block w-full rounded-xl border border-[#CBD5E1] bg-white p-3 text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-[#EAF5FF] file:px-3 file:py-2 file:font-semibold file:text-[#173A9B]" />
              <span className="mt-1 block text-xs font-normal text-[#64748B]">Maximum file size: 30 MB.</span>
            </label>
            {documentFile && <p className="mt-2 truncate text-xs text-[#64748B]">Selected: {documentFile.name}</p>}
            <label className="mt-4 block text-sm font-semibold text-[#475569]">
              Cover image <span className="font-normal text-[#64748B]">(optional)</span>
              <input key={`cover-${fileInputKey}`} type="file" accept="image/jpeg,image/png,image/webp" onChange={(event) => setCoverFile(event.target.files?.[0] || null)} className="mt-2 block w-full rounded-xl border border-[#CBD5E1] bg-white p-3 text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-[#EAF5FF] file:px-3 file:py-2 file:font-semibold file:text-[#173A9B]" />
              <span className="mt-1 block text-xs font-normal text-[#64748B]">JPG, PNG, or WebP; maximum 5 MB.</span>
            </label>
            {coverFile && <p className="mt-2 truncate text-xs text-[#64748B]">Selected: {coverFile.name}</p>}
            <label className="mt-4 flex cursor-pointer items-start gap-3 rounded-xl bg-[#F5F7FB] p-3 text-sm text-[#475569]">
              <input type="checkbox" checked={isPublished} onChange={(event) => setIsPublished(event.target.checked)} className="mt-0.5 h-4 w-4 accent-[#173A9B]" />
              <span><span className="block font-bold">Show on the public website</span><span className="mt-0.5 block text-xs text-[#64748B]">Uncheck to save this PDF as a draft first.</span></span>
            </label>
            <button type="submit" disabled={uploading} className="mt-5 w-full rounded-xl bg-[#173A9B] px-5 py-3 font-bold text-white transition hover:bg-[#12004A] disabled:cursor-wait disabled:opacity-60">
              {uploading ? 'Uploading…' : 'Add document'}
            </button>
          </form>

          <section className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-[#12004A]">Managed documents</h2>
                <p className="mt-1 text-sm text-[#64748B]">{documents.filter((document) => document.is_published).length} published · {documents.length} total</p>
              </div>
            </div>
            {loading ? (
              <p role="status" className="py-12 text-center text-sm text-[#64748B]">Loading documents…</p>
            ) : documents.length ? (
              <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {documents.map((document) => (
                  <div key={document.id} className="flex flex-col overflow-hidden rounded-xl border border-[#E2E8F0]">
                    <div className="p-2"><RecentDocumentCard document={document} /></div>
                    <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-[#E2E8F0] bg-[#F8FAFC] p-3">
                      <div className="flex flex-wrap gap-1.5">
                        <span className={`rounded-full px-2.5 py-1 text-[9px] font-black uppercase tracking-wide ${document.is_published ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                          {document.is_published ? 'Published' : 'Draft'}
                        </span>
                        {document.is_default && <span className="rounded-full bg-[#EAF5FF] px-2.5 py-1 text-[9px] font-black uppercase tracking-wide text-[#173A9B]">Default</span>}
                      </div>
                      <div className="flex items-center gap-1">
                        <button type="button" onClick={() => void togglePublication(document)} disabled={updatingId === document.id} aria-label={`${document.is_published ? 'Hide' : 'Publish'} ${document.title}`} title={document.is_published ? 'Hide from public page' : 'Publish on public page'} className="rounded-lg p-2 text-[#173A9B] transition hover:bg-[#EAF5FF] disabled:opacity-50">
                          {document.is_published ? <HiEyeSlash size={18} /> : <HiEye size={18} />}
                        </button>
                        {!document.is_default && (
                          <button type="button" onClick={() => void removeDocument(document)} disabled={deletingId === document.id} aria-label={`Delete ${document.title}`} className="rounded-lg p-2 text-red-600 transition hover:bg-red-50 disabled:opacity-50">
                            <HiTrash size={18} />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-5 rounded-xl bg-[#F5F7FB] p-8 text-center text-sm text-[#64748B]">No documents have been added yet.</p>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
