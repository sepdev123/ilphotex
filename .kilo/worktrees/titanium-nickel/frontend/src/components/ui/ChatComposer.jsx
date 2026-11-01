import { useRef, useState } from 'react';
import { HiMicrophone, HiPaperClip, HiStop } from 'react-icons/hi2';

export default function ChatComposer({ value, onChange, onSubmit, onAttachment }) {
  const inputRef = useRef(null);
  const recorderRef = useRef(null);
  const chunksRef = useRef([]);
  const [recording, setRecording] = useState(false);

  const startRecording = async () => {
    if (!navigator.mediaDevices?.getUserMedia) return;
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
  };

  const stopRecording = () => {
    recorderRef.current?.stop();
    setRecording(false);
  };

  return <form onSubmit={onSubmit} className="rounded-2xl border-2 border-[#2F80FF] bg-white p-3 shadow-sm"><textarea value={value} onChange={(event) => onChange(event.target.value)} rows="2" placeholder="Compose your message..." className="w-full resize-none border-0 px-2 py-1 text-sm text-[#172033] outline-none" /><div className="flex items-center justify-between gap-2 border-t border-[#E2E8F0] pt-2"><div className="flex items-center gap-3 text-[#64748B]"><button type="button" onClick={() => inputRef.current?.click()} title="Attach document, photo or video"><HiPaperClip size={19} /></button><input ref={inputRef} type="file" accept="image/*,video/*,audio/*,.pdf,.doc,.docx" onChange={(event) => onAttachment(event.target.files[0] || null)} className="hidden" />{recording ? <button type="button" onClick={stopRecording} title="Stop voice recording" className="text-red-600"><HiStop size={19} /></button> : <button type="button" onClick={startRecording} title="Record voice note"><HiMicrophone size={19} /></button>}</div><button type="submit" className="grid h-9 w-9 place-items-center rounded-full bg-[#2F80FF] text-white" title="Send message">➤</button></div></form>;
}
