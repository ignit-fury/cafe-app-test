import React, { useState } from 'react';
import { Calendar, Users, Clock, Compass, HelpCircle, Check, Info, Award, MessageSquare } from 'lucide-react';
import { Table, Reservation, TableType } from '../types';

interface CustomerReservationProps {
  tables: Table[];
  onMakeReservation: (reservation: Omit<Reservation, 'id'>) => void;
  activeReservations: Reservation[];
}

export default function CustomerReservation({ tables, onMakeReservation, activeReservations }: CustomerReservationProps) {
  // Booking Form State
  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedDate, setSelectedDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });
  const [selectedTime, setSelectedTime] = useState('18:00');
  const [guestsCount, setGuestsCount] = useState(2);
  const [selectedTableId, setSelectedTableId] = useState<string | null>(null);
  const [specialRequests, setSpecialRequests] = useState('');

  // Confirmation Success State
  const [latestBooking, setLatestBooking] = useState<Reservation | null>(null);

  // Filter or verify occupied tables based on selectedDate and selectedTime (simulated client-side)
  const getTableStatus = (table: Table) => {
    // Check if there is an active reservation matching this table, date and time
    const isReserved = activeReservations.some(
      (res) => res.tableId === table.id && res.date === selectedDate && res.time === selectedTime && res.status !== 'cancelled'
    );
    return isReserved ? 'reserved' : table.status;
  };

  const handleTableClick = (table: Table) => {
    const status = getTableStatus(table);
    if (status === 'reserved' || status === 'occupied') return;
    setSelectedTableId(table.id);
    // Auto adjust guest count if selected table has less capacity, but don't force too small
    if (guestsCount > table.capacity) {
      setGuestsCount(table.capacity);
    }
  };

  const handleSubmitBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTableId) return;

    const chosenTable = tables.find((t) => t.id === selectedTableId);
    if (!chosenTable) return;

    const newRes: Omit<Reservation, 'id'> = {
      customerName,
      email,
      phone,
      date: selectedDate,
      time: selectedTime,
      guests: guestsCount,
      tableId: selectedTableId,
      tableName: chosenTable.name,
      status: 'confirmed',
      specialRequests: specialRequests || undefined,
    };

    onMakeReservation(newRes);

    // Create a temporary confirmation card
    const mockId = 'RES-' + Math.floor(1000 + Math.random() * 9000);
    setLatestBooking({
      id: mockId,
      ...newRes,
    });

    // Reset Form
    setCustomerName('');
    setEmail('');
    setPhone('');
    setSelectedTableId(null);
    setSpecialRequests('');
  };

  // Helper for Table Icons and Color Styling
  const getTableColorClass = (table: Table) => {
    const status = getTableStatus(table);
    const isSelected = selectedTableId === table.id;

    if (isSelected) {
      return 'bg-rose-800 text-white ring-4 ring-rose-200 border-rose-900 scale-105';
    }
    if (status === 'reserved' || status === 'occupied') {
      return 'bg-stone-200 border-stone-300 text-stone-400 cursor-not-allowed';
    }
    return 'bg-amber-50/70 border-amber-200 text-amber-900 hover:bg-amber-100 hover:border-amber-300 cursor-pointer';
  };

  const getTableTypeLabel = (type: TableType) => {
    switch (type) {
      case 'nook': return 'Cozy Nook';
      case 'window': return 'Window Side';
      case 'booth': return 'Family Booth';
      case 'garden': return 'Garden Terrace';
      case 'bar': return 'Bistro Bar';
    }
  };

  const timeSlots = [
    '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00'
  ];

  return (
    <div id="customer-reservation-section" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      
      {/* Title */}
      <div className="text-center md:text-left mb-8 border-b border-stone-200 pb-5">
        <h2 className="font-sans text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">
          Reserve Your Cozy Corner
        </h2>
        <p className="mt-2 text-sm text-stone-500">
          Pick your preferred date, select active seats live on our architectural floor plan, and let us prepare the perfect ambiance.
        </p>
      </div>

      {latestBooking ? (
        /* Booking Confirmation Voucher Card */
        <div className="mx-auto max-w-xl rounded-3xl bg-white border border-stone-200 shadow-xl overflow-hidden p-8 text-center space-y-6 animate-in fade-in zoom-in duration-300">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200">
            <Check className="h-6 w-6" />
          </div>

          <div className="space-y-1">
            <span className="text-xxs font-mono font-bold uppercase tracking-widest text-emerald-800">Booking Confirmed</span>
            <h3 className="font-sans text-2xl font-bold text-stone-900">Your Table is Ready!</h3>
            <p className="text-xs text-stone-500">A confirmation with access pass has been sent to {latestBooking.email}</p>
          </div>

          {/* Physical Voucher Mockup */}
          <div className="rounded-2xl border-2 border-dashed border-stone-200 bg-stone-50/50 p-6 text-left space-y-4">
            <div className="flex justify-between items-center border-b border-stone-200 pb-3">
              <div>
                <span className="block text-4xs font-mono uppercase tracking-widest text-stone-400">Pass Code</span>
                <span className="font-mono text-sm font-bold text-stone-800">{latestBooking.id}</span>
              </div>
              <div className="text-right">
                <span className="block text-4xs font-mono uppercase tracking-widest text-stone-400">Guest Name</span>
                <span className="font-sans text-sm font-bold text-stone-800">{latestBooking.customerName}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="block text-4xs font-mono uppercase tracking-widest text-stone-400">Date & Time</span>
                <span className="text-xs font-semibold text-stone-800">{latestBooking.date} at {latestBooking.time}</span>
              </div>
              <div>
                <span className="block text-4xs font-mono uppercase tracking-widest text-stone-400">Selected Area</span>
                <span className="text-xs font-semibold text-rose-900">{latestBooking.tableName}</span>
              </div>
              <div>
                <span className="block text-4xs font-mono uppercase tracking-widest text-stone-400">Party Size</span>
                <span className="text-xs font-semibold text-stone-800">{latestBooking.guests} Guests</span>
              </div>
              <div>
                <span className="block text-4xs font-mono uppercase tracking-widest text-stone-400">Status</span>
                <span className="inline-flex items-center rounded-full bg-emerald-100 px-2.5 py-0.5 text-4xs font-bold text-emerald-800 border border-emerald-200">
                  Confirmed
                </span>
              </div>
            </div>

            {latestBooking.specialRequests && (
              <div className="border-t border-stone-200 pt-3">
                <span className="block text-4xs font-mono uppercase tracking-widest text-stone-400">Special Notes</span>
                <p className="text-xxs text-stone-600 mt-0.5">{latestBooking.specialRequests}</p>
              </div>
            )}

            {/* Simulated QR Code for pass checking */}
            <div className="pt-4 flex flex-col items-center justify-center border-t border-stone-200">
              <div className="bg-white p-2.5 border border-stone-200 rounded-xl shadow-xs">
                <svg className="h-28 w-28 text-stone-900" viewBox="0 0 100 100" fill="currentColor">
                  {/* Outer Frame */}
                  <rect x="10" y="10" width="20" height="20" />
                  <rect x="12" y="12" width="16" height="16" fill="white" />
                  <rect x="15" y="15" width="10" height="10" />

                  <rect x="70" y="10" width="20" height="20" />
                  <rect x="72" y="12" width="16" height="16" fill="white" />
                  <rect x="75" y="15" width="10" height="10" />

                  <rect x="10" y="70" width="20" height="20" />
                  <rect x="12" y="72" width="16" height="16" fill="white" />
                  <rect x="15" y="75" width="10" height="10" />

                  {/* Random QR pixels */}
                  <rect x="40" y="20" width="8" height="8" />
                  <rect x="55" y="15" width="6" height="12" />
                  <rect x="40" y="45" width="12" height="12" />
                  <rect x="75" y="45" width="15" height="6" />
                  <rect x="15" y="40" width="10" height="15" />
                  <rect x="45" y="70" width="10" height="10" />
                  <rect x="65" y="75" width="12" height="12" />
                  <rect x="80" y="80" width="10" height="10" />
                  <rect x="55" y="55" width="8" height="8" />
                </svg>
              </div>
              <span className="block text-5xs font-mono uppercase tracking-widest text-stone-400 mt-2">Scan at Reception Desk</span>
            </div>

          </div>

          <button
            onClick={() => setLatestBooking(null)}
            className="w-full rounded-xl bg-stone-900 py-3 text-sm font-semibold text-white hover:bg-stone-800 transition-colors focus:outline-none cursor-pointer"
          >
            Book Another Table
          </button>
        </div>
      ) : (
        /* Seating Chart & Form Grid */
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          
          {/* LEFT PANEL: Interactive Seating floor plan map (7 Columns) */}
          <div className="lg:col-span-7 bg-white border border-stone-200 rounded-3xl p-6 shadow-xs text-left space-y-6">
            
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="font-sans text-lg font-bold text-stone-900">1. Select Café Spot</h3>
                <p className="text-xs text-stone-500">Pick a highlighted area below relative to our barista station.</p>
              </div>
              
              {/* Map Legend */}
              <div className="flex gap-3 text-3xs font-mono uppercase tracking-wider font-semibold">
                <div className="flex items-center gap-1">
                  <span className="h-3 w-3 rounded bg-amber-50 border border-amber-200"></span>
                  <span>Available</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="h-3 w-3 rounded bg-rose-800"></span>
                  <span>Selected</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="h-3 w-3 rounded bg-stone-200"></span>
                  <span>Occupied</span>
                </div>
              </div>
            </div>

            {/* Visual floor map container */}
            <div className="relative aspect-[4/3] w-full rounded-2xl bg-stone-100 border border-stone-200 overflow-hidden flex flex-col justify-between p-4">
              
              {/* Barista Counter Station (Anchor) */}
              <div className="w-1/2 mx-auto bg-stone-800/90 text-stone-200 rounded-b-xl py-2 px-4 text-center text-3xs font-mono uppercase tracking-widest font-bold shadow-md flex items-center justify-center gap-1.5 border border-stone-700">
                <Compass className="h-3.5 w-3.5 text-amber-400" />
                Barista & Brewing Counter
              </div>

              {/* Seating Layout Canvas */}
              <div className="flex-1 relative w-full my-4">
                {tables.map((table) => {
                  const status = getTableStatus(table);
                  const isSelected = selectedTableId === table.id;

                  return (
                    <button
                      key={table.id}
                      id={`seating-spot-${table.id}`}
                      type="button"
                      onClick={() => handleTableClick(table)}
                      disabled={status === 'reserved' || status === 'occupied'}
                      style={{ left: `${table.x}%`, top: `${table.y}%` }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 p-2.5 rounded-xl border font-sans text-center transition-all focus:outline-none flex flex-col items-center justify-center ${getTableColorClass(
                        table
                      )}`}
                    >
                      <span className="block text-2xs font-bold leading-tight">
                        T-{table.id.replace('t', '')}
                      </span>
                      <span className="block text-4xs opacity-75 mt-0.5">
                        {table.capacity}p
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Entrance Gate Indicator */}
              <div className="w-1/4 bg-stone-300 text-stone-600 rounded-t-lg py-1 px-3 text-center text-4xs font-mono uppercase tracking-wider font-semibold mx-auto border-t border-x border-stone-300">
                Entrance
              </div>
            </div>

            {/* Active Spot Info */}
            <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 flex gap-3.5">
              <Info className="h-5 w-5 text-stone-500 shrink-0" />
              <div>
                <h4 className="text-xs font-bold text-stone-800">Seating Spot Guidelines:</h4>
                <p className="text-xxs text-stone-600 mt-1">
                  <strong>Nooks (T4, T5)</strong> are great for dating couples & laptop sessions. <br />
                  <strong>Booths (T6, T7)</strong> provide private leather booths for family parties of up to 6. <br />
                  <strong>Terrace (T8, T9)</strong> are breezy outdoor decks facing our garden courtyard.
                </p>
              </div>
            </div>

          </div>

          {/* RIGHT PANEL: Reservation Schedule Form (5 Columns) */}
          <div className="lg:col-span-5 bg-white border border-stone-200 rounded-3xl p-6 shadow-xs text-left">
            <h3 className="font-sans text-lg font-bold text-stone-900 mb-5">2. Booking Details</h3>
            
            <form onSubmit={handleSubmitBooking} className="space-y-4">
              
              {/* Date & Time Grid */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="block text-xxs font-bold uppercase tracking-wider text-stone-500">Select Date</label>
                  <div className="relative">
                    <input
                      id="booking-date"
                      type="date"
                      required
                      value={selectedDate}
                      min={new Date().toISOString().split('T')[0]}
                      onChange={(e) => {
                        setSelectedDate(e.target.value);
                        setSelectedTableId(null); // Reset choice on schedule change
                      }}
                      className="block w-full rounded-xl border border-stone-300 bg-white py-2 px-3 text-xs text-stone-950 focus:border-rose-800 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block text-xxs font-bold uppercase tracking-wider text-stone-500">Select Time</label>
                  <select
                    id="booking-time"
                    required
                    value={selectedTime}
                    onChange={(e) => {
                      setSelectedTime(e.target.value);
                      setSelectedTableId(null); // Reset choice on schedule change
                    }}
                    className="block w-full rounded-xl border border-stone-300 bg-white py-2 px-3 text-xs text-stone-950 focus:border-rose-800 focus:outline-none"
                  >
                    {timeSlots.map((time) => (
                      <option key={time} value={time}>
                        {time}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Guest Counter */}
              <div className="space-y-1">
                <label className="block text-xxs font-bold uppercase tracking-wider text-stone-500">Number of Guests</label>
                <div className="flex items-center justify-between border border-stone-300 rounded-xl p-2.5">
                  <span className="text-xs text-stone-600 flex items-center gap-1.5 pl-1 font-semibold">
                    <Users className="h-4 w-4 text-rose-700" />
                    {guestsCount} {guestsCount === 1 ? 'Person' : 'People'}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setGuestsCount(Math.max(1, guestsCount - 1))}
                      className="h-7 w-7 rounded-lg border border-stone-200 flex items-center justify-center text-stone-500 bg-stone-50 hover:bg-stone-100 cursor-pointer focus:outline-none"
                    >
                      -
                    </button>
                    <button
                      type="button"
                      onClick={() => setGuestsCount(Math.min(8, guestsCount + 1))}
                      className="h-7 w-7 rounded-lg border border-stone-200 flex items-center justify-center text-stone-500 bg-stone-50 hover:bg-stone-100 cursor-pointer focus:outline-none"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* Selected Table Showcase */}
              <div className="space-y-1">
                <label className="block text-xxs font-bold uppercase tracking-wider text-stone-500">Your Chosen Spot</label>
                {selectedTableId ? (
                  <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 flex justify-between items-center text-emerald-950">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold bg-emerald-800 text-stone-50 h-6 w-6 rounded-full flex items-center justify-center">
                        ✓
                      </span>
                      <div>
                        <span className="block text-xs font-bold leading-tight">
                          {tables.find((t) => t.id === selectedTableId)?.name}
                        </span>
                        <span className="block text-3xs text-emerald-700">
                          {getTableTypeLabel(tables.find((t) => t.id === selectedTableId)?.type || 'nook')} • Max capacity {tables.find((t) => t.id === selectedTableId)?.capacity} guests
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedTableId(null)}
                      className="text-4xs font-mono uppercase tracking-wider text-rose-700 font-extrabold hover:underline cursor-pointer focus:outline-none"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <div className="bg-amber-50/50 border border-amber-200 border-dashed rounded-xl p-3.5 text-center text-xs text-amber-900 font-semibold">
                    ⚠️ Please select a spot on the floor map!
                  </div>
                )}
              </div>

              {/* Customer Contact Details */}
              <div className="space-y-3.5 pt-2 border-t border-stone-100">
                <div className="space-y-1">
                  <label className="block text-xxs font-bold uppercase tracking-wider text-stone-500">Your Full Name</label>
                  <input
                    id="booking-name-input"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="E.g., John Miller"
                    className="block w-full rounded-xl border border-stone-300 bg-white py-2 px-3 text-xs text-stone-900 focus:border-rose-800 focus:outline-none focus:ring-1 focus:ring-rose-800"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xxs font-bold uppercase tracking-wider text-stone-500">Email Address</label>
                  <input
                    id="booking-email-input"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="E.g., john@example.com"
                    className="block w-full rounded-xl border border-stone-300 bg-white py-2 px-3 text-xs text-stone-900 focus:border-rose-800 focus:outline-none focus:ring-1 focus:ring-rose-800"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xxs font-bold uppercase tracking-wider text-stone-500">Phone Number</label>
                  <input
                    id="booking-phone-input"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="E.g., (555) 019-2834"
                    className="block w-full rounded-xl border border-stone-300 bg-white py-2 px-3 text-xs text-stone-900 focus:border-rose-800 focus:outline-none focus:ring-1 focus:ring-rose-800"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xxs font-bold uppercase tracking-wider text-stone-500">Special Notes</label>
                  <textarea
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    placeholder="Let us know if you need high chairs, have wheelchair requests, or are celebrating a special occasion."
                    rows={2}
                    className="block w-full rounded-xl border border-stone-300 bg-white p-2.5 text-xs text-stone-900 placeholder-stone-400 focus:border-rose-800 focus:outline-none focus:ring-1 focus:ring-rose-800"
                  />
                </div>
              </div>

              {/* Submit trigger */}
              <button
                id="submit-booking-btn"
                type="submit"
                disabled={!selectedTableId}
                className="w-full rounded-xl bg-stone-900 hover:bg-stone-800 text-stone-50 py-3 text-sm font-semibold shadow-md transition-all disabled:bg-stone-100 disabled:text-stone-400 disabled:border-stone-200 disabled:shadow-none focus:outline-none cursor-pointer"
              >
                Confirm Booking Slot
              </button>

            </form>
          </div>

        </div>
      )}

    </div>
  );
}
