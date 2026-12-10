import { useEffect, useState } from 'react';
import { HiEye, HiTruck, HiUser, HiMapPin, HiPlus } from 'react-icons/hi2';
import StatusBadge from '../../components/ui/StatusBadge';
import api from '../../utils/api';
import RecordViewer from '../../components/ui/RecordViewer';
import MetricCard from '../../components/ui/MetricCard';
import TransportPricing from './TransportPricing';
import TransportAttendance from './TransportAttendance';

const emptyData = { vehicles: [], drivers: [], bookings: [], deliveries: [] };
const initialVehicle = { plate_number: '', type: '', capacity: '', status: 'available' };
const initialDriver = { name: '', phone: '', vehicle_id: '', status: 'available' };
const initialBooking = { pickup_location: '', destination: '', scheduled_at: '', passengers: '', cargo_details: '' };

function Field({ label, children }) {
  return <label className="block text-sm font-medium text-[#172033]">{label}<span className="mt-1 block">{children}</span></label>;
}

export default function Transport({ initialTab = 'bookings' }) {
  const [data, setData] = useState(emptyData);
  const [tab, setTab] = useState(initialTab);
  const [vehicle, setVehicle] = useState(initialVehicle);
  const [driver, setDriver] = useState(initialDriver);
  const [booking, setBooking] = useState(initialBooking);
  const [message, setMessage] = useState('');
  const [selectedRecord, setSelectedRecord] = useState(null);

  const loadData = () => api.get('/transport').then((response) => setData(response.data)).catch((error) => setMessage(error.response?.status === 403 ? 'Admin access is required to manage transport records.' : 'Unable to load transport records.'));
  useEffect(() => { loadData(); }, []);

  const submit = async (event, endpoint, payload, reset) => {
    event.preventDefault();
    try {
      await api.post(`/transport/${endpoint}`, payload);
      reset();
      setMessage('Record saved successfully.');
      loadData();
    } catch (error) {
      setMessage(error.response?.data?.message || 'Unable to save record.');
    }
  };

  const updateBooking = async (id, status, vehicleId, driverId) => {
    try { await api.patch(`/transport/bookings/${id}`, { status, vehicle_id: vehicleId, driver_id: driverId }); loadData(); } catch { setMessage('Unable to update booking.'); }
  };

  const updatePrice = async (id, value) => {
    try { await api.patch(`/transport/bookings/${id}/price`, { quoted_amount: value }); setMessage('Transport price saved.'); loadData(); } catch (error) { setMessage(error.response?.data?.message || 'Unable to save price.'); }
  };

  const updateDelivery = async (id, status) => {
    try { await api.patch(`/transport/deliveries/${id}`, { status }); loadData(); } catch { setMessage('Unable to update delivery.'); }
  };

  const viewRecord = (record, title, type) => setSelectedRecord({ record, title, type });

  const tabs = [
    { id: 'bookings', label: 'Transport bookings', icon: HiMapPin },
    { id: 'vehicles', label: 'Vehicles', icon: HiTruck },
    { id: 'drivers', label: 'Drivers', icon: HiUser },
    { id: 'deliveries', label: 'Deliveries', icon: HiTruck },
  ];

  return <div className="p-6 lg:p-8">
    <div className="mb-8 flex flex-wrap items-start justify-between gap-4"><div><p className="text-sm font-semibold uppercase tracking-wide text-[#0879C9]">Operations</p><h1 className="mt-1 text-2xl font-bold text-[#172033]">Transport Management</h1><p className="mt-1 text-[#64748B]">Manage vehicles, drivers, bookings, assignments and deliveries.</p></div>{message && <p className="rounded-lg bg-blue-50 px-4 py-3 text-sm text-[#173A9B]">{message}</p>}</div>
    <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">{[
      { label: 'Vehicles', value: data.vehicles.length, tone: 'navy', icon: HiTruck },
      { label: 'Drivers', value: data.drivers.length, tone: 'blue', icon: HiUser },
      { label: 'Bookings', value: data.bookings.length, tone: 'amber', icon: HiMapPin },
      { label: 'Deliveries', value: data.deliveries.length, tone: 'green', icon: HiTruck },
    ].map((item) => <MetricCard key={item.label} {...item} />)}</div>
    <div className="mb-6"><TransportPricing bookings={data.bookings} onSaved={loadData} /></div>
    <div className="mb-6"><TransportAttendance bookings={data.bookings} onSaved={loadData} /></div>
    <div className="mb-6 flex gap-2 overflow-x-auto border-b border-[#E2E8F0] pb-2">{tabs.map(({ id, label, icon: Icon }) => <button key={id} onClick={() => setTab(id)} className={`flex shrink-0 items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium ${tab === id ? 'bg-[#173A9B] text-white' : 'text-[#64748B] hover:bg-white'}`}><Icon size={18} />{label}</button>)}</div>

    {tab === 'vehicles' && <section className="grid gap-6 lg:grid-cols-[320px_1fr]"><form onSubmit={(event) => submit(event, 'vehicles', vehicle, () => setVehicle(initialVehicle))} className="rounded-xl border border-[#E2E8F0] bg-white p-5"><h2 className="mb-4 font-bold text-[#172033]">Register vehicle</h2><div className="space-y-4"><Field label="Plate number"><input value={vehicle.plate_number} onChange={(e) => setVehicle({ ...vehicle, plate_number: e.target.value })} required placeholder="RAB 123 A" className="input" /></Field><Field label="Vehicle type"><input value={vehicle.type} onChange={(e) => setVehicle({ ...vehicle, type: e.target.value })} required placeholder="Bus, car or truck" className="input" /></Field><Field label="Capacity"><input type="number" min="1" value={vehicle.capacity} onChange={(e) => setVehicle({ ...vehicle, capacity: e.target.value })} placeholder="Passengers" className="input" /></Field><button className="action"><HiPlus size={18} /> Add vehicle</button></div></form><RecordTable headers={['Plate number', 'Type', 'Capacity', 'Status']} rows={data.vehicles.map((item) => [item.plate_number, item.type, item.capacity || '-', <StatusBadge key={item.id} status={item.status} />])} records={data.vehicles} onView={(record) => viewRecord(record, 'Vehicle record', 'vehicle')} empty="No vehicles registered yet." /></section>}

    {tab === 'drivers' && <section className="grid gap-6 lg:grid-cols-[320px_1fr]"><form onSubmit={(event) => submit(event, 'drivers', driver, () => setDriver(initialDriver))} className="rounded-xl border border-[#E2E8F0] bg-white p-5"><h2 className="mb-4 font-bold text-[#172033]">Add driver</h2><div className="space-y-4"><Field label="Driver name"><input value={driver.name} onChange={(e) => setDriver({ ...driver, name: e.target.value })} required placeholder="Full name" className="input" /></Field><Field label="Phone"><input type="tel" value={driver.phone} onChange={(e) => setDriver({ ...driver, phone: e.target.value })} placeholder="078..." className="input" /></Field><Field label="Assign vehicle"><select value={driver.vehicle_id} onChange={(e) => setDriver({ ...driver, vehicle_id: e.target.value })} className="input"><option value="">Unassigned</option>{data.vehicles.map((item) => <option key={item.id} value={item.id}>{item.plate_number} · {item.type}</option>)}</select></Field><button className="action"><HiPlus size={18} /> Add driver</button></div></form><RecordTable headers={['Name', 'Phone', 'Vehicle', 'Status']} rows={data.drivers.map((item) => [item.name, item.phone || '-', item.plate_number || 'Unassigned', <StatusBadge key={item.id} status={item.status} />])} records={data.drivers} onView={(record) => viewRecord(record, 'Driver record', 'driver')} empty="No drivers registered yet." /></section>}

    {tab === 'bookings' && <section className="space-y-6">
      <form onSubmit={(event) => submit(event, 'bookings', booking, () => setBooking(initialBooking))} className="rounded-xl border border-[#E2E8F0] bg-white p-5">
        <h2 className="mb-4 font-bold text-[#172033]">Create transport booking</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          <Field label="Pickup"><input value={booking.pickup_location} onChange={(e) => setBooking({ ...booking, pickup_location: e.target.value })} required placeholder="Pickup location" className="input" /></Field>
          <Field label="Destination"><input value={booking.destination} onChange={(e) => setBooking({ ...booking, destination: e.target.value })} required placeholder="Destination" className="input" /></Field>
          <Field label="Date & time"><input type="datetime-local" value={booking.scheduled_at} onChange={(e) => setBooking({ ...booking, scheduled_at: e.target.value })} className="input" /></Field>
          <Field label="Passengers"><input type="number" min="1" value={booking.passengers} onChange={(e) => setBooking({ ...booking, passengers: e.target.value })} className="input" /></Field>
          <Field label="Cargo details"><input value={booking.cargo_details} onChange={(e) => setBooking({ ...booking, cargo_details: e.target.value })} placeholder="Optional cargo" className="input" /></Field>
        </div>
        <button className="action mt-5"><HiPlus size={18} /> Create booking</button>
      </form>
      <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] bg-white">
        <table className="w-full text-left">
          <thead className="bg-[#F5F7FB] text-xs uppercase"><tr>{['Booking', 'Route', 'Schedule', 'Assignment', 'Status', 'Action'].map((head) => <th key={head} className="px-5 py-4">{head}</th>)}</tr></thead>
          <tbody className="divide-y divide-[#E2E8F0]">
            {data.bookings.map((item) => <tr key={item.id}>
              <td className="px-5 py-4 text-sm font-semibold text-[#173A9B]">{item.booking_number}</td>
              <td className="px-5 py-4 text-sm"><span className="block">{item.pickup_location}</span><span className="text-[#64748B]">to {item.destination}</span></td>
              <td className="px-5 py-4 text-sm text-[#64748B]">{item.scheduled_at ? new Date(item.scheduled_at).toLocaleString() : 'Not scheduled'}</td>
              <td className="min-w-64 px-5 py-4"><div className="grid gap-2"><select value={item.vehicle_id || ''} onChange={(e) => updateBooking(item.id, item.status, e.target.value, item.driver_id)} className="input py-2"><option value="">Assign vehicle</option>{data.vehicles.map((vehicleItem) => <option key={vehicleItem.id} value={vehicleItem.id}>{vehicleItem.plate_number}</option>)}</select><select value={item.driver_id || ''} onChange={(e) => updateBooking(item.id, item.status, item.vehicle_id, e.target.value)} className="input py-2"><option value="">Assign driver</option>{data.drivers.map((driverItem) => <option key={driverItem.id} value={driverItem.id}>{driverItem.name}</option>)}</select></div></td>
              <td className="px-5 py-4"><select value={item.status} onChange={(e) => updateBooking(item.id, e.target.value, item.vehicle_id, item.driver_id)} className="input py-2"><option value="requested">Requested</option><option value="confirmed">Confirmed</option><option value="assigned">Assigned</option><option value="on_trip">On Trip</option><option value="completed">Completed</option><option value="cancelled">Cancelled</option></select></td>
              <td className="px-5 py-4"><button type="button" onClick={() => viewRecord(item, 'Transport booking', 'transport-booking')} title="View booking" aria-label={`View booking ${item.booking_number}`} className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#D6E1EF] text-[#1554A6] transition hover:bg-[#EAF5FF]"><HiEye size={18} /></button></td>
            </tr>)}
            {!data.bookings.length && <tr><td colSpan="6" className="px-5 py-12 text-center text-sm text-[#64748B]">No transport bookings yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </section>}

    {tab === 'deliveries' && <section className="space-y-4"><div className="rounded-xl border border-[#E2E8F0] bg-white p-5"><h2 className="font-bold text-[#172033]">Delivery tracking</h2><p className="mt-1 text-sm text-[#64748B]">Update delivery status and keep proof of delivery references.</p></div><div className="overflow-x-auto rounded-xl border border-[#E2E8F0] bg-white"><table className="w-full text-left"><thead className="bg-[#F5F7FB] text-xs uppercase"><tr>{['Delivery', 'Sender / receiver', 'Pickup / drop-off', 'Status', 'Action'].map((head) => <th key={head} className="px-5 py-4">{head}</th>)}</tr></thead><tbody className="divide-y divide-[#E2E8F0]">{data.deliveries.map((item) => <tr key={item.id}><td className="px-5 py-4 text-sm font-semibold text-[#173A9B]">{item.delivery_number}</td><td className="px-5 py-4 text-sm">{item.sender || '-'}<span className="block text-[#64748B]">{item.receiver || '-'}</span></td><td className="px-5 py-4 text-sm">{item.pickup_address || '-'}<span className="block text-[#64748B]">{item.dropoff_address || '-'}</span></td><td className="px-5 py-4"><select value={item.status} onChange={(e) => updateDelivery(item.id, e.target.value)} className="input py-2"><option value="pending">Pending</option><option value="dispatched">Dispatched</option><option value="delivered">Delivered</option><option value="cancelled">Cancelled</option></select></td><td className="px-5 py-4"><button type="button" onClick={() => viewRecord(item, 'Delivery record', 'delivery')} title="View delivery" aria-label={`View delivery ${item.delivery_number}`} className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#D6E1EF] text-[#1554A6] transition hover:bg-[#EAF5FF]"><HiEye size={18} /></button></td></tr>)}{!data.deliveries.length && <tr><td colSpan="5" className="px-5 py-12 text-center text-sm text-[#64748B]">No deliveries yet.</td></tr>}</tbody></table></div></section>}
    {selectedRecord && <RecordViewer {...selectedRecord} onClose={() => setSelectedRecord(null)} />}
  </div>;
}

function RecordTable({ headers, rows, empty, records, onView }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] bg-white">
      <table className="w-full text-left">
        <thead className="bg-[#F5F7FB] text-xs uppercase"><tr>{headers.map((head) => <th key={head} className="px-5 py-4">{head}</th>)}{onView && <th className="px-5 py-4">Action</th>}</tr></thead>
        <tbody className="divide-y divide-[#E2E8F0]">
          {rows.map((row, index) => <tr key={records?.[index]?.id ?? index} className="hover:bg-[#F8FAFD]">{row.map((cell, cellIndex) => <td key={cellIndex} className="px-5 py-4 text-sm text-[#172033]">{cell}</td>)}{onView && <td className="px-5 py-4"><button type="button" onClick={() => onView(records[index])} title="View record" aria-label={`View ${records[index]?.id || 'record'}`} className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#D6E1EF] text-[#1554A6] transition hover:bg-[#EAF5FF]"><HiEye size={18} /></button></td>}</tr>)}
          {!rows.length && <tr><td colSpan={headers.length + (onView ? 1 : 0)} className="px-5 py-12 text-center text-sm text-[#64748B]">{empty}</td></tr>}
        </tbody>
      </table>
    </div>
  );
}
