import { useState } from 'react';
import { Link } from 'react-router-dom';
import { HiArrowLeft, HiChevronDown, HiGlobeAlt, HiLockClosed, HiQuestionMarkCircle, HiUserPlus } from 'react-icons/hi2';
import { useLanguage } from '../../context/LanguageContext';

export default function AuthHeader({ active = 'login' }) {
    const { language, languageMeta, languages, setLanguage, t } = useLanguage();
    const [languageOpen, setLanguageOpen] = useState(false);

    return (
        <header className="relative z-30 bg-white shadow-[0_2px_14px_rgba(13,71,161,.10)]">
            <div className="mx-auto flex min-h-[72px] max-w-[1480px] items-center justify-between gap-4 px-5 py-3 xl:px-10">
                <Link to="/" className="shrink-0" aria-label="ILPHOTEX home">
                    <img src="/logo.jpg" alt="ILPHOTEX LTD Logo" className="h-11 w-auto max-w-[190px] object-contain" />
                </Link>
                <div className="flex items-center gap-2 sm:gap-4">
                    <div className="relative">
                        <button type="button" onClick={() => setLanguageOpen((open) => !open)} className="inline-flex items-center gap-2 rounded-xl border-2 border-[#D4E0EE] px-3 py-2 text-sm font-bold text-[#173A6F] transition hover:border-[#155CBD] sm:px-4" aria-expanded={languageOpen}>
                            <HiGlobeAlt size={19} /> {languageMeta.code} <HiChevronDown size={17} className={`transition-transform ${languageOpen ? 'rotate-180' : ''}`} />
                        </button>
                        {languageOpen && <div className="absolute right-0 top-full z-50 mt-2 w-56 rounded-2xl border border-[#D8E3F0] bg-white p-2 shadow-xl">
                            {Object.entries(languages).map(([key, item]) => <button key={item.code} type="button" onClick={() => { setLanguage(key); setLanguageOpen(false); }} className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left font-bold transition ${language === key ? 'bg-[#EAF3FD] text-[#155CBD]' : 'text-[#173A6F] hover:bg-[#F3F7FC]'}`}><span className="w-7 text-sm">{item.code}</span><span>{t(key === 'en' ? 'english' : key === 'rw' ? 'kinyarwanda' : 'french')}</span></button>)}
                        </div>}
                    </div>
                    <Link to="/" className="hidden items-center gap-1.5 text-sm font-bold text-[#1554A6] hover:text-[#0D47A1] sm:inline-flex"><HiArrowLeft size={17} /> {t('backHome')}</Link>
                    <Link to="/login" className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-bold transition-colors sm:px-4 ${active === 'login' ? 'bg-[#155CBD] text-white shadow-md shadow-blue-200' : 'text-[#1554A6] hover:bg-[#E8F1FC]'}`}><HiLockClosed size={17} /> <span className="hidden sm:inline">{t('signIn')}</span><span className="sm:hidden">{t('login')}</span></Link>
                    <Link to="/register" className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-bold transition-colors sm:px-4 ${active === 'register' ? 'bg-[#155CBD] text-white shadow-md shadow-blue-200' : 'text-[#1554A6] hover:bg-[#E8F1FC]'}`}><HiUserPlus size={17} /> <span>{t('register')}</span></Link>
                    <a href="tel:3420" className="inline-flex items-center gap-1.5 rounded-lg bg-[#155CBD] px-3 py-2 text-sm font-bold text-white shadow-md shadow-blue-200 transition hover:bg-[#0D47A1] sm:px-4"><HiQuestionMarkCircle size={17} /> <span className="hidden sm:inline">{t('support')}</span><span className="sm:hidden">?</span></a>
                </div>
            </div>
            <div className="h-1 bg-[linear-gradient(90deg,#00A1DE_0%,#00A1DE_33.33%,#FAD201_33.33%,#FAD201_66.66%,#20603D_66.66%,#20603D_100%)]" />
            <div className="border-b border-[#E2E8F0] px-5 py-2 sm:hidden"><Link to="/" className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1554A6]"><HiArrowLeft size={14} /> {t('backHome')}</Link></div>
        </header>
    );
}
