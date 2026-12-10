import { useState } from 'react';
import { HiChatBubbleLeftRight, HiXMark } from 'react-icons/hi2';
import api from '../../utils/api';

const rwandaPhonePattern = /^(?:\+?250|0)?7\d{8}$/;

export default function CustomerSupportWidget() {
  const [open, setOpen] = useState(false);
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const submitRequest = async (event) => {
    event.preventDefault();
    const normalizedPhone = phone.trim().replace(/[\s-]+/g, '');
    if (!rwandaPhonePattern.test(normalizedPhone)) {
      setError('Andika nimero ya telefoni yo mu Rwanda ikora.');
      return;
    }
    if (message.trim().length < 10) {
      setError('Sobanura ikibazo cyawe ukoresheje inyuguti nibura 10.');
      return;
    }

    setSubmitting(true);
    setError('');
    try {
      await api.post('/support-requests', { phone: normalizedPhone, message: message.trim() });
      setPhone('');
      setMessage('');
      setSubmitted(true);
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Ubusabe ntibwoherejwe. Ongera ugerageze.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed bottom-24 right-5 z-[58] flex flex-col items-end gap-3 sm:right-7">
      {open && <section className="absolute bottom-16 right-0 flex max-h-[min(34rem,calc(100vh-12rem))] w-[min(23rem,calc(100vw-2rem))] flex-col overflow-y-auto rounded-3xl border border-[#D9E2EC] bg-white shadow-[0_20px_70px_rgba(16,35,65,.28)]" aria-label="Ubufasha bwa ILPHOTEX">
        <header className="flex items-start justify-between gap-3 bg-[linear-gradient(120deg,#173A9B,#0879C9)] px-5 py-4 text-white">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-white/15"><HiChatBubbleLeftRight size={22} /></span>
            <div><h2 className="text-sm font-black">Ubufasha bwa ILPHOTEX</h2><p className="mt-1 text-xs text-blue-100">Turi hano kugufasha.</p></div>
          </div>
          <button type="button" onClick={() => setOpen(false)} aria-label="Funga ubufasha" className="rounded-full p-1.5 text-blue-100 transition hover:bg-white/15 hover:text-white"><HiXMark size={21} /></button>
        </header>

        <div className="p-5">
          {submitted ? (
            <div role="status" className="rounded-2xl bg-emerald-50 p-4 text-sm leading-6 text-emerald-800">
              <p className="font-bold">Twakiriye ubusabe bwawe.</p>
              <p>Abakozi bacu bazaguhamagara kuri iyo nimero.</p>
              <button type="button" onClick={() => setSubmitted(false)} className="mt-3 font-bold underline">Ohereza ubundi busabe</button>
            </div>
          ) : (
            <>
              <p className="mb-4 text-sm leading-6 text-[#64748B]">Andika nimero ya telefoni n'ubufasha ukeneye. Umukozi wacu azaguhamagara.</p>
              <form onSubmit={submitRequest} className="space-y-4">
                <label className="block text-sm font-bold text-[#172033]">Nimero ya telefoni
                  <input value={phone} onChange={(event) => setPhone(event.target.value)} required type="tel" inputMode="tel" autoComplete="tel" maxLength={20} placeholder="0781234567" className="mt-1.5 w-full rounded-xl border border-[#CBD5E1] px-4 py-3 outline-none focus:border-[#1554A6] focus:ring-2 focus:ring-blue-100" />
                </label>
                <label className="block text-sm font-bold text-[#172033]">Ni ubuhe bufasha ukeneye?
                  <textarea value={message} onChange={(event) => setMessage(event.target.value)} required minLength={10} maxLength={2000} rows={4} placeholder="Twandikire ikibazo dushobora kugufashamo..." className="mt-1.5 w-full resize-y rounded-xl border border-[#CBD5E1] px-4 py-3 text-sm outline-none focus:border-[#1554A6] focus:ring-2 focus:ring-blue-100" />
                </label>
                {error && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
                <button type="submit" disabled={submitting} className="w-full rounded-xl bg-[#1554A6] px-4 py-3 font-bold text-white transition hover:bg-[#0D47A1] disabled:cursor-wait disabled:opacity-60">
                  {submitting ? 'Birimo koherezwa...' : 'Saba ubufasha'}
                </button>
              </form>
            </>
          )}
        </div>
      </section>}
      <button type="button" onClick={() => setOpen((current) => !current)} aria-expanded={open} aria-label={open ? 'Funga ubufasha' : 'Saba ubufasha'} className="grid h-14 w-14 place-items-center rounded-full bg-[#1554A6] text-white shadow-[0_12px_30px_rgba(21,84,166,.35)] transition hover:scale-105 hover:bg-[#0D47A1] focus:outline-none focus:ring-4 focus:ring-[#2F80FF]/30 sm:h-16 sm:w-16">
        {open ? <HiXMark size={25} /> : <HiChatBubbleLeftRight size={28} />}
      </button>
    </div>
  );
}
