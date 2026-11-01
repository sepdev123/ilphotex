import { useEffect, useRef, useState } from 'react';
import { HiChatBubbleLeftRight, HiChevronDown, HiXMark } from 'react-icons/hi2';
import ChatComposer from './ChatComposer';
import MessageAttachment from './MessageAttachment';

export default function FloatingChatWidget({ messages, value, onChange, onSubmit, attachment, onAttachment, onRemoveAttachment, open: controlledOpen, onOpenChange, title = 'ILPHOTEX Support', subtitle = 'We are here to help', outgoingRole = 'customer', headerExtra }) {
    const [internalOpen, setInternalOpen] = useState(false);
    const open = controlledOpen ?? internalOpen;
    const [seenCount, setSeenCount] = useState(messages.length);
    const messagesEndRef = useRef(null);
    const unreadCount = Math.max(messages.length - seenCount, 0);
    const setOpen = (nextOpen) => {
        const resolvedOpen = typeof nextOpen === 'function' ? nextOpen(open) : nextOpen;
        if (onOpenChange) onOpenChange(resolvedOpen);
        else setInternalOpen(resolvedOpen);
    };

    useEffect(() => {
        if (open) {
            setSeenCount(messages.length);
            messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
        }
    }, [open, messages.length]);

    return <div className="fixed bottom-5 right-5 z-[55] flex flex-col items-end gap-3 sm:bottom-7 sm:right-7">
        {open && <section className="flex h-[min(34rem,calc(100vh-7rem))] w-[min(23rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-[24px] border border-[#D9E2EC] bg-white shadow-[0_20px_70px_rgba(16,35,65,.28)]" aria-label="Support chat">
            <header className="bg-[linear-gradient(120deg,#173A9B,#0879C9)] px-4 py-3.5 text-white">
                <div className="flex items-center justify-between gap-3"><div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-full bg-white/15"><HiChatBubbleLeftRight size={21} /></span><div><h2 className="text-sm font-black">{title}</h2><p className="text-xs text-blue-100">{subtitle}</p></div></div>
                    <button type="button" onClick={() => setOpen(false)} aria-label="Minimize chat" className="rounded-full p-1.5 text-blue-100 transition hover:bg-white/15 hover:text-white"><HiChevronDown size={21} /></button>
                </div>{headerExtra && <div className="mt-3">{headerExtra}</div>}
            </header>
            <div className="min-h-0 flex-1 space-y-3 overflow-y-auto bg-[#F7FAFD] p-3">
                {!messages.length && <div className="grid h-full place-items-center px-8 text-center text-sm text-[#64748B]"><div><HiChatBubbleLeftRight size={34} className="mx-auto mb-3 text-[#2F80FF]" /><p className="font-semibold text-[#172033]">Start a conversation</p><p className="mt-1 text-xs leading-5">Send a message, photo, video, audio or document to our team.</p></div></div>}
                {messages.map((item) => { const outgoing = item.sender_role === outgoingRole; return <div key={item.id} className={`flex ${outgoing ? 'justify-end' : 'justify-start'}`}><div className={`max-w-[86%] rounded-2xl px-3.5 py-2.5 text-sm ${outgoing ? 'bg-[#173A9B] text-white' : 'bg-white text-[#172033] shadow-sm ring-1 ring-slate-200'}`}>{item.message && <p className="whitespace-pre-wrap leading-6">{item.message}</p>}<MessageAttachment path={item.attachment_path} name={item.attachment_name} type={item.attachment_type} outgoing={outgoing} /><p className={`mt-1.5 text-[10px] ${outgoing ? 'text-white/70' : 'text-[#94A3B8]'}`}>{new Date(item.created_at).toLocaleString()}</p></div></div>; })}
                <div ref={messagesEndRef} />
            </div>
            <div className="border-t border-[#E2E8F0] bg-white p-3"><ChatComposer value={value} onChange={onChange} onSubmit={onSubmit} attachment={attachment} onAttachment={onAttachment} onRemoveAttachment={onRemoveAttachment} /></div>
        </section>}
        <button type="button" onClick={() => setOpen((current) => !current)} aria-expanded={open} aria-label={open ? 'Close support chat' : 'Open support chat'} className="relative grid h-14 w-14 place-items-center rounded-full bg-[#1554A6] text-white shadow-[0_12px_30px_rgba(21,84,166,.35)] transition hover:scale-105 hover:bg-[#0D47A1] focus:outline-none focus:ring-4 focus:ring-[#2F80FF]/30 sm:h-16 sm:w-16"><HiXMark className={open ? '' : 'hidden'} size={25} /><HiChatBubbleLeftRight className={open ? 'hidden' : ''} size={27} />{unreadCount > 0 && !open && <span className="absolute -right-1 -top-1 min-w-5 rounded-full bg-[#FACC15] px-1.5 py-0.5 text-center text-[10px] font-black text-[#172033]">{unreadCount}</span>}</button>
    </div>;
}
