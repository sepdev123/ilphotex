import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { HiArrowLeft, HiPlus, HiTrash, HiTruck } from 'react-icons/hi2';
import StatusBadge from '../../components/ui/StatusBadge';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';

const blankPassenger = { name: '', phone: '', destination: '' };
const blankBooking = { pickup_location: '', destination: '', scheduled_at: '', cargo_details: '', passengers: [{ ...blankPassenger }] };

export default function TransportBooking() {
  const { user } = useAuth();
  const [form, setForm] = useState(blankBooking);
  const [contact, setContact] = useState({ email: user?.email || '', phone: user?.phone || '' });
  const [bookings, setBookings] = useState([]);
  const [message, setMessage] = useState('');

  const loadBookings = () => api.get('/transport/mine').then((response) => setBookings(response.data.bookings)).catch(() => setMessage('Unable to load your transport bookings.'));
  useEffect(() => {
    loadBookings();
    api.get('/customers/profile')
      .then((response) => setContact({ email: response.data.customer.email || '', phone: response.data.customer.phone || '' }))
      .catch(() => setMessage('Please enter your email and phone number before creating the booking.'));
  }, []);

  const updatePassenger = (index, field, value) => setForm({ ...form, passengers: form.passengers.map((passenger, passengerIndex) => passengerIndex === index ? { ...passenger, [field]: value } : passenger) });
  const submit = async (event) => {
    event.preventDefault();
    if (!contact.email.trim() || !contact.phone.trim()) {
      setMessage('Please enter your email and phone number before creating the booking.');
      return;
    }
    if (form.passengers.some((passenger) => (passenger.name.trim() || passenger.phone.trim() || passenger.destination.trim()) && (!passenger.name.trim() || !passenger.phone.trim()))) {
      setMessage('Please enter a name and phone number for every passenger.');
      return;
    }
    try {
      const response = await api.post('/transport/bookings', { ...form, customer_email: contact.email, customer_phone: contact.phone });
      setForm(blankBooking);
      setMessage(`Booking ${response.data.bookingNumber} created. Check ${user.email} for confirmation and pricing updates.`);
      loadBookings();
    } catch (error) { setMessage(error.response?.data?.message || 'Unable to create booking.'); }
  };
  const connect = async (bookingId) => {
    try { await api.patch(`/transport/bookings/${bookingId}/connect`); setMessage('Connection request sent to ILPHOTEX team.'); loadBookings(); } catch (error) { setMessage(error.response?.data?.message || 'Unable to connect with the team.'); }
  };

  return <div className="min-h-screen bg-[#F5F7FB] px-4 py-8 sm:px-6 lg:px-10"><div className="mx-auto max-w-6xl"><Link to="/portal" className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-[#0879C9]"><HiArrowLeft size={17} /> Customer Portal</Link><div className="mb-8 flex items-start gap-4"><div className="grid h-12 w-12 place-items-center rounded-xl bg-[#173A9B] text-white"><HiTruck size={25} /></div><div><h1 className="text-2xl font-bold text-[#172033]">Transport booking</h1><p className="mt-1 text-[#64748B]">Request transport, add everyone travelling, and receive your price by email.</p></div></div>{message && <p className="mb-5 rounded-lg bg-blue-50 px-4 py-3 text-sm text-[#173A9B]">{message}</p>}
    <form onSubmit={submit} className="mb-10 rounded-xl border border-[#E2E8F0] bg-white p-6"><h2 className="mb-5 text-lg font-bold text-[#172033]">Create booking</h2><div className="mb-5 grid gap-4 sm:grid-cols-2"><label className="text-sm font-medium text-[#172033]">Email<input value={user?.email || ''} readOnly className="input mt-1 bg-[#F5F7FB]" /></label><label className="text-sm font-medium text-[#172033]">Phone<input value={user?.phone || ''} readOnly className="input mt-1 bg-[#F5F7FB]" /></label></div><div className="grid gap-4 sm:grid-cols-2"><label className="text-sm font-medium text-[#172033]">Pickup location<input value={form.pickup_location} onChange={(e) => setForm({ ...form, pickup_location: e.target.value })} required className="input mt-1" placeholder="Where should we pick you up?" /></label><label className="text-sm font-medium text-[#172033]">Destination<input value={form.destination} onChange={(e) => setForm({ ...form, destination: e.target.value })} required className="input mt-1" placeholder="Where are you going?" /></label><label className="text-sm font-medium text-[#172033]">Travel date and time<input type="datetime-local" value={form.scheduled_at} onChange={(e) => setForm({ ...form, scheduled_at: e.target.value })} className="input mt-1" /></label><label className="text-sm font-medium text-[#172033]">About your need<textarea value={form.cargo_details} onChange={(e) => setForm({ ...form, cargo_details: e.target.value })} rows="2" className="input mt-1" placeholder="Tell us about your transport need" /></label></div><div className="mt-7 border-t border-[#E2E8F0] pt-5"><div className="mb-4 flex items-center justify-between gap-3"><div><h3 className="font-semibold text-[#172033]">People travelling</h3><p className="mt-1 text-sm text-[#64748B]">Add every passenger name and phone number.</p></div><button type="button" onClick={() => setForm({ ...form, passengers: [...form.passengers, { ...blankPassenger }] })} className="inline-flex items-center gap-1 rounded-lg border border-[#173A9B] px-3 py-2 text-sm font-semibold text-[#173A9B]"><HiPlus size={17} /> Add person</button></div><div className="space-y-3">{form.passengers.map((passenger, index) => <div key={index} className="grid gap-3 sm:grid-cols-[1fr_1fr_auto]"><input value={passenger.name} onChange={(e) => updatePassenger(index, 'name', e.target.value)} required placeholder={`Passenger ${index + 1} name`} className="input" /><input type="tel" value={passenger.phone} onChange={(e) => updatePassenger(index, 'phone', e.target.value)} required placeholder="Phone number" className="input" /><button type="button" aria-label="Remove passenger" disabled={form.passengers.length === 1} onClick={() => setForm({ ...form, passengers: form.passengers.filter((_, passengerIndex) => passengerIndex !== index) })} className="grid h-11 w-11 place-items-center rounded-lg border border-red-200 text-red-600 disabled:opacity-30"><HiTrash size={18} /></button></div>)}</div></div><button className="action mt-7">Create booking</button></form>
    <section><h2 className="mb-4 text-lg font-bold text-[#172033]">My transport bookings</h2><div className="space-y-4">{bookings.map((booking) => <article key={booking.id} className="rounded-xl border border-[#E2E8F0] bg-white p-5"><div className="flex flex-wrap items-start justify-between gap-3"><div><p className="font-semibold text-[#173A9B]">{booking.booking_number}</p><p className="mt-1 text-sm text-[#172033]">{booking.pickup_location} to {booking.destination}</p><p className="mt-1 text-xs text-[#64748B]">{booking.scheduled_at ? new Date(booking.scheduled_at).toLocaleString() : 'Date not scheduled'} · {booking.passengers || 0} passenger(s)</p></div><StatusBadge status={booking.status} /></div>{booking.quoted_amount !== null && booking.quoted_amount !== undefined && <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg bg-[#F5F7FB] p-4"><div><p className="text-xs uppercase text-[#64748B]">Transport price</p><p className="text-xl font-bold text-[#12004A]">{Number(booking.quoted_amount).toLocaleString()} RWF</p></div>{!booking.customer_connected && <button type="button" onClick={() => connect(booking.id)} className="action">Allow connect</button>}{booking.customer_connected && <span className="text-sm font-semibold text-[#16A34A]">Connection requested</span>}</div>}{booking.passenger_list?.length > 0 && <div className="mt-4 grid gap-2 sm:grid-cols-2">{booking.passenger_list.map((passenger) => <div key={passenger.id} className="flex justify-between rounded-lg border border-[#E2E8F0] px-3 py-2 text-sm"><span>{passenger.passenger_name}</span><span className="text-[#64748B]">{passenger.attendance}</span></div>)}</div>}</article>)}{!bookings.length && <div className="rounded-xl border border-dashed border-[#CBD5E1] bg-white p-10 text-center text-sm text-[#64748B]">No transport bookings yet.</div>}</div></section></div></div>;
}
