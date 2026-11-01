import { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { HiArrowLeft, HiCheckCircle, HiCreditCard, HiMapPin, HiMinus, HiPlus, HiShoppingCart, HiTrash, HiTruck, HiUser } from 'react-icons/hi2';
import { useAuth } from '../../../context/AuthContext';

const formatPrice = (value) => `RWF ${Number(value || 0).toLocaleString()}`;

export default function Checkout() {
    const { isAuthenticated, isAdmin, loading, user } = useAuth();
    const navigate = useNavigate();
    const [cartItems, setCartItems] = useState([]);
    const [includeVat, setIncludeVat] = useState(false);
    const [step, setStep] = useState(1);
    const [placed, setPlaced] = useState(false);
    const [contact, setContact] = useState({ name: user?.name || '', email: user?.email || '', phone: user?.phone || '' });
    const [delivery, setDelivery] = useState({ country: 'Rwanda', location: '', method: '', province: '', district: '', sector: '', cell: '' });
    const [locating, setLocating] = useState(false);
    const [locationMessage, setLocationMessage] = useState('');
    const [paymentMethod, setPaymentMethod] = useState('Mobile Money');

    useEffect(() => {
        try {
            setCartItems(JSON.parse(localStorage.getItem('market_cart') || '[]'));
        } catch {
            setCartItems([]);
        }
    }, []);

    useEffect(() => {
        setContact((current) => ({ ...current, name: user?.name || current.name, email: user?.email || current.email, phone: user?.phone || current.phone }));
    }, [user]);

    const updateCart = (nextCart) => {
        setCartItems(nextCart);
        localStorage.setItem('market_cart', JSON.stringify(nextCart));
        window.dispatchEvent(new Event('market-cart-updated'));
    };

    const updateQuantity = (id, quantity) => {
        updateCart(quantity < 1
            ? cartItems.filter((item) => item.id !== id)
            : cartItems.map((item) => item.id === id ? { ...item, quantity } : item));
    };

    const setCurrentLocation = () => {
        if (!navigator.geolocation) {
            setLocationMessage('Location is not supported by this browser.');
            return;
        }

        setLocating(true);
        setLocationMessage('Finding your current location...');
        navigator.geolocation.getCurrentPosition(async ({ coords }) => {
            try {
                const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${coords.latitude}&lon=${coords.longitude}&zoom=18&addressdetails=1`, { headers: { Accept: 'application/json' } });
                const result = await response.json();
                const address = result.address || {};
                setDelivery((current) => ({
                    ...current,
                    location: `${coords.latitude.toFixed(6)}, ${coords.longitude.toFixed(6)}`,
                    province: address.state || address.province || current.province,
                    district: address.county || address.state_district || current.district,
                    sector: address.city_district || address.suburb || address.city || address.town || current.sector,
                    cell: address.village || address.neighbourhood || current.cell,
                }));
                setLocationMessage('Location found. Review the administrative details below.');
            } catch {
                setLocationMessage('Location found, but administrative details could not be loaded. Please complete them manually.');
            } finally {
                setLocating(false);
            }
        }, () => {
            setLocating(false);
            setLocationMessage('We could not access your location. Allow location permission or enter the details manually.');
        }, { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 });
    };

    const subtotal = useMemo(() => cartItems.reduce((total, item) => total + Number(item.price || 0) * item.quantity, 0), [cartItems]);
    const vat = includeVat ? subtotal * 0.18 : 0;
    const total = subtotal + vat;

    if (loading) return <div className="min-h-screen grid place-items-center bg-[#F5F7FB]">Loading...</div>;
    if (!isAuthenticated || isAdmin) return <Navigate to="/login" replace />;

    const steps = ['Contact', 'Delivery', 'Payment', 'Review'];
    const continueStep = () => setStep((current) => Math.min(4, current + 1));

    return (
        <div className="min-h-screen bg-[#eef7ff] px-4 py-6 text-[#172033] md:px-8">
            <div className="mx-auto max-w-7xl">
                <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <Link to="/portal/our-market" className="inline-flex items-center gap-2 text-sm font-bold text-[#0d6ecf] hover:underline"><HiArrowLeft size={17} /> Back to cart</Link>
                        <div className="mt-4 flex items-center gap-3"><HiShoppingCart className="text-[#0d6ecf]" size={32} /><h1 className="text-3xl font-black">Checkout</h1></div>
                        <p className="mt-2 text-slate-500">{cartItems.length} item{cartItems.length === 1 ? '' : 's'} · Signed in · Secure payment</p>
                    </div>
                </div>

                <div className="mb-7 grid grid-cols-2 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-blue-100 md:grid-cols-4">
                    {steps.map((label, index) => <button type="button" key={label} onClick={() => index + 1 <= step && setStep(index + 1)} className={`flex items-center justify-center gap-2 border-r border-blue-100 px-3 py-5 text-sm font-bold ${step === index + 1 ? 'bg-[#edf6ff] text-[#0d6ecf]' : step > index + 1 ? 'bg-green-50 text-green-600' : 'text-slate-500'}`}><span className="grid h-7 w-7 place-items-center rounded-full bg-current/10">{step > index + 1 ? <HiCheckCircle size={20} /> : index + 1}</span>{label}</button>)}
                </div>

                <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
                    <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-blue-100">
                        {step === 1 && <div><div className="mb-6 flex items-center gap-3"><HiUser className="text-[#0d6ecf]" size={25} /><h2 className="text-2xl font-black">Contact Information</h2></div><div className="mb-6 rounded-xl border border-blue-100 bg-[#edf6ff] p-5"><p className="font-black">{user?.name || 'Customer'}</p><p className="mt-1 text-sm text-slate-500">Signed in · details pre-filled</p></div><div className="grid gap-5"><label className="font-bold">Full Name<input value={contact.name} onChange={(event) => setContact({ ...contact, name: event.target.value })} className="mt-2 w-full rounded-xl border border-blue-200 px-4 py-3 font-normal outline-none focus:border-[#0d6ecf]" /></label><label className="font-bold">Email Address<input type="email" value={contact.email} onChange={(event) => setContact({ ...contact, email: event.target.value })} className="mt-2 w-full rounded-xl border border-blue-200 px-4 py-3 font-normal outline-none focus:border-[#0d6ecf]" /></label><label className="font-bold">Phone Number<input value={contact.phone} onChange={(event) => setContact({ ...contact, phone: event.target.value })} required className="mt-2 w-full rounded-xl border border-blue-200 px-4 py-3 font-normal outline-none focus:border-[#0d6ecf]" /></label></div></div>}
                        {step === 2 && <div><div className="mb-6 flex items-center gap-3"><HiTruck className="text-[#0d6ecf]" size={25} /><h2 className="text-2xl font-black">Fulfillment</h2></div><div className="rounded-2xl border-2 border-[#d8e3f0] bg-[#f8fbff] p-5"><div className="flex flex-wrap items-start justify-between gap-4"><div><h3 className="flex items-center gap-2 text-xl font-black"><HiMapPin className="text-[#2165bb]" size={22} /> CURRENT LOCATION</h3><p className="mt-2 text-slate-500">Use your device location, then review the administrative details.</p></div><button type="button" onClick={setCurrentLocation} disabled={locating} className="inline-flex items-center gap-2 rounded-xl bg-[#2165bb] px-5 py-3 font-bold text-white shadow-md disabled:opacity-60"><HiMapPin size={19} /> {locating ? 'Finding location...' : 'Set Current Location'}</button></div><div className="mt-5 grid gap-4 sm:grid-cols-2"><input value={delivery.province} onChange={(event) => setDelivery({ ...delivery, province: event.target.value })} placeholder="Province" className="rounded-xl border-2 border-[#d8e3f0] px-5 py-4 text-lg outline-none focus:border-[#2165bb]" /><input value={delivery.district} onChange={(event) => setDelivery({ ...delivery, district: event.target.value })} placeholder="District" className="rounded-xl border-2 border-[#d8e3f0] px-5 py-4 text-lg outline-none focus:border-[#2165bb]" /><input value={delivery.sector} onChange={(event) => setDelivery({ ...delivery, sector: event.target.value })} placeholder="Sector" className="rounded-xl border-2 border-[#d8e3f0] px-5 py-4 text-lg outline-none focus:border-[#2165bb]" /><input value={delivery.cell} onChange={(event) => setDelivery({ ...delivery, cell: event.target.value })} placeholder="Cell" className="rounded-xl border-2 border-[#d8e3f0] px-5 py-4 text-lg outline-none focus:border-[#2165bb]" /></div>{locationMessage && <p className="mt-3 text-sm font-semibold text-[#2165bb]">{locationMessage}</p>}<div className="mt-4 grid gap-4 sm:grid-cols-2"><label className="font-bold">Country<select value={delivery.country} onChange={(event) => setDelivery({ ...delivery, country: event.target.value })} className="mt-2 w-full rounded-xl border border-blue-200 px-4 py-3 font-normal"><option>Rwanda</option><option>Uganda</option><option>Kenya</option></select></label><label className="font-bold">Location coordinates<input value={delivery.location} onChange={(event) => setDelivery({ ...delivery, location: event.target.value })} placeholder="Kigali, Gasabo..." className="mt-2 w-full rounded-xl border border-blue-200 px-4 py-3 font-normal outline-none" /></label></div></div><div className="mt-5 rounded-xl border-2 border-orange-200 bg-orange-50 p-5"><h3 className="text-xl font-black">How do you want to receive your order?</h3><p className="mt-2 text-slate-500">Rates and options update from the zone that matches your address.</p><select value={delivery.method} onChange={(event) => setDelivery({ ...delivery, method: event.target.value })} className="mt-4 w-full rounded-xl border border-orange-200 bg-white px-4 py-3"><option value="">Choose delivery method</option><option value="kigali">Kigali delivery · 2 hours</option><option value="pickup">Pick up from ILPHOTEX</option></select></div></div>}
                        {step === 3 && <div><div className="mb-6 flex items-center gap-3"><HiCreditCard className="text-[#0d6ecf]" size={25} /><h2 className="text-2xl font-black">Payment</h2></div><p className="mb-5 text-slate-500">Choose how you want to pay. Our team will confirm the payment details.</p><div className="grid gap-3 sm:grid-cols-2">{['Mobile Money', 'Cash', 'Bank transfer', 'Visa / Card'].map((method) => <button type="button" key={method} onClick={() => setPaymentMethod(method)} className={`rounded-xl border-2 p-5 text-left font-black ${paymentMethod === method ? 'border-[#0d6ecf] bg-[#edf6ff] text-[#0d6ecf]' : 'border-blue-100'}`}>{method}<span className="mt-2 block text-xs font-normal text-slate-500">Available at checkout confirmation</span></button>)}</div></div>}
                        {step === 4 && <div><div className="mb-6 flex items-center gap-3"><HiCheckCircle className="text-green-600" size={25} /><h2 className="text-2xl font-black">Review your order</h2></div><div className="space-y-3 rounded-xl bg-[#f8fbff] p-5"><p><strong>Contact:</strong> {contact.name} · {contact.phone}</p><p><strong>Delivery:</strong> {delivery.location || 'To be confirmed'} · {delivery.method || 'To be confirmed'}</p><p><strong>Payment:</strong> {paymentMethod}</p></div><button type="button" onClick={() => setPlaced(true)} className="mt-6 w-full rounded-xl bg-[#0d6ecf] px-5 py-4 text-lg font-black text-white">Place Order Request</button>{placed && <p className="mt-4 rounded-xl bg-green-50 p-4 font-semibold text-green-700">Order request received. Our team will contact you to confirm delivery and payment.</p>}</div>}
                        {step < 4 && <button type="button" onClick={continueStep} className="mt-8 w-full rounded-xl bg-[#0d8de0] px-5 py-4 text-lg font-black text-white shadow-lg">Continue →</button>}
                        {step > 1 && <button type="button" onClick={() => setStep((current) => current - 1)} className="mt-3 w-full rounded-xl border-2 border-[#0d6ecf] px-5 py-3 font-bold text-[#0d6ecf]">← Back</button>}
                    </section>

                    <aside className="h-fit rounded-2xl border-t-4 border-[#0d6ecf] bg-white p-6 shadow-sm ring-1 ring-blue-100"><h2 className="text-xl font-black">Basket Totals</h2><div className="mt-5 space-y-3 border-b border-blue-100 pb-5">{cartItems.map((item) => <div key={item.id} className="flex items-center justify-between gap-3 text-sm"><span className="truncate">{item.name} × {item.quantity}</span><strong>{formatPrice(Number(item.price || 0) * item.quantity)}</strong></div>)}</div><div className="mt-5 flex items-center justify-between text-slate-500"><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div><label className="mt-4 flex items-center justify-between rounded-xl bg-[#f8fbff] p-3 text-sm font-bold"><span>Include VAT (18%)</span><input type="checkbox" checked={includeVat} onChange={(event) => setIncludeVat(event.target.checked)} className="h-5 w-5 accent-[#0d6ecf]" /></label>{includeVat && <div className="mt-4 flex items-center justify-between text-slate-500"><span>VAT</span><strong>{formatPrice(vat)}</strong></div>}<div className="mt-4 flex items-center justify-between rounded-xl bg-[#edf6ff] p-4"><span className="font-bold">Total ({includeVat ? 'incl.' : 'excl.'} VAT)</span><strong className="text-2xl font-black text-[#0d6ecf]">{formatPrice(total)}</strong></div><p className="mt-5 text-xs leading-5 text-slate-500">🔒 Secure SSL checkout · 2-hour Kigali delivery · 7-day easy returns</p></aside>
                </div>
            </div>
        </div>
    );
}
