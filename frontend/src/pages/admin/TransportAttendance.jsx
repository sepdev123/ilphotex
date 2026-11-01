import { useState } from 'react';
import api from '../../utils/api';

const attendanceOptions = [
  ['not_road', 'Not road'],
  ['still_road', 'Still road'],
  ['on_board', 'On board'],
  ['absent', 'Absent'],
];

export default function TransportAttendance({ bookings, onSaved }) {
  const [bookingId, setBookingId] = useState('');
  const [passengers, setPassengers] = useState([]);
  const [message, setMessage] = useState('');
  const [fareDrafts, setFareDrafts] = useState({});
  const booking = bookings.find((item) => String(item.id) === String(bookingId));

  const loadPassengers = async (id) => {
    try {
      const response = await api.get(`/transport/bookings/${id}/passengers`);
      setPassengers(response.data.passengers || []);
    } catch { setPassengers([]); }
  };

  const selectBooking = (event) => {
    setBookingId(event.target.value);
    loadPassengers(event.target.value);
  };

  const updateAttendance = async (passengerId, attendance, fareAmount) => {
    try {
      const fare = fareAmount === undefined ? fareDrafts[passengerId] : fareAmount;
      await api.patch(`/transport/bookings/${bookingId}/passengers/${passengerId}`, { attendance, fare_amount: fare });
      setPassengers((current) => current.map((passenger) => passenger.id === passengerId ? { ...passenger, attendance, fare_amount: fare } : passenger));
    } catch { setMessage('Unable to update attendance.'); }
  };

  const completeTransport = async () => {
    try {
      await api.patch(`/transport/bookings/${bookingId}`, { status: 'completed' });
      setMessage('Transport marked as Completed transport.');
      onSaved();
    } catch { setMessage('Unable to complete transport.'); }
  };

  const destinationGroups = passengers.filter((passenger) => passenger.attendance === 'still_road').reduce((groups, passenger) => { const destination = passenger.destination || 'Unknown destination'; groups[destination] = [...(groups[destination] || []), passenger]; return groups; }, {});
  return <section className="rounded-xl border border-[#E2E8F0] bg-white p-5"><div className="flex flex-wrap items-start justify-between gap-4"><div><h2 className="font-bold text-[#172033]">Passenger attendance</h2><p className="mt-1 text-sm text-[#64748B]">Track who is still on the road, on board or absent.</p></div>{message && <p className="text-sm text-[#16A34A]">{message}</p>}</div><div className="mt-4 grid gap-4 md:grid-cols-[1fr_auto]"><select value={bookingId} onChange={selectBooking} className="input"><option value="">Select booking</option>{bookings.map((item) => <option key={item.id} value={item.id}>{item.booking_number} · {item.destination}</option>)}</select><button type="button" disabled={!bookingId} onClick={completeTransport} className="action disabled:opacity-40">Get to home</button></div>{bookingId && <><div className="mt-5 space-y-2">{passengers.map((passenger) => <div key={passenger.id} className="grid items-center gap-3 rounded-lg border border-[#E2E8F0] p-3 lg:grid-cols-[1fr_1fr_130px_auto]"><div><p className="font-medium text-[#172033]">{passenger.passenger_name}</p><p className="text-xs text-[#64748B]">{passenger.passenger_phone}</p></div><p className="text-sm text-[#64748B]">{passenger.destination || 'No destination'}</p><input type="number" min="0" value={fareDrafts[passenger.id] ?? passenger.fare_amount ?? ''} onChange={(event) => setFareDrafts({ ...fareDrafts, [passenger.id]: event.target.value })} placeholder="Fare RWF" className="input py-2" /><div className="flex flex-wrap gap-2">{attendanceOptions.map(([value, label]) => <button type="button" key={value} onClick={() => updateAttendance(passenger.id, value)} className={`rounded-md px-3 py-1.5 text-xs font-semibold ${passenger.attendance === value ? 'bg-[#173A9B] text-white' : 'border border-[#E2E8F0] text-[#64748B]'}`}>{value === 'on_board' ? '✓ ' : value === 'absent' ? '✕ ' : ''}{label}</button>)}</div></div>)}</div><div className="mt-6 rounded-xl bg-[#F5F7FB] p-4"><h3 className="font-bold text-[#172033]">Still road by destination</h3><div className="mt-3 grid gap-3 md:grid-cols-2">{Object.entries(destinationGroups).map(([destination, group]) => <div key={destination} className="rounded-lg border border-[#E2E8F0] bg-white p-4"><div className="flex justify-between gap-3"><p className="font-semibold text-[#173A9B]">{destination}</p><span className="text-sm font-bold text-[#172033]">{group.length} people</span></div><p className="mt-2 text-sm text-[#64748B]">Total fares: <strong>{group.reduce((total, passenger) => total + Number(passenger.fare_amount || fareDrafts[passenger.id] || 0), 0).toLocaleString()} RWF</strong></p><p className="mt-2 text-xs text-[#64748B]">{group.map((passenger) => passenger.passenger_name).join(', ')}</p></div>)}{!Object.keys(destinationGroups).length && <p className="text-sm text-[#64748B]">No passengers are currently marked Still road.</p>}</div></div>{!passengers.length && <p className="mt-5 text-sm text-[#64748B]">No passengers have been added to this booking.</p>}</>}</section>;
}
