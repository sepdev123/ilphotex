import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
    HiArrowLongRight,
    HiCalendarDays,
    HiFire,
    HiMagnifyingGlass,
    HiTag,
    HiXMark,
} from 'react-icons/hi2';
import api from '../../utils/api';

import { API_ROOT } from '../../config/environment';

const apiRoot = API_ROOT;
const mediaUrl = (value) => value ? (value.startsWith('http') ? value : `${apiRoot}${value}`) : '';
const formatDate = (value) => value
    ? new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(value))
    : '';

const emptyFilters = {
    query: '',
};

function StoryCard({ post, compact = false }) {
    return (
        <article className={`group overflow-hidden rounded-xl border border-[#D8E3F1] bg-white shadow-[0_12px_30px_rgba(16,43,78,.06)] transition hover:-translate-y-1 hover:shadow-lg ${compact ? 'flex min-w-[250px] max-w-[340px] flex-1' : ''}`}>
            <Link to={`/our-update/${post.id}`} className={compact ? 'flex min-w-0 flex-1' : 'block'}>
                <div className={`relative shrink-0 overflow-hidden bg-[#E8F1FA] ${compact ? 'h-24 w-28' : 'aspect-[16/10] w-full'}`}>
                    {post.primary_photo ? (
                        <img src={mediaUrl(post.primary_photo)} alt={post.title} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
                    ) : (
                        <div className="grid h-full place-items-center bg-[linear-gradient(135deg,#102B4E,#1769AA)] text-3xl font-black text-white">{post.type.slice(0, 1)}</div>
                    )}
                    {!compact && <span className="absolute left-4 top-4 rounded-full bg-[#FACC15] px-3 py-1.5 text-[10px] font-black uppercase tracking-wide text-[#172033]">{post.type}</span>}
                </div>
                <div className={compact ? 'flex min-w-0 flex-1 flex-col justify-center p-3' : 'p-5'}>
                    <p className="text-[10px] font-black uppercase tracking-[.14em] text-[#0879C9]">{compact ? post.type : formatDate(post.published_at)}</p>
                    <h3 className={`mt-1 font-extrabold leading-snug text-[#142847] group-hover:text-[#1554A6] ${compact ? 'line-clamp-2 text-sm' : 'line-clamp-2 min-h-12 text-lg'}`}>{post.title}</h3>
                    {!compact && (
                        <>
                            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold text-[#8295B1]">
                                <span className="inline-flex items-center gap-1"><HiCalendarDays size={15} />{formatDate(post.published_at)}</span>
                                {post.reference_code && <span className="inline-flex items-center gap-1"><HiTag size={15} />{post.reference_code}</span>}
                            </div>
                            <p className="mt-3 line-clamp-3 text-sm leading-6 text-[#5A6E8C]">{post.excerpt}</p>
                            <span className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#1554A6] px-5 text-sm font-black text-white shadow-sm transition hover:bg-[#0D4389] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1554A6]">Read News <HiArrowLongRight size={17} /></span>
                        </>
                    )}
                </div>
            </Link>
        </article>
    );
}

export default function NewsIndex() {
    const [posts, setPosts] = useState([]);
    const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
    const [draftFilters, setDraftFilters] = useState(emptyFilters);
    const [activeFilters, setActiveFilters] = useState(emptyFilters);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        setLoading(true);
        api.get(`/news-events?page=${pagination.page}&limit=20`)
            .then(({ data }) => {
                setPosts(data.posts || []);
                setPagination(data.pagination || { page: 1, pages: 1, total: 0 });
            })
            .catch(() => setError('Events and news are temporarily unavailable.'))
            .finally(() => setLoading(false));
    }, [pagination.page]);

    const latestStories = useMemo(() => [...posts]
        .sort((left, right) => new Date(right.published_at) - new Date(left.published_at))
        .slice(0, 5), [posts]);
    const visiblePosts = useMemo(() => {
        const query = activeFilters.query.trim().toLowerCase();

        return posts.filter((post) => {
            const searchable = [post.title, post.excerpt, post.body, post.reference_code]
                .filter(Boolean)
                .join(' ')
                .toLowerCase();
            return !query || searchable.includes(query);
        }).sort((left, right) => new Date(right.published_at) - new Date(left.published_at));
    }, [posts, activeFilters]);

    const updateFilter = (key, value) => setDraftFilters((current) => ({ ...current, [key]: value }));
    const clearFilters = () => {
        setDraftFilters(emptyFilters);
        setActiveFilters(emptyFilters);
    };

    return (
        <div className="min-h-screen bg-[#F4F7FB] text-[#172033]">
            <section className="bg-[#0284C7] px-4 pb-14 pt-10 text-white sm:px-6 sm:pb-16 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-bold text-white/60">
                        <Link to="/" className="transition hover:text-white">Home</Link>
                        <span aria-hidden="true">›</span>
                        <span className="text-[#FACC15]">Our Update</span>
                    </nav>
                    <div className="mx-auto mt-8 max-w-3xl text-center">
                        <p className="text-[10px] font-black uppercase tracking-[.24em] text-[#68C7E9]">ILPHOTEX updates</p>
                        <h1 className="mt-3 text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">Our Update</h1>
                    </div>
                </div>
            </section>

            <main className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
                <section aria-labelledby="find-news" className="mt-7 overflow-hidden rounded-xl border border-[#E3EAF3] bg-white shadow-[0_8px_24px_rgba(16,43,78,.06)]">
                    <div className="h-1 bg-[linear-gradient(90deg,#14A6D8,#B5C52A,#287448)]" />
                    <div className="p-5 sm:p-6">
                        <h2 id="find-news" className="flex items-center gap-2 text-sm font-black text-[#1B2E4B]"><HiMagnifyingGlass className="text-[#1554A6]" size={18} />Find News</h2>
                        <form onSubmit={(event) => { event.preventDefault(); setActiveFilters(draftFilters); }} className="mt-4 flex flex-col gap-3 sm:flex-row">
                            <label className="min-w-0 flex-1">
                                <span className="text-[10px] font-black uppercase tracking-wide text-[#243753]">Search</span>
                                <span className="relative mt-1.5 block">
                                    <input value={draftFilters.query} onChange={(event) => updateFilter('query', event.target.value)} placeholder="Search news..." className="h-11 w-full rounded-lg border border-[#D6E1EF] bg-white px-3 pr-10 text-sm outline-none transition focus:border-[#1769AA] focus:ring-2 focus:ring-[#1769AA]/10" />
                                    <HiMagnifyingGlass className="absolute right-3 top-3 text-[#91A3BE]" size={18} />
                                </span>
                            </label>
                            <div className="flex items-end gap-2">
                                <button type="submit" className="inline-flex h-11 min-w-32 items-center justify-center gap-2 rounded-lg bg-[#1554A6] px-4 text-sm font-black text-white transition hover:bg-[#0D4389]"><HiMagnifyingGlass size={17} />Search</button>
                                <button type="button" onClick={clearFilters} title="Clear search" aria-label="Clear search" className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-[#D6E1EF] text-[#526782] transition hover:bg-[#F4F7FB]"><HiXMark size={18} /></button>
                            </div>
                        </form>
                    </div>
                </section>

                {!loading && !error && latestStories.length > 0 && (
                    <section className="mt-10" aria-labelledby="latest-stories">
                        <div className="mb-4 flex items-end justify-between gap-4">
                            <div>
                                <p className="text-[10px] font-black uppercase tracking-[.2em] text-[#0879C9]">Fresh from ILPHOTEX</p>
                                <h2 id="latest-stories" className="mt-1 flex items-center gap-2 text-xl font-black text-[#142847]"><HiFire className="text-[#EF4444]" size={21} />Latest stories</h2>
                            </div>
                            <span className="text-xs font-semibold text-[#91A3BE]">{latestStories.length} recent {latestStories.length === 1 ? 'story' : 'stories'}</span>
                        </div>
                        <div className="flex gap-3 overflow-x-auto pb-2">
                            {latestStories.map((post) => <StoryCard key={`latest-${post.id}`} post={post} compact />)}
                        </div>
                    </section>
                )}

                <section id="stories" className="mt-10 scroll-mt-8" aria-labelledby="stories-heading">
                    <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                        <div>
                            <p className="text-[10px] font-black uppercase tracking-[.2em] text-[#0879C9]">Newsroom</p>
                            <h2 id="stories-heading" className="mt-1 text-2xl font-black text-[#142847]">All stories</h2>
                        </div>
                        <p className="text-sm font-semibold text-[#8295B1]" aria-live="polite">Showing {visiblePosts.length} of {pagination.total} publications</p>
                    </div>
                    {loading ? (
                        <div className="rounded-xl bg-white p-12 text-center text-[#64748B]">Loading updates...</div>
                    ) : error ? (
                        <div className="rounded-xl bg-white p-12 text-center text-red-600">{error}</div>
                    ) : visiblePosts.length ? (
                        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{visiblePosts.map((post) => <StoryCard key={post.id} post={post} />)}</div>
                    ) : (
                        <div className="rounded-xl border border-dashed border-[#C9D7E8] bg-white p-10 text-center">
                            <p className="font-bold text-[#243753]">No stories match your search.</p>
                            <button type="button" onClick={clearFilters} className="mt-3 text-sm font-black text-[#1554A6] hover:underline">Clear search</button>
                        </div>
                    )}
                    {pagination.pages > 1 && (
                        <div className="mt-8 flex items-center justify-center gap-4">
                            <button type="button" disabled={pagination.page <= 1} onClick={() => setPagination((current) => ({ ...current, page: current.page - 1 }))} className="rounded-lg bg-white px-4 py-2.5 text-sm font-black text-[#173A9B] ring-1 ring-[#D6E1EF] disabled:opacity-40">Previous</button>
                            <span className="text-sm font-bold text-[#526782]">Page {pagination.page} of {pagination.pages}</span>
                            <button type="button" disabled={pagination.page >= pagination.pages} onClick={() => setPagination((current) => ({ ...current, page: current.page + 1 }))} className="rounded-lg bg-[#173A9B] px-4 py-2.5 text-sm font-black text-white disabled:opacity-40">Next</button>
                        </div>
                    )}
                </section>

            </main>
        </div>
    );
}