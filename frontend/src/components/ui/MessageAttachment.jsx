import { HiArrowDownTray, HiDocumentText } from 'react-icons/hi2';

const apiRoot = (import.meta.env.VITE_API_URL || 'http://127.0.0.1:5001/api').replace(/\/api\/?$/, '');
const mediaUrl = (value) => value ? (value.startsWith('http') ? value : `${apiRoot}${value}`) : '';

export default function MessageAttachment({ path, name, type, outgoing = false }) {
    if (!path) return null;
    const url = mediaUrl(path);
    const label = name || 'Attached file';

    if (type?.startsWith('image/')) return <a href={url} target="_blank" rel="noreferrer" className="mt-2 block overflow-hidden rounded-xl"><img src={url} alt={label} loading="lazy" className="max-h-64 w-full object-cover transition hover:scale-[1.02]" /></a>;
    if (type?.startsWith('video/')) return <video controls preload="metadata" className="mt-2 max-h-64 w-full rounded-xl" src={url} />;
    if (type?.startsWith('audio/')) return <audio controls className="mt-2 w-full" src={url} />;

    return <a href={url} target="_blank" rel="noreferrer" download={label} className={`mt-2 flex items-center gap-3 rounded-xl px-3 py-2.5 transition ${outgoing ? 'bg-white/15 hover:bg-white/25' : 'bg-[#E8F1FC] hover:bg-[#D9E9FA]'}`}>
        <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg ${outgoing ? 'bg-[#0879C9]' : 'bg-[#1554A6]'} text-white`}><HiArrowDownTray size={20} /></span>
        <span className="min-w-0 flex-1"><span className={`block truncate text-sm font-bold ${outgoing ? 'text-white' : 'text-[#1554A6]'}`}>{label}</span><span className={`block text-xs ${outgoing ? 'text-blue-100' : 'text-[#64748B]'}`}><HiDocumentText className="mr-1 inline" size={13} />Document</span></span>
    </a>;
}
