import { Link } from 'react-router-dom';
import { HiEnvelope, HiPhone, HiMapPin } from 'react-icons/hi2';
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram } from 'react-icons/fa';
import { useLanguage } from '../../context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#12004A] text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#0879C9] grid place-items-center">
                <span className="text-white font-bold text-lg">IL</span>
              </div>
              <span className="font-bold text-xl">ILPHOTEX LTD</span>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed">
              Innovate • Connect • Grow. Quality services, reliable solutions,
              and professional support for Education, ICT, Transport, and Business.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-slate-200 hover:text-white transition-colors text-sm">
                  {t('home')}
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-slate-200 hover:text-white transition-colors text-sm">
                  {t('services')}
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-slate-200 hover:text-white transition-colors text-sm">
                  {t('about')}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-slate-200 hover:text-white transition-colors text-sm">
                  {t('contact')}
                </Link>
              </li>
              <li>
                <Link to="/quote" className="text-slate-200 hover:text-white transition-colors text-sm">
                  Request a Quote
                </Link>
              </li>
            </ul>
          </div>

          {/* Departments */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Departments</h4>
            <ul className="space-y-2">
              <li className="text-slate-200 text-sm flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#173A9B]" />
                Education
              </li>
              <li className="text-slate-200 text-sm flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#0879C9]" />
                ICT Solutions
              </li>
              <li className="text-slate-200 text-sm flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#2563EB]" />
                Transport
              </li>
              <li className="text-slate-200 text-sm flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#4338CA]" />
                Business Services
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-slate-300 text-sm">
                <HiMapPin size={18} className="shrink-0" />
                Kigali, Rwanda
              </li>
              <li className="flex items-center gap-3 text-slate-300 text-sm">
                <HiPhone size={18} className="shrink-0" />
                <a href="tel:0795975339" className="hover:text-white">0795975339</a>
              </li>
              <li className="flex items-center gap-3 text-slate-300 text-sm">
                <HiPhone size={18} className="shrink-0" />
                <a href="tel:4407" className="hover:text-white">Call Center: 4407</a>
              </li>
              <li className="flex items-center gap-3 text-slate-300 text-sm">
                <HiEnvelope size={18} className="shrink-0" />
                info@ilphotex.rw
              </li>
            </ul>
            <a
              href="mailto:info@ilphotex.rw"
              className="mt-5 inline-flex items-center gap-2 rounded-xl border-2 border-white/80 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:border-white hover:bg-white hover:text-[#12004A]"
            >
              <HiEnvelope size={17} />
              Webmail
            </a>
            <div className="flex gap-3 mt-5">
              <a href="#" aria-label="Facebook" className="w-9 h-9 rounded-lg bg-white/10 grid place-items-center hover:bg-[#0879C9] transition-colors">
                <FaFacebook size={16} />
              </a>
              <a href="#" aria-label="Twitter" className="w-9 h-9 rounded-lg bg-white/10 grid place-items-center hover:bg-[#0879C9] transition-colors">
                <FaTwitter size={16} />
              </a>
              <a href="#" aria-label="LinkedIn" className="w-9 h-9 rounded-lg bg-white/10 grid place-items-center hover:bg-[#0879C9] transition-colors">
                <FaLinkedin size={16} />
              </a>
              <a href="#" aria-label="Instagram" className="w-9 h-9 rounded-lg bg-white/10 grid place-items-center hover:bg-[#0879C9] transition-colors">
                <FaInstagram size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-slate-400 text-sm">
            &copy; {new Date().getFullYear()} ILPHOTEX LTD. All rights reserved.
          </p>
          <p className="text-slate-400 text-sm">
            Innovate • Connect • Grow
          </p>
        </div>
      </div>
    </footer>
  );
}
