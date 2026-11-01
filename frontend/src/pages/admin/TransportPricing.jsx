import { useState } from 'react';
import api from '../../utils/api';

export default function TransportPricing({ bookings, onSaved }) {
  const [bookingId, setBookingId] = useState('');
  const [amount, setAmount] = useState('');
  const [message, setMessage] = useState('');

  const savePrice = async (event) => {
    event.preventDefault();
    if (!bookingId || amount === '') return;
    try {
      await api.patch(`/transport/bookings/${bookingId}/price`, { quoted_amount: amount });
      setMessage('Price sent to the customer.');
      onSaved();
    } catch (error) {
      setMessage(error.response?.data?.message || 'Unable to save price.');
    }
  };

  return <form onSubmit={savePrice} className="rounded-xl border border-[#E2E8F0] bg-white p-5"><div className="flex flex-wrap items-end gap-4"><label className="min-w-64 flex-1 text-sm font-medium text-[#172033]">Select booking<select value={bookingId} onChange={(event) => setBookingId(event.target.value)} required className="input mt-1"><option value="">Choose booking</option>{bookings.map((booking) => <option key={booking.id} value={booking.id}>{booking.booking_number} · {booking.pickup_location} to {booking.destination}</option>)}</select></label><label className="w-48 text-sm font-medium text-[#172033]">Price (RWF)<input type="number" min="0" step="1" value={amount} onChange={(event) => setAmount(event.target.value)} required className="input mt-1" placeholder="e.g. 50000" /></label><button className="action">Send price</button></div>{message && <p className="mt-3 text-sm text-[#16A34A]">{message}</p>}</form>;
}
