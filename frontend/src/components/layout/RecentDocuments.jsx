import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { HiArrowLeft, HiArrowRight, HiBookOpen, HiDocumentText } from 'react-icons/hi2';
import RecentDocumentCard from '../documents/RecentDocumentCard';
import useRecentDocuments from '../documents/useRecentDocuments';
import SectionWave from './SectionWave';

export default function RecentDocuments() {
  const { documents, loading, error } = useRecentDocuments();
  const carouselRef = useRef(null);

  const scrollCarousel = (direction) => {
    const carousel = carouselRef.current;
    if (!carousel) return;
    carousel.scrollBy({ left: direction * carousel.clientWidth * 0.85, behavior: 'smooth' });
  };

  return (
    <section aria-labelledby="recent-documents-title" className="relative bg-[#F3F7FC] px-4 py-12 sm:px-8 sm:py-16">
      <SectionWave fillColor="#101D49" />
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-[10px] font-black uppercase tracking-[.16em] text-[#1554A6] ring-1 ring-[#DAE6F3]">
              <HiBookOpen size={15} /> Learning Library
            </span>
            <h2 id="recent-documents-title" className="mt-3 text-3xl font-extrabold tracking-tight text-[#142847] sm:text-4xl">
              Recent Documents
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#5A6E8C] sm:text-base">
              Read and download course guides and documents published by ILPHOTEX.
            </p>
          </div>
          <Link to="/recent-documents" className="inline-flex items-center gap-2 rounded-lg border border-[#1554A6] bg-white px-4 py-2.5 text-sm font-extrabold text-[#1554A6] transition hover:bg-[#EAF5FF]">
            View All <HiArrowRight size={17} />
          </Link>
        </div>

        {loading ? (
          <p role="status" className="mt-7 rounded-xl border border-[#E1E9F3] bg-white p-10 text-center text-sm font-semibold text-[#64748B]">
            Loading recent documents…
          </p>
        ) : error ? (
          <p role="alert" className="mt-7 rounded-xl border border-red-200 bg-red-50 p-5 text-sm font-semibold text-red-800">
            {error}
          </p>
        ) : documents.length ? (
          <>
            <div
              ref={carouselRef}
              className="mt-7 grid auto-cols-[82%] grid-flow-col gap-4 overflow-x-auto scroll-smooth pb-3 snap-x snap-mandatory sm:auto-cols-[calc((100%-1rem)/2)] sm:gap-4 xl:auto-cols-[calc((100%-3rem)/4)] xl:gap-4"
              aria-label="Recent documents carousel"
            >
              {documents.map((document) => <RecentDocumentCard key={document.id} document={document} />)}
            </div>
            {documents.length > 1 && (
              <div className="mt-3 flex justify-center gap-3">
                <button type="button" onClick={() => scrollCarousel(-1)} aria-label="Previous documents" className="grid h-11 w-11 place-items-center rounded-full bg-[#EF233C] text-white shadow-sm transition hover:bg-[#D91F36]">
                  <HiArrowLeft size={20} />
                </button>
                <button type="button" onClick={() => scrollCarousel(1)} aria-label="Next documents" className="grid h-11 w-11 place-items-center rounded-full bg-[#EF233C] text-white shadow-sm transition hover:bg-[#D91F36]">
                  <HiArrowRight size={20} />
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="mt-7 rounded-xl border border-dashed border-[#C9D7E8] bg-white p-10 text-center">
            <HiDocumentText className="mx-auto text-[#8BA2BE]" size={32} />
            <h3 className="mt-3 font-bold text-[#243753]">No documents published yet</h3>
            <p className="mt-1 text-sm text-[#64748B]">New course guides and documents will appear here when they are published.</p>
          </div>
        )}
      </div>
    </section>
  );
}
