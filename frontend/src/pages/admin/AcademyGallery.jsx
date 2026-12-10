import { useCallback, useEffect, useState } from 'react';
import { HiPhoto, HiTrash, HiArrowPath, HiCheckCircle } from 'react-icons/hi2';
import api from '../../utils/api';

export default function AcademyGallery() {
  const [photos, setPhotos] = useState([]);
  const [title, setTitle] = useState('');
  const [caption, setCaption] = useState('');
  const [image, setImage] = useState(null);
  const [fileInputKey, setFileInputKey] = useState(0);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const loadPhotos = useCallback(async () => {
    try {
      const { data } = await api.get('/academy/gallery');
      setPhotos(data.photos);
      setError('');
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to load Academy Gallery.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    const loadInitialPhotos = async () => {
      try {
        const { data } = await api.get('/academy/gallery');
        if (active) {
          setPhotos(data.photos);
          setError('');
        }
      } catch (requestError) {
        if (active) setError(requestError.response?.data?.message || 'Unable to load Academy Gallery.');
      } finally {
        if (active) setLoading(false);
      }
    };
    void loadInitialPhotos();
    return () => { active = false; };
  }, []);

  const addPhoto = async (event) => {
    event.preventDefault();
    if (!image) {
      setError('Choose a JPG, PNG, or WebP image to upload.');
      return;
    }

    setUploading(true);
    setError('');
    setMessage('');
    const formData = new FormData();
    formData.append('title', title);
    formData.append('caption', caption);
    formData.append('image', image);

    try {
      await api.post('/academy/admin/gallery', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setTitle('');
      setCaption('');
      setImage(null);
      setFileInputKey((current) => current + 1);
      setMessage('Photo added to the public Academy Gallery.');
      await loadPhotos();
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to upload this photo.');
    } finally {
      setUploading(false);
    }
  };

  const removePhoto = async (photo) => {
    if (!window.confirm(`Delete "${photo.title}" from the Academy Gallery?`)) return;
    setDeletingId(photo.id);
    setError('');
    setMessage('');
    try {
      await api.delete(`/academy/admin/gallery/${photo.id}`);
      setPhotos((current) => current.filter((item) => item.id !== photo.id));
      setMessage('Photo deleted from the Academy Gallery.');
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to delete this photo.');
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
            <h1 className="mt-2 flex items-center gap-2 text-3xl font-extrabold text-[#12004A]"><HiPhoto />Academy Gallery</h1>
            <p className="mt-2 text-sm text-[#64748B]">Two Academy photos are included by default. Add more photos or remove the ones you uploaded.</p>
          </div>
          <button type="button" onClick={() => { setLoading(true); setError(''); void loadPhotos(); }} disabled={loading} className="inline-flex items-center gap-2 rounded-lg border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm font-semibold text-[#173A9B] hover:bg-[#EAF5FF] disabled:opacity-50">
            <HiArrowPath /> Refresh
          </button>
        </header>

        {message && <p role="status" className="mt-5 flex items-center gap-2 rounded-xl bg-emerald-50 p-4 text-sm font-semibold text-emerald-800"><HiCheckCircle size={19} />{message}</p>}
        {error && <p role="alert" className="mt-5 rounded-xl bg-red-50 p-4 text-sm font-semibold text-red-800">{error}</p>}

        <div className="mt-7 grid items-start gap-6 lg:grid-cols-[380px_minmax(0,1fr)]">
          <form onSubmit={addPhoto} className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
            <h2 className="text-xl font-bold text-[#12004A]">Add a photo</h2>
            <p className="mt-1 text-sm text-[#64748B]">JPG, PNG, or WebP. Maximum file size: 10 MB.</p>
            <label className="mt-5 block text-sm font-semibold text-[#475569]">
              Photo title
              <input value={title} onChange={(event) => setTitle(event.target.value)} required maxLength={160} className="mt-2 w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3 font-normal outline-none focus:border-[#173A9B] focus:ring-2 focus:ring-[#173A9B]/10" placeholder="e.g. Academy workshop" />
            </label>
            <label className="mt-4 block text-sm font-semibold text-[#475569]">
              Caption <span className="font-normal text-[#64748B]">(optional)</span>
              <textarea value={caption} onChange={(event) => setCaption(event.target.value)} maxLength={1000} rows={3} className="mt-2 w-full resize-y rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3 font-normal outline-none focus:border-[#173A9B] focus:ring-2 focus:ring-[#173A9B]/10" placeholder="Add a short description..." />
            </label>
            <label className="mt-4 block text-sm font-semibold text-[#475569]">
              Image file
              <input key={fileInputKey} type="file" accept="image/jpeg,image/png,image/webp" required onChange={(event) => setImage(event.target.files?.[0] || null)} className="mt-2 block w-full rounded-xl border border-[#CBD5E1] bg-white p-3 text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-[#EAF5FF] file:px-3 file:py-2 file:font-semibold file:text-[#173A9B]" />
            </label>
            {image && <p className="mt-2 truncate text-xs text-[#64748B]">Selected: {image.name}</p>}
            <button type="submit" disabled={uploading} className="mt-5 w-full rounded-xl bg-[#173A9B] px-5 py-3 font-bold text-white transition hover:bg-[#12004A] disabled:cursor-wait disabled:opacity-60">
              {uploading ? 'Uploading…' : 'Add to Gallery'}
            </button>
          </form>

          <section className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-[#12004A]">Gallery photos</h2>
                <p className="mt-1 text-sm text-[#64748B]">{photos.length} photo{photos.length === 1 ? '' : 's'} published</p>
              </div>
            </div>
            {loading ? (
              <p role="status" className="py-12 text-center text-sm text-[#64748B]">Loading photos…</p>
            ) : photos.length ? (
              <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {photos.map((photo) => (
                  <article key={photo.id} className="overflow-hidden rounded-xl border border-[#E2E8F0]">
                    <img src={photo.image_path} alt={photo.title} loading="lazy" className="aspect-[4/3] w-full bg-[#EAF5FF] object-cover" />
                    <div className="flex items-start gap-2 p-3">
                      <div className="min-w-0 flex-1">
                        <h3 className="truncate text-sm font-bold text-[#12004A]">{photo.title}</h3>
                        {photo.is_default && <span className="mt-1 inline-flex rounded-full bg-[#EAF5FF] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#173A9B]">Default</span>}
                        {photo.caption && <p className="mt-1 line-clamp-2 text-xs leading-5 text-[#64748B]">{photo.caption}</p>}
                      </div>
                      {photo.is_default
                        ? <span className="px-2 py-2 text-[10px] font-semibold text-[#64748B]">Built in</span>
                        : <button type="button" onClick={() => void removePhoto(photo)} disabled={deletingId === photo.id} aria-label={`Delete ${photo.title}`} className="rounded-lg p-2 text-red-600 hover:bg-red-50 disabled:opacity-50">
                          <HiTrash size={18} />
                        </button>}
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <p className="mt-5 rounded-xl bg-[#F5F7FB] p-8 text-center text-sm text-[#64748B]">No Gallery photos have been added yet.</p>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
