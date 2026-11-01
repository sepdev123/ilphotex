import { FaWhatsapp } from 'react-icons/fa';

const whatsappUrl = 'https://wa.me/250795975339';

export default function WhatsAppFloatingButton() {
    return (
        <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Chat with ILPHOTEX on WhatsApp"
            title="Chat with ILPHOTEX on WhatsApp"
            className="fixed bottom-5 right-5 z-[60] grid h-16 w-16 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_rgba(37,211,102,.38)] transition hover:scale-105 hover:bg-[#20bd5a] focus:outline-none focus:ring-4 focus:ring-[#25D366]/35 focus:ring-offset-2 sm:bottom-7 sm:right-7"
        >
            <FaWhatsapp size={36} aria-hidden="true" />
        </a>
    );
}
