import React, { useState } from 'react';
import {
  TrendingUp,
  DollarSign,
  ShoppingBag,
  Calendar,
  Award,
  Clock,
  Play,
  CheckCircle,
  XCircle,
  Plus,
  RefreshCw,
  Search,
  Check,
  Edit2,
  Trash,
  AlertCircle
} from 'lucide-react';
import { Order, Reservation, MenuItem, Table, DailyAnalytics } from '../types';

interface ManagerDashboardProps {
  orders: Order[];
  reservations: Reservation[];
  menuItems: MenuItem[];
  tables: Table[];
  weeklyAnalytics: DailyAnalytics[];
  onUpdateOrderStatus: (orderId: string, newStatus: Order['status']) => void;
  onUpdateReservationStatus: (resId: string, newStatus: Reservation['status']) => void;
  onUpdateMenuItem: (updatedItem: MenuItem) => void;
  onAddMenuItem: (newItem: Omit<MenuItem, 'id' | 'rating'>) => void;
}

export default function ManagerDashboard({
  orders,
  reservations,
  menuItems,
  tables,
  weeklyAnalytics,
  onUpdateOrderStatus,
  onUpdateReservationStatus,
  onUpdateMenuItem,
  onAddMenuItem,
}: ManagerDashboardProps) {
  const [activeAdminTab, setActiveAdminTab] = useState<'orders' | 'reservations' | 'menu' | 'analytics'>('orders');

  // Menu Creation Form State
  const [showAddMenuModal, setShowAddMenuModal] = useState(false);
  const [newMenuName, setNewMenuName] = useState('');
  const [newMenuPrice, setNewMenuPrice] = useState('');
  const [newMenuDesc, setNewMenuDesc] = useState('');
  const [newMenuCat, setNewMenuCat] = useState<'coffee' | 'meals' | 'desserts' | 'drinks'>('coffee');
  const [newMenuImage, setNewMenuImage] = useState('');
  const [newMenuVeg, setNewMenuVeg] = useState(false);
  const [newMenuGF, setNewMenuGF] = useState(false);
  const [newMenuSpicy, setNewMenuSpicy] = useState(false);
  const [newMenuPrepTime, setNewMenuPrepTime] = useState('5');

  // Search filter inside manager panels
  const [orderQuery, setOrderQuery] = useState('');
  const [menuQuery, setMenuQuery] = useState('');

  // CALCULATORS for Analytics Cards
  const totalRevenue = orders
    .filter((o) => o.status === 'completed')
    .reduce((sum, curr) => sum + curr.total, 0);

  const activeOrdersCount = orders.filter((o) => o.status !== 'completed' && o.status !== 'cancelled').length;
  const pendingOrdersCount = orders.filter((o) => o.status === 'pending').length;
  const activeReservationsCount = reservations.filter((r) => r.status === 'confirmed' || r.status === 'checked-in').length;
  const totalCompletedOrders = orders.filter((o) => o.status === 'completed').length;
  const averageTicket = totalCompletedOrders > 0 ? totalRevenue / totalCompletedOrders : 0;

  // Handlers
  const handleAddNewItemSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMenuName || !newMenuPrice) return;

    onAddMenuItem({
      name: newMenuName,
      price: parseFloat(newMenuPrice),
      description: newMenuDesc || 'Crafted bistro specialty.',
      category: newMenuCat,
      image: newMenuImage || 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=600',
      isAvailable: true,
      isVegetarian: newMenuVeg || undefined,
      isGlutenFree: newMenuGF || undefined,
      isSpicy: newMenuSpicy || undefined,
      prepTime: parseInt(newMenuPrepTime, 10) || 5,
    });

    // Reset Form
    setNewMenuName('');
    setNewMenuPrice('');
    setNewMenuDesc('');
    setNewMenuCat('coffee');
    setNewMenuImage('');
    setNewMenuVeg(false);
    setNewMenuGF(false);
    setNewMenuSpicy(false);
    setNewMenuPrepTime('5');
    setShowAddMenuModal(false);
  };

  const handlePriceChange = (item: MenuItem, val: string) => {
    const num = parseFloat(val);
    if (isNaN(num)) return;
    onUpdateMenuItem({
      ...item,
      price: num,
    });
  };

  const handleStockToggle = (item: MenuItem) => {
    onUpdateMenuItem({
      ...item,
      isAvailable: !item.isAvailable,
    });
  };

  // Custom visual SVG calculations for chart
  const maxSales = Math.max(...weeklyAnalytics.map((day) => day.sales), 1000);
  const chartHeight = 140;
  const chartWidth = 500;

  // Filter queues
  const filteredOrders = orders.filter(
    (o) =>
      o.id.toLowerCase().includes(orderQuery.toLowerCase()) ||
      o.customerName.toLowerCase().includes(orderQuery.toLowerCase())
  );

  const filteredMenuItems = menuItems.filter(
    (m) =>
      m.name.toLowerCase().includes(menuQuery.toLowerCase()) ||
      m.category.toLowerCase().includes(menuQuery.toLowerCase())
  );

  return (
    <div id="manager-dashboard-container" className="min-h-screen bg-stone-900 text-stone-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        
        {/* Dashboard Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-stone-800 pb-6 text-left">
          <div>
            <span className="text-xxs font-mono uppercase tracking-widest text-amber-500 font-extrabold">Secure Back-Office Console</span>
            <h1 className="font-sans text-3xl font-extrabold tracking-tight text-white">
              Bistro Operations Control
            </h1>
            <p className="text-xs text-stone-400 mt-1">
              Real-time monitoring of kitchen orders, client table reservations, and live pricing controllers.
            </p>
          </div>

          {/* Tab Selection */}
          <div className="flex flex-wrap gap-2 bg-stone-950 p-1 rounded-xl border border-stone-800 self-start sm:self-center">
            <button
              onClick={() => setActiveAdminTab('orders')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg uppercase tracking-wider transition-colors focus:outline-none ${
                activeAdminTab === 'orders' ? 'bg-amber-600 text-stone-950' : 'text-stone-400 hover:text-white'
              }`}
            >
              Order Board ({activeOrdersCount})
            </button>
            <button
              onClick={() => setActiveAdminTab('reservations')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg uppercase tracking-wider transition-colors focus:outline-none ${
                activeAdminTab === 'reservations' ? 'bg-amber-600 text-stone-950' : 'text-stone-400 hover:text-white'
              }`}
            >
              Bookings ({activeReservationsCount})
            </button>
            <button
              onClick={() => setActiveAdminTab('menu')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg uppercase tracking-wider transition-colors focus:outline-none ${
                activeAdminTab === 'menu' ? 'bg-amber-600 text-stone-950' : 'text-stone-400 hover:text-white'
              }`}
            >
              Menu Manager
            </button>
            <button
              onClick={() => setActiveAdminTab('analytics')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg uppercase tracking-wider transition-colors focus:outline-none ${
                activeAdminTab === 'analytics' ? 'bg-amber-600 text-stone-950' : 'text-stone-400 hover:text-white'
              }`}
            >
              Performance Charts
            </button>
          </div>
        </div>

        {/* METRICS ROW */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          
          <div className="bg-stone-950 border border-stone-800 p-5 rounded-2xl text-left">
            <div className="flex items-center justify-between">
              <span className="text-4xs font-mono uppercase tracking-widest text-stone-400 font-bold">Total Sales</span>
              <DollarSign className="h-4.5 w-4.5 text-emerald-500" />
            </div>
            <p className="font-mono text-xl sm:text-2xl font-extrabold text-white mt-2">
              ${totalRevenue.toFixed(2)}
            </p>
            <span className="block text-[10px] text-emerald-500 mt-1">✓ Securely Settled</span>
          </div>

          <div className="bg-stone-950 border border-stone-800 p-5 rounded-2xl text-left">
            <div className="flex items-center justify-between">
              <span className="text-4xs font-mono uppercase tracking-widest text-stone-400 font-bold">Active Orders</span>
              <ShoppingBag className="h-4.5 w-4.5 text-amber-500" />
            </div>
            <p className="font-mono text-xl sm:text-2xl font-extrabold text-white mt-2">
              {activeOrdersCount}
            </p>
            <span className="block text-[10px] text-stone-400 mt-1">
              {pendingOrdersCount} awaiting acceptance
            </span>
          </div>

          <div className="bg-stone-950 border border-stone-800 p-5 rounded-2xl text-left">
            <div className="flex items-center justify-between">
              <span className="text-4xs font-mono uppercase tracking-widest text-stone-400 font-bold">Table Bookings</span>
              <Calendar className="h-4.5 w-4.5 text-rose-500" />
            </div>
            <p className="font-mono text-xl sm:text-2xl font-extrabold text-white mt-2">
              {activeReservationsCount}
            </p>
            <span className="block text-[10px] text-stone-400 mt-1">Confirmed guest spots</span>
          </div>

          <div className="bg-stone-950 border border-stone-800 p-5 rounded-2xl text-left">
            <div className="flex items-center justify-between">
              <span className="text-4xs font-mono uppercase tracking-widest text-stone-400 font-bold">Avg Ticket Size</span>
              <TrendingUp className="h-4.5 w-4.5 text-cyan-500" />
            </div>
            <p className="font-mono text-xl sm:text-2xl font-extrabold text-white mt-2">
              ${averageTicket.toFixed(2)}
            </p>
            <span className="block text-[10px] text-stone-400 mt-1">Per dining check-in</span>
          </div>

        </div>

        {/* CONDITIONAL SUB-PANELS */}

        {/* 1. ORDER QUEUE BOARD */}
        {activeAdminTab === 'orders' && (
          <div className="bg-stone-950 border border-stone-800 rounded-3xl p-6 text-left space-y-6">
            
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-sans text-lg font-bold text-white">Live Kitchen Orders</h3>
                <p className="text-xs text-stone-400">Accept and push statuses to update customer tracking screens instantly.</p>
              </div>

              {/* Order search inside dashboard */}
              <div className="relative max-w-xs w-full">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-stone-500" />
                <input
                  id="admin-order-search"
                  type="text"
                  value={orderQuery}
                  onChange={(e) => setOrderQuery(e.target.value)}
                  placeholder="Filter by Code or Name..."
                  className="block w-full rounded-xl border border-stone-800 bg-stone-900 py-1.5 pl-9 pr-3 text-xs text-white focus:outline-none focus:border-amber-600"
                />
              </div>
            </div>

            {filteredOrders.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-stone-500 border border-stone-800/80 rounded-2xl">
                <AlertCircle className="h-8 w-8 text-stone-700 mb-2" />
                <p className="text-xs">No customer orders matching search queries in queue.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                {filteredOrders.map((order) => (
                  <div
                    key={order.id}
                    id={`admin-order-card-${order.id}`}
                    className="bg-stone-900 border border-stone-800 rounded-2xl p-5 space-y-4 hover:border-stone-750 transition-colors"
                  >
                    {/* Card Head */}
                    <div className="flex justify-between items-start border-b border-stone-800 pb-3">
                      <div>
                        <span className="font-mono text-2xs font-extrabold text-amber-500">{order.id}</span>
                        <h4 className="font-sans text-sm font-bold text-white mt-0.5">
                          {order.customerName}
                        </h4>
                        <span className="block text-4xs font-mono text-stone-400 mt-0.5">{order.timestamp}</span>
                      </div>

                      <div className="text-right">
                        <span className="font-mono text-sm font-extrabold text-white block">
                          ${order.total.toFixed(2)}
                        </span>
                        
                        <span
                          className={`inline-block py-0.5 px-2 rounded-full text-4xs font-bold uppercase tracking-wider mt-1 ${
                            order.status === 'pending'
                              ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                              : order.status === 'preparing'
                              ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                              : order.status === 'ready'
                              ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                              : order.status === 'completed'
                              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                              : 'bg-stone-800 text-stone-500 border border-stone-700'
                          }`}
                        >
                          {order.status}
                        </span>
                      </div>
                    </div>

                    {/* Order Details */}
                    <div className="space-y-1 text-xs">
                      <span className="block text-4xs uppercase font-mono tracking-wider text-stone-500 font-bold">Items</span>
                      <div className="space-y-1.5">
                        {order.items.map((it, idx) => (
                          <div key={idx} className="flex justify-between text-stone-300">
                            <span>
                              {it.quantity}x <span className="font-semibold text-stone-100">{it.name}</span>
                              {it.options && Object.keys(it.options).length > 0 && (
                                <span className="block text-4xs text-stone-500 mt-0.5">
                                  {Object.entries(it.options)
                                    .filter(([_, v]) => v && v !== 'None')
                                    .map(([_, v]) => v)
                                    .join(', ')}
                                </span>
                              )}
                            </span>
                            <span className="font-mono font-medium">${(it.price * it.quantity).toFixed(2)}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Details Row (table, address) */}
                    <div className="pt-2.5 border-t border-stone-850 flex flex-wrap justify-between text-4xs uppercase font-mono tracking-widest text-stone-400 gap-2">
                      <span>Type: <strong className="text-stone-200">{order.type}</strong></span>
                      {order.tableNumber && (
                        <span>Table: <strong className="text-amber-400">{order.tableNumber}</strong></span>
                      )}
                      {order.deliveryAddress && (
                        <span className="truncate max-w-[180px]">Loc: <strong className="text-stone-200">{order.deliveryAddress}</strong></span>
                      )}
                    </div>

                    {/* Operational Action Buttons */}
                    <div className="pt-4 border-t border-stone-800 flex items-center justify-between gap-2">
                      
                      {/* Cancel order button */}
                      {order.status !== 'completed' && order.status !== 'cancelled' ? (
                        <button
                          onClick={() => onUpdateOrderStatus(order.id, 'cancelled')}
                          className="flex items-center gap-1 py-1.5 px-3 rounded-xl border border-rose-900/40 hover:bg-rose-950/20 text-rose-400 text-3xs font-bold uppercase tracking-wider focus:outline-none"
                        >
                          <XCircle className="h-3.5 w-3.5" /> Cancel
                        </button>
                      ) : (
                        <div />
                      )}

                      {/* Positive pipeline transition buttons */}
                      {order.status === 'pending' && (
                        <button
                          id={`admin-btn-start-${order.id}`}
                          onClick={() => onUpdateOrderStatus(order.id, 'preparing')}
                          className="flex items-center gap-1 py-1.5 px-4 rounded-xl bg-amber-600 hover:bg-amber-500 text-stone-950 text-3xs font-extrabold uppercase tracking-wider focus:outline-none"
                        >
                          <Play className="h-3.5 w-3.5 fill-current" /> Start Preparing
                        </button>
                      )}

                      {order.status === 'preparing' && (
                        <button
                          id={`admin-btn-ready-${order.id}`}
                          onClick={() => onUpdateOrderStatus(order.id, 'ready')}
                          className="flex items-center gap-1 py-1.5 px-4 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-stone-950 text-3xs font-extrabold uppercase tracking-wider focus:outline-none"
                        >
                          <CheckCircle className="h-3.5 w-3.5" /> Mark Ready
                        </button>
                      )}

                      {order.status === 'ready' && (
                        <button
                          id={`admin-btn-complete-${order.id}`}
                          onClick={() => onUpdateOrderStatus(order.id, 'completed')}
                          className="flex items-center gap-1 py-1.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-stone-950 text-3xs font-extrabold uppercase tracking-wider focus:outline-none"
                        >
                          <CheckCircle className="h-3.5 w-3.5" /> Complete Order
                        </button>
                      )}

                      {order.status === 'completed' && (
                        <span className="text-3xs text-emerald-500 font-bold uppercase flex items-center gap-1 font-mono">
                          ✓ Settled & enjoyed
                        </span>
                      )}

                      {order.status === 'cancelled' && (
                        <span className="text-3xs text-rose-500 font-bold uppercase flex items-center gap-1 font-mono">
                          ❌ Cancelled / Refunded
                        </span>
                      )}

                    </div>

                  </div>
                ))}
              </div>
            )}

          </div>
        )}

        {/* 2. RESERVATION PLANNER TABLE */}
        {activeAdminTab === 'reservations' && (
          <div className="bg-stone-950 border border-stone-800 rounded-3xl p-6 text-left space-y-6">
            
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-sans text-lg font-bold text-white">Client Reservation Log</h3>
                <p className="text-xs text-stone-400">Track and manage seating logs, guests check-ins, or cancellations.</p>
              </div>
            </div>

            {reservations.length === 0 ? (
              <div className="py-12 text-center text-stone-500 font-semibold text-xs border border-stone-800 rounded-2xl">
                No active bookings recorded.
              </div>
            ) : (
              <div className="overflow-x-auto rounded-xl border border-stone-800">
                <table className="min-w-full divide-y divide-stone-800 text-xs text-stone-300">
                  <thead className="bg-stone-900 font-mono text-stone-400 uppercase tracking-wider text-4xs">
                    <tr>
                      <th className="px-4 py-3 text-left">Res ID</th>
                      <th className="px-4 py-3 text-left">Guest Name</th>
                      <th className="px-4 py-3 text-left">Schedule</th>
                      <th className="px-4 py-3 text-left">Table Spot</th>
                      <th className="px-4 py-3 text-center">Co.</th>
                      <th className="px-4 py-3 text-left">Special Notes</th>
                      <th className="px-4 py-3 text-center">Status</th>
                      <th className="px-4 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-850">
                    {reservations.map((res) => (
                      <tr key={res.id} id={`admin-res-row-${res.id}`} className="hover:bg-stone-900/60 transition-colors">
                        <td className="px-4 py-3.5 font-mono text-amber-500 font-semibold">{res.id}</td>
                        <td className="px-4 py-3.5">
                          <span className="block font-bold text-white">{res.customerName}</span>
                          <span className="block text-4xs font-mono text-stone-500">{res.phone} • {res.email}</span>
                        </td>
                        <td className="px-4 py-3.5">
                          <span className="block text-white font-medium">{res.date}</span>
                          <span className="block font-mono text-stone-400">{res.time} slot</span>
                        </td>
                        <td className="px-4 py-3.5 font-semibold text-rose-300">{res.tableName}</td>
                        <td className="px-4 py-3.5 text-center font-mono font-bold text-stone-100">{res.guests}p</td>
                        <td className="px-4 py-3.5 max-w-[150px] truncate italic text-stone-400" title={res.specialRequests}>
                          {res.specialRequests || '—'}
                        </td>
                        <td className="px-4 py-3.5 text-center">
                          <span
                            className={`inline-block px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                              res.status === 'confirmed'
                                ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                                : res.status === 'checked-in'
                                ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                                : res.status === 'completed'
                                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                                : 'bg-stone-800 text-stone-500'
                            }`}
                          >
                            {res.status}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 text-right whitespace-nowrap">
                          {res.status === 'confirmed' && (
                            <div className="flex justify-end gap-1.5">
                              <button
                                onClick={() => onUpdateReservationStatus(res.id, 'cancelled')}
                                className="px-2 py-1 bg-rose-950/20 border border-rose-900 text-rose-400 rounded-lg hover:bg-rose-950/40 text-4xs font-bold uppercase"
                              >
                                Cancel
                              </button>
                              <button
                                onClick={() => onUpdateReservationStatus(res.id, 'checked-in')}
                                className="px-2 py-1 bg-amber-600 text-stone-950 rounded-lg hover:bg-amber-500 text-4xs font-bold uppercase"
                              >
                                Check-In
                              </button>
                            </div>
                          )}

                          {res.status === 'checked-in' && (
                            <button
                              onClick={() => onUpdateReservationStatus(res.id, 'completed')}
                              className="px-2 py-1 bg-emerald-700 text-stone-950 rounded-lg hover:bg-emerald-600 text-4xs font-bold uppercase"
                            >
                              Release Seating
                            </button>
                          )}

                          {res.status === 'completed' && (
                            <span className="text-4xs text-emerald-500 font-bold uppercase font-mono">✓ Settled</span>
                          )}

                          {res.status === 'cancelled' && (
                            <span className="text-4xs text-stone-500 font-bold uppercase font-mono">❌ Refunded</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

          </div>
        )}

        {/* 3. MENU CONTROLLER PANEL */}
        {activeAdminTab === 'menu' && (
          <div className="bg-stone-950 border border-stone-800 rounded-3xl p-6 text-left space-y-6">
            
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-sans text-lg font-bold text-white">Cafe Menu Custodian</h3>
                <p className="text-xs text-stone-400">Add dishes, update prices, or toggle sold out items. Reflects instantly for customers.</p>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  id="admin-add-item-trigger"
                  onClick={() => setShowAddMenuModal(true)}
                  className="flex items-center gap-1 bg-amber-600 hover:bg-amber-500 text-stone-950 py-1.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider focus:outline-none"
                >
                  <Plus className="h-4 w-4" /> Add New Item
                </button>

                <div className="relative max-w-xs w-full">
                  <Search className="absolute left-3 top-2.5 h-4 w-4 text-stone-500" />
                  <input
                    id="admin-menu-search"
                    type="text"
                    value={menuQuery}
                    onChange={(e) => setMenuQuery(e.target.value)}
                    placeholder="Filter menu catalog..."
                    className="block w-full rounded-xl border border-stone-800 bg-stone-900 py-1.5 pl-9 pr-3 text-xs text-white focus:outline-none focus:border-amber-600"
                  />
                </div>
              </div>
            </div>

            {/* Catalog Grid */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredMenuItems.map((item) => (
                <div
                  key={item.id}
                  id={`admin-menu-card-${item.id}`}
                  className={`bg-stone-900 border rounded-2xl p-4 flex flex-col justify-between space-y-4 ${
                    item.isAvailable ? 'border-stone-800' : 'border-stone-800/50 bg-stone-900/40 opacity-70'
                  }`}
                >
                  <div className="flex gap-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-14 w-14 rounded-lg object-cover bg-stone-800"
                      referrerPolicy="no-referrer"
                    />
                    <div className="min-w-0">
                      <span className="text-4xs font-mono uppercase tracking-widest text-stone-500">{item.category}</span>
                      <h4 className="font-sans text-xs font-bold text-white truncate" title={item.name}>
                        {item.name}
                      </h4>
                      <p className="text-4xs text-stone-400 mt-0.5 line-clamp-2">{item.description}</p>
                    </div>
                  </div>

                  {/* Pricing and Stocks controller */}
                  <div className="pt-2.5 border-t border-stone-850 flex items-center justify-between gap-4">
                    <div>
                      <span className="block text-[9px] font-mono uppercase tracking-wider text-stone-500 font-bold">Edit Price ($)</span>
                      <input
                        type="number"
                        step="0.01"
                        value={item.price}
                        onChange={(e) => handlePriceChange(item, e.target.value)}
                        className="block w-20 rounded-lg border border-stone-800 bg-stone-950 py-1 px-1.5 font-mono text-xs text-white text-center focus:outline-none focus:border-amber-600"
                      />
                    </div>

                    <div className="text-right">
                      <span className="block text-[9px] font-mono uppercase tracking-wider text-stone-500 font-bold mb-1">Status</span>
                      <button
                        onClick={() => handleStockToggle(item)}
                        className={`py-1 px-3.5 rounded-lg text-4xs font-bold uppercase transition-colors focus:outline-none ${
                          item.isAvailable
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 hover:bg-emerald-500/20'
                            : 'bg-rose-500/10 text-rose-400 border border-rose-500/25 hover:bg-rose-50/20'
                        }`}
                      >
                        {item.isAvailable ? 'In Stock' : 'Sold Out'}
                      </button>
                    </div>
                  </div>

                </div>
              ))}
            </div>

          </div>
        )}

        {/* 4. PERFORMANCE CHARTS */}
        {activeAdminTab === 'analytics' && (
          <div className="bg-stone-950 border border-stone-800 rounded-3xl p-6 text-left space-y-6">
            
            <div>
              <h3 className="font-sans text-lg font-bold text-white">Daily Performance Metrics</h3>
              <p className="text-xs text-stone-400">Weekly sales tracking and culinary checkout volumes analyzed.</p>
            </div>

            {/* Custom SVG Weekly Analytics Chart */}
            <div className="p-4 bg-stone-900 border border-stone-800 rounded-2xl flex flex-col items-center">
              
              <div className="w-full flex justify-between items-center text-3xs font-mono uppercase tracking-wider text-stone-400 mb-4 px-2">
                <span>Weekly Revenue Trends ($)</span>
                <span className="flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-amber-500"></span> Sales
                </span>
              </div>

              {/* Vector canvas */}
              <div className="w-full max-w-[600px] aspect-[16/9]">
                <svg viewBox="0 0 500 180" className="w-full h-full overflow-visible">
                  
                  {/* Grid Lines */}
                  {[0, 1, 2, 3].map((step) => {
                    const y = 20 + step * 40;
                    const value = Math.round(maxSales - (step * maxSales) / 3);
                    return (
                      <g key={step} className="opacity-15">
                        <line x1="35" y1={y} x2="480" y2={y} stroke="white" strokeWidth="1" strokeDasharray="3,3" />
                        <text x="5" y={y + 3} fill="white" fontSize="8" fontFamily="monospace" textAnchor="start">
                          ${value}
                        </text>
                      </g>
                    );
                  })}

                  {/* Weekly Columns Chart Bars */}
                  {weeklyAnalytics.map((day, idx) => {
                    const x = 50 + idx * 60;
                    const barHeight = (day.sales / maxSales) * chartHeight;
                    const y = 140 - barHeight;

                    return (
                      <g key={idx}>
                        {/* Bar Rect */}
                        <rect
                          x={x}
                          y={y}
                          width="24"
                          height={barHeight}
                          rx="4"
                          fill="url(#amber-grad)"
                          className="transition-all hover:opacity-85"
                        />
                        {/* Label text */}
                        <text x={x + 12} y="158" fill="#9ca3af" fontSize="9" fontFamily="monospace" textAnchor="middle">
                          {day.date}
                        </text>
                        {/* Value hover tip */}
                        <text x={x + 12} y={y - 6} fill="white" fontSize="8" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
                          ${day.sales}
                        </text>
                      </g>
                    );
                  })}

                  {/* SVG Gradients */}
                  <defs>
                    <linearGradient id="amber-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#d97706" />
                      <stop offset="100%" stopColor="#9f2a42" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>

              <p className="text-4xs text-stone-500 font-mono text-center uppercase tracking-widest mt-3">
                Calculated over trailing 7 operational weekdays
              </p>
            </div>

          </div>
        )}

      </div>

      {/* NEW ITEM CREATION MODAL */}
      {showAddMenuModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/75 backdrop-blur-xs p-4">
          <div className="w-full max-w-md bg-stone-900 border border-stone-800 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200 text-left">
            
            <div className="bg-stone-950 p-4 border-b border-stone-800 flex justify-between items-center">
              <h3 className="font-sans text-sm font-extrabold text-white uppercase tracking-wider">
                Add Culinary Specialty
              </h3>
              <button
                onClick={() => setShowAddMenuModal(false)}
                className="text-stone-500 hover:text-white p-1 focus:outline-none"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddNewItemSubmit} className="p-5 space-y-4">
              
              <div className="space-y-1">
                <label className="block text-4xs font-mono uppercase tracking-widest text-stone-400">Category</label>
                <select
                  value={newMenuCat}
                  onChange={(e) => setNewMenuCat(e.target.value as any)}
                  className="block w-full rounded-xl border border-stone-800 bg-stone-950 py-1.5 px-3 text-xs text-white focus:outline-none focus:border-amber-600"
                >
                  <option value="coffee">Coffee & Brews</option>
                  <option value="meals">Hearty Meals</option>
                  <option value="desserts">Signature Desserts</option>
                  <option value="drinks">Bespoke Drinks</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="block text-4xs font-mono uppercase tracking-widest text-stone-400">Dish Name</label>
                  <input
                    id="admin-add-name"
                    type="text"
                    required
                    value={newMenuName}
                    onChange={(e) => setNewMenuName(e.target.value)}
                    placeholder="E.g., Wagyu Fries"
                    className="block w-full rounded-xl border border-stone-800 bg-stone-950 py-1.5 px-3 text-xs text-white focus:outline-none focus:border-amber-600"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-4xs font-mono uppercase tracking-widest text-stone-400">Price ($ USD)</label>
                  <input
                    id="admin-add-price"
                    type="number"
                    step="0.01"
                    required
                    value={newMenuPrice}
                    onChange={(e) => setNewMenuPrice(e.target.value)}
                    placeholder="E.g., 12.50"
                    className="block w-full rounded-xl border border-stone-800 bg-stone-950 py-1.5 px-3 text-xs text-white focus:outline-none focus:border-amber-600"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-4xs font-mono uppercase tracking-widest text-stone-400">Description</label>
                <textarea
                  value={newMenuDesc}
                  onChange={(e) => setNewMenuDesc(e.target.value)}
                  placeholder="Summarize visual ingredients & aroma..."
                  rows={2}
                  className="block w-full rounded-xl border border-stone-800 bg-stone-950 p-2.5 text-xs text-white placeholder-stone-600 focus:outline-none focus:border-amber-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="block text-4xs font-mono uppercase tracking-widest text-stone-400">Prep Time (mins)</label>
                  <input
                    type="number"
                    value={newMenuPrepTime}
                    onChange={(e) => setNewMenuPrepTime(e.target.value)}
                    placeholder="E.g., 5"
                    className="block w-full rounded-xl border border-stone-800 bg-stone-950 py-1.5 px-3 text-xs text-white focus:outline-none focus:border-amber-600"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-4xs font-mono uppercase tracking-widest text-stone-400">Image URL (Optional)</label>
                  <input
                    type="text"
                    value={newMenuImage}
                    onChange={(e) => setNewMenuImage(e.target.value)}
                    placeholder="Unsplash picture link..."
                    className="block w-full rounded-xl border border-stone-800 bg-stone-950 py-1.5 px-3 text-xs text-white focus:outline-none focus:border-amber-600"
                  />
                </div>
              </div>

              {/* Dietary Flags */}
              <div className="pt-2 flex flex-wrap gap-3 text-4xs font-mono uppercase tracking-wider">
                <label className="flex items-center gap-1.5 cursor-pointer text-stone-300">
                  <input
                    type="checkbox"
                    checked={newMenuVeg}
                    onChange={(e) => setNewMenuVeg(e.target.checked)}
                    className="rounded border-stone-800 bg-stone-950 text-amber-500 h-3.5 w-3.5"
                  />
                  Vegetarian
                </label>

                <label className="flex items-center gap-1.5 cursor-pointer text-stone-300">
                  <input
                    type="checkbox"
                    checked={newMenuGF}
                    onChange={(e) => setNewMenuGF(e.target.checked)}
                    className="rounded border-stone-800 bg-stone-950 text-amber-500 h-3.5 w-3.5"
                  />
                  Gluten-Free
                </label>

                <label className="flex items-center gap-1.5 cursor-pointer text-stone-300">
                  <input
                    type="checkbox"
                    checked={newMenuSpicy}
                    onChange={(e) => setNewMenuSpicy(e.target.checked)}
                    className="rounded border-stone-800 bg-stone-950 text-amber-500 h-3.5 w-3.5"
                  />
                  Spicy
                </label>
              </div>

              {/* Form trigger */}
              <button
                id="admin-add-item-submit-btn"
                type="submit"
                className="w-full bg-amber-600 hover:bg-amber-500 text-stone-950 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors mt-2 focus:outline-none cursor-pointer"
              >
                Add to Live Catalog
              </button>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
