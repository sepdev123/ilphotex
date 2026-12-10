import { useEffect, useState } from 'react';
import academyApi from '../../../utils/academyApi';

export default function Gallery() {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    academyApi.get('/academy/gallery')
      .then(({ data }) => {
        if (active) setPhotos(data.photos);
      })
      .catch((requestError) => {
        if (active) setError(requestError.response?.data?.message || 'Unable to load Academy Gallery photos.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => { active = false; };
  }, []);

  return (
    <main className="min-h-[60vh] bg-[#F5F7FB] px-5 py-12 sm:px-8 sm:py-16">
      <div className="mx-auto max-w-7xl">
        <header className="mb-9">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#0879C9]">Academy</p>
          <h1 className="mt-3 text-3xl font-extrabold text-[#12004A] md:text-5xl">Gallery</h1>
          <p className="mt-3 max-w-2xl text-[#64748B]">Moments, activities, and experiences from ILPHOTEX Academy.</p>
        </header>

        {loading && <p role="status" className="rounded-2xl border border-[#E2E8F0] bg-white p-8 text-center text-[#64748B]">Loading Academy Gallery…</p>}
        {error && <p role="alert" className="rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-800">{error}</p>}
        {!loading && !error && !photos.length && (
          <div className="rounded-2xl border border-dashed border-[#94A3B8] bg-white px-6 py-14 text-center">
            <h2 className="text-xl font-bold text-[#12004A]">Gallery photos coming soon</h2>
            <p className="mt-2 text-sm text-[#64748B]">Academy moments will appear here when they are added.</p>
          </div>
        )}

        {!!photos.length && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {photos.map((photo) => (
              <article key={photo.id} className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <a href={photo.image_path} target="_blank" rel="noreferrer" aria-label={`Open photo: ${photo.title}`}>
                  <img src={photo.image_path} alt={photo.title} loading="lazy" className="aspect-[4/3] w-full bg-[#EAF5FF] object-cover" />
                </a>
                <div className="p-5">
                  <h2 className="font-bold text-[#12004A]">{photo.title}</h2>
                  {photo.caption && <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-[#64748B]">{photo.caption}</p>}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
