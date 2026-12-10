import { useEffect, useMemo, useState } from 'react';
import { HiArrowDownTray, HiArrowTopRightOnSquare, HiShare, HiXMark } from 'react-icons/hi2';
import { jsPDF } from 'jspdf';
import QRCode from 'qrcode';

const PRIVATE_FIELD = /password|token|secret|hash|authorization|otp/i;

function labelFor(key) {
    return key.replaceAll('_', ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function valueFor(value) {
    if (value === null || value === undefined || value === '') return 'Not provided';
    if (typeof value === 'boolean') return value ? 'Yes' : 'No';
    if (typeof value === 'object') return JSON.stringify(value, null, 2);
    return String(value);
}

async function imageAsDataUrl(url) {
    try {
        const response = await fetch(url);
        if (!response.ok) return null;
        const blob = await response.blob();
        return await new Promise((resolve) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.onerror = () => resolve(null);
            reader.readAsDataURL(blob);
        });
    } catch {
        return null;
    }
}

function createPdf({ title, reference, fields, qrCode, logo }) {
    const pdf = new jsPDF({ format: 'a4', unit: 'mm' });
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const margin = 16;
    let cursor = 55;

    pdf.setFillColor(16, 43, 78);
    pdf.rect(0, 0, pageWidth, 43, 'F');
    if (logo) pdf.addImage(logo, 'JPEG', margin, 9, 24, 24);
    pdf.setTextColor(255, 255, 255);
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(15);
    pdf.text('ILPHOTEX LTD', logo ? margin + 31 : margin, 19);
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(9);
    pdf.text('OFFICIAL RECORD', logo ? margin + 31 : margin, 27);
    pdf.setTextColor(23, 58, 155);
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(17);
    pdf.text(title, margin, 55);
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(10);
    pdf.setTextColor(100, 116, 139);
    pdf.text(`Reference: ${reference}`, margin, 63);
    pdf.text(`Generated: ${new Date().toLocaleString()}`, margin, 69);

    cursor = 82;
    fields.forEach(([label, value]) => {
        const lines = pdf.splitTextToSize(value, pageWidth - margin * 2 - 4);
        const rowHeight = 12 + Math.max(1, lines.length) * 4.5;
        if (cursor + rowHeight > pageHeight - 34) {
            pdf.addPage();
            cursor = 20;
        }
        pdf.setFillColor(245, 247, 251);
        pdf.roundedRect(margin, cursor - 4, pageWidth - margin * 2, rowHeight, 2, 2, 'F');
        pdf.setFont('helvetica', 'bold');
        pdf.setFontSize(8);
        pdf.setTextColor(8, 121, 201);
        pdf.text(label.toUpperCase(), margin + 4, cursor + 2);
        pdf.setFont('helvetica', 'normal');
        pdf.setFontSize(9);
        pdf.setTextColor(23, 32, 51);
        pdf.text(lines, margin + 4, cursor + 8);
        cursor += rowHeight + 3;
    });

    if (cursor + 34 > pageHeight - 12) {
        pdf.addPage();
        cursor = 20;
    }
    if (qrCode) pdf.addImage(qrCode, 'PNG', margin, cursor, 26, 26);
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(8);
    pdf.setTextColor(100, 116, 139);
    pdf.text('Scan to identify this record. Access remains protected by ILPHOTEX permissions.', margin + 31, cursor + 10);
    pdf.text('ILPHOTEX LTD  •  Confidential record', margin + 31, cursor + 16);
    return pdf;
}

export default function RecordViewer({ record, title = 'Record details', recordType = 'record', onClose }) {
    const [qrCode, setQrCode] = useState('');
    const [status, setStatus] = useState('');
    const reference = String(record?.reference_code || record?.request_number || record?.booking_number || record?.delivery_number || record?.id || 'Record');
    const qrValue = `ILPHOTEX|${recordType}|${record?.id ?? reference}`;
    const fileName = `ILPHOTEX-${recordType}-${reference.replace(/[^A-Za-z0-9._-]/g, '-')}.pdf`;
    const fields = useMemo(() => Object.entries(record || {})
        .filter(([key]) => !PRIVATE_FIELD.test(key))
        .map(([key, value]) => [labelFor(key), valueFor(value)]), [record]);

    useEffect(() => {
        let current = true;
        QRCode.toDataURL(qrValue, {
            errorCorrectionLevel: 'M',
            margin: 1,
            width: 240,
            color: { dark: '#102B4E', light: '#FFFFFF' },
        }).then((dataUrl) => {
            if (current) setQrCode(dataUrl);
        }).catch(() => {
            if (current) setQrCode('');
        });
        return () => { current = false; };
    }, [qrValue]);

    useEffect(() => {
        const previousOverflow = document.body.style.overflow;
        const closeOnEscape = (event) => {
            if (event.key === 'Escape') onClose();
        };
        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', closeOnEscape);
        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener('keydown', closeOnEscape);
        };
    }, [onClose]);

    const buildPdf = async () => {
        const logo = await imageAsDataUrl('/logo.jpg');
        return createPdf({ title, reference, fields, qrCode, logo });
    };

    const downloadPdf = async () => {
        setStatus('');
        try {
            const pdf = await buildPdf();
            pdf.save(fileName);
        } catch {
            setStatus('Unable to generate the PDF. Please try again.');
        }
    };

    const sharePdf = async () => {
        setStatus('');
        try {
            const pdf = await buildPdf();
            const file = new File([pdf.output('blob')], fileName, { type: 'application/pdf' });
            if (navigator.share && navigator.canShare?.({ files: [file] })) {
                await navigator.share({ title, text: `${title} · ${reference}`, files: [file] });
                return;
            }
            pdf.save(fileName);
            try {
                await navigator.clipboard.writeText(`${title} · ${reference}`);
                setStatus('PDF downloaded and record reference copied.');
            } catch {
                setStatus('PDF downloaded. This browser does not support file sharing.');
            }
        } catch {
            setStatus('PDF could not be shared. Try downloading it instead.');
        }
    };

    return (
        <div className="fixed inset-0 z-[70] grid place-items-center bg-[#102B4E]/65 p-3 backdrop-blur-sm sm:p-6" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
            <section role="dialog" aria-modal="true" aria-labelledby="record-viewer-title" className="flex max-h-[94dvh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-[#D8E3F0] bg-[#F4F7FB] shadow-2xl">
                <header className="flex items-center justify-between gap-4 bg-[#102B4E] px-4 py-4 text-white sm:px-7">
                    <div className="flex min-w-0 items-center gap-3">
                        <img src="/logo.jpg" alt="ILPHOTEX LTD" className="h-10 w-10 shrink-0 rounded-lg bg-white object-contain p-0.5" />
                        <div className="min-w-0">
                            <p className="text-[10px] font-bold uppercase tracking-[.16em] text-[#68C7E9]">ILPHOTEX LTD</p>
                            <h2 id="record-viewer-title" className="truncate text-lg font-extrabold">{title}</h2>
                        </div>
                    </div>
                    <button type="button" onClick={onClose} aria-label="Close record details" className="grid h-10 w-10 shrink-0 place-items-center rounded-lg text-white/80 transition hover:bg-white/10 hover:text-white"><HiXMark size={22} /></button>
                </header>

                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D8E3F0] bg-white px-4 py-3 sm:px-7">
                    <p className="min-w-0 text-sm font-bold text-[#526782]">Reference <span className="ml-1 text-[#1554A6]">{reference}</span></p>
                    <div className="flex flex-wrap gap-2">
                        <button type="button" onClick={downloadPdf} className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#1554A6] px-3 text-xs font-extrabold text-white transition hover:bg-[#0D4389]"><HiArrowDownTray size={17} />Download PDF</button>
                        <button type="button" onClick={sharePdf} className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#D6E1EF] bg-white px-3 text-xs font-extrabold text-[#1554A6] transition hover:bg-[#F4F7FB]"><HiShare size={17} />Share</button>
                    </div>
                </div>

                <div className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-7">
                    <div className="grid gap-3 sm:grid-cols-2">
                        {fields.map(([label, value]) => (
                            <div key={label} className="min-w-0 rounded-lg border border-[#E1E9F3] bg-white p-4">
                                <p className="text-[10px] font-extrabold uppercase tracking-[.12em] text-[#0879C9]">{label}</p>
                                <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-6 text-[#172033]">{value}</p>
                            </div>
                        ))}
                    </div>
                    <div className="mt-4 flex flex-col items-center gap-3 rounded-lg border border-[#D8E3F0] bg-white p-5 text-center sm:flex-row sm:text-left">
                        {qrCode ? <img src={qrCode} alt={`QR code identifying ${reference}`} className="h-24 w-24 rounded-md border border-[#E1E9F3] p-1" /> : <div className="h-24 w-24 animate-pulse rounded-md bg-[#F4F7FB]" />}
                        <div>
                            <p className="font-extrabold text-[#142847]">Record QR</p>
                            <p className="mt-1 text-xs leading-5 text-[#64748B]">Identifies this record without placing its private details inside the QR code.</p>
                            <p className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-[#1554A6]"><HiArrowTopRightOnSquare size={14} />{recordType} · {reference}</p>
                        </div>
                    </div>
                    {status && <p role="status" className="mt-4 rounded-lg bg-[#EAF5FF] px-4 py-3 text-sm font-semibold text-[#1554A6]">{status}</p>}
                </div>
            </section>
        </div>
    );
}