import { useRef, useState } from 'react';
import { HiFaceSmile, HiMicrophone, HiPaperClip, HiPaperAirplane, HiStop, HiXMark } from 'react-icons/hi2';

export default function ChatComposer({ value, onChange, onSubmit, attachment, onAttachment, onRemoveAttachment }) {
    const inputRef = useRef(null);
    const recorderRef = useRef(null);
    const chunksRef = useRef([]);
    const [recording, setRecording] = useState(false);

    const startRecording = async () => {
        if (!navigator.mediaDevices?.getUserMedia) return;
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            const recorder = new MediaRecorder(stream);
            chunksRef.current = [];
            recorder.ondataavailable = (event) => chunksRef.current.push(event.data);
            recorder.onstop = () => {
                onAttachment(new File(chunksRef.current, `voice-note-${Date.now()}.webm`, { type: 'audio/webm' }));
                stream.getTracks().forEach((track) => track.stop());
            };
            recorder.start();
            recorderRef.current = recorder;
            setRecording(true);
        } catch {
            setRecording(false);
        }
    };

    const stopRecording = () => {
        recorderRef.current?.stop();
        setRecording(false);
    };

    const addEmoji = () => onChange(`${value}${value ? ' ' : ''}🙂`);

    return <form onSubmit={onSubmit} className="overflow-hidden rounded-[24px] border border-[#D9E2EC] bg-white shadow-[0_12px_35px_rgba(23,58,155,.08)] focus-within:border-[#2F80FF] focus-within:ring-2 focus-within:ring-[#2F80FF]/10">
        {attachment && <div className="mx-4 mt-3 flex items-center gap-3 rounded-xl bg-[#F1F5F9] px-3 py-2 text-sm text-[#172033]"><span className="min-w-0 flex-1 truncate font-semibold">{attachment.name}</span><span className="text-xs text-[#64748B]">{attachment.type?.split('/')[0] || 'file'}</span><button type="button" onClick={onRemoveAttachment} aria-label="Remove attachment" className="text-[#64748B] hover:text-red-600"><HiXMark size={18} /></button></div>}
        <textarea value={value} onChange={(event) => onChange(event.target.value)} rows="2" placeholder="Compose your message..." className="min-h-20 w-full resize-none border-0 px-5 pt-4 text-base text-[#172033] outline-none placeholder:text-[#8B96A3]" />
        <div className="flex items-center justify-between gap-3 px-4 pb-3 pt-1 text-[#64748B]">
            <div className="flex items-center gap-3">
                <button type="button" onClick={addEmoji} title="Add emoji" className="transition hover:text-[#1554A6]"><HiFaceSmile size={22} /></button>
                <button type="button" onClick={() => inputRef.current?.click()} title="Attach photo, video, audio or document" className="transition hover:text-[#1554A6]"><HiPaperClip size={22} /></button>
                <input ref={inputRef} type="file" accept="image/*,video/*,audio/*,.pdf,.doc,.docx" onChange={(event) => { onAttachment(event.target.files[0] || null); event.target.value = ''; }} className="hidden" />
                {recording ? <button type="button" onClick={stopRecording} title="Stop voice recording" className="text-red-600"><HiStop size={22} /></button> : <button type="button" onClick={startRecording} title="Record audio message" className="transition hover:text-[#1554A6]"><HiMicrophone size={22} /></button>}
                <span className="hidden text-[#8B96A3] sm:inline" aria-hidden="true">✦</span>
            </div>
            <button type="submit" disabled={!value.trim() && !attachment} className="grid h-11 w-11 place-items-center rounded-full bg-[#D8DEE3] text-white transition enabled:bg-[#2F80FF] enabled:hover:bg-[#1554A6] disabled:cursor-not-allowed" title="Send message" aria-label="Send message"><HiPaperAirplane size={21} /></button>
        </div>
    </form>;
}
