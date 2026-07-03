import React from 'react';
import { Clock, CheckCircle2, ChevronRight, PackageCheck, AlertCircle, ShoppingBag, MapPin, Sparkles } from 'lucide-react';
import { Order, OrderStatus } from '../types';

interface CustomerTrackingProps {
  orders: Order[];
}

export default function CustomerTracking({ orders }: CustomerTrackingProps) {
  
  // Sort orders descending by timestamp so latest orders are at the top
  const activeOrders = [...orders].reverse();

  const getStatusStep = (status: OrderStatus) => {
    switch (status) {
      case 'pending': return 1;
      case 'preparing': return 2;
      case 'ready': return 3;
      case 'completed': return 4;
      case 'cancelled': return -1;
    }
  };

  const getStatusText = (status: OrderStatus) => {
    switch (status) {
      case 'pending': return 'Order Placed';
      case 'preparing': return 'In Kitchen';
      case 'ready': return 'Ready / On the Way';
      case 'completed': return 'Enjoy!';
      case 'cancelled': return 'Cancelled';
    }
  };

  const getStatusDescription = (status: OrderStatus, type: string) => {
    switch (status) {
      case 'pending':
        return 'Our staff is verifying your order. Gathering ingredients...';
      case 'preparing':
        return 'Chef & barista are handcrafting your signature brews and savory dishes.';
      case 'ready':
        return type === 'delivery' 
          ? 'Rider is carrying your warm meal. Expect delivery shortly.' 
          : 'Your order is hot and ready at the counter! Head over to pick up.';
      case 'completed':
        return 'Thank you for choosing Heart & Brew Cafe. We hope you love your experience!';
      case 'cancelled':
        return 'This order has been cancelled and refunded. If this is an error, please see our counter.';
    }
  };

  return (
    <div id="customer-tracking-section" className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      
      {/* Title */}
      <div className="text-center md:text-left mb-8 border-b border-stone-200 pb-5">
        <h2 className="font-sans text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">
          Live Order Status
        </h2>
        <p className="mt-2 text-sm text-stone-500">
          Monitor your culinary preparations live. Your order progress updates automatically.
        </p>
      </div>

      {activeOrders.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 bg-white border border-stone-200 rounded-3xl p-8 shadow-xs">
          <ShoppingBag className="h-12 w-12 text-stone-300 mb-3 animate-bounce" />
          <h3 className="font-sans text-lg font-bold text-stone-900">No active orders found</h3>
          <p className="text-sm text-stone-500 text-center max-w-sm mt-1">
            Head over to our <strong>Menu</strong> tab to customize and place your first delicious order!
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {activeOrders.map((order, idx) => {
            const currentStep = getStatusStep(order.status);
            const isCancelled = order.status === 'cancelled';

            return (
              <div
                key={order.id}
                id={`tracking-card-${order.id}`}
                className="bg-white border border-stone-200 rounded-3xl p-6 shadow-sm text-left relative overflow-hidden"
              >
                {/* Decorative border highlight for first (latest) order */}
                {idx === 0 && (
                  <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-rose-800 to-amber-600"></div>
                )}

                {/* Header Information */}
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-stone-150 pb-4">
                  <div className="space-y-1">
                    <span className="text-xxs font-mono uppercase tracking-widest text-amber-700 font-bold">
                      Order Code: {order.id}
                    </span>
                    <h3 className="font-sans text-base font-bold text-stone-900">
                      {order.type === 'dine-in' ? `Dine-In • Table ${order.tableNumber}` : order.type === 'pickup' ? 'Counter Pickup' : 'Home Delivery'}
                    </h3>
                    <p className="text-4xs font-mono text-stone-400 font-semibold">{order.timestamp}</p>
                  </div>

                  <div className="text-right">
                    <span className="block text-4xs font-mono uppercase tracking-widest text-stone-400">Total Price</span>
                    <span className="font-mono text-lg font-extrabold text-stone-900">
                      ${order.total.toFixed(2)}
                    </span>
                    
                    {order.status !== 'completed' && !isCancelled && order.prepTimeRemaining !== undefined && (
                      <span className="block text-3xs text-rose-800 font-bold bg-rose-50 border border-rose-100 px-2 py-0.5 rounded-md mt-1 animate-pulse">
                        ⌛ ~{order.prepTimeRemaining} mins remaining
                      </span>
                    )}
                  </div>
                </div>

                {/* Live Progress Tracker */}
                {!isCancelled ? (
                  <div className="py-6">
                    <div className="relative">
                      {/* Tracking Line */}
                      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-1 bg-stone-150 rounded">
                        <div
                          className="h-full bg-gradient-to-r from-rose-800 to-amber-500 rounded transition-all duration-500"
                          style={{
                            width: `${currentStep === 1 ? '15%' : currentStep === 2 ? '50%' : currentStep === 3 ? '85%' : '100%'}`,
                          }}
                        ></div>
                      </div>

                      {/* Steps dots */}
                      <div className="relative flex justify-between">
                        {/* Step 1: Placed */}
                        <div className="flex flex-col items-center">
                          <div
                            className={`h-7 w-7 rounded-full flex items-center justify-center border-2 text-xs font-bold transition-all ${
                              currentStep >= 1
                                ? 'bg-rose-800 border-rose-800 text-white'
                                : 'bg-white border-stone-300 text-stone-500'
                            }`}
                          >
                            1
                          </div>
                          <span className="block text-[10px] font-bold text-stone-700 mt-2">Placed</span>
                        </div>

                        {/* Step 2: Kitchen */}
                        <div className="flex flex-col items-center">
                          <div
                            className={`h-7 w-7 rounded-full flex items-center justify-center border-2 text-xs font-bold transition-all ${
                              currentStep >= 2
                                ? 'bg-rose-800 border-rose-800 text-white'
                                : 'bg-white border-stone-300 text-stone-500'
                            }`}
                          >
                            2
                          </div>
                          <span className="block text-[10px] font-bold text-stone-700 mt-2">Preparing</span>
                        </div>

                        {/* Step 3: Out / Ready */}
                        <div className="flex flex-col items-center">
                          <div
                            className={`h-7 w-7 rounded-full flex items-center justify-center border-2 text-xs font-bold transition-all ${
                              currentStep >= 3
                                ? 'bg-amber-600 border-amber-600 text-white'
                                : 'bg-white border-stone-300 text-stone-500'
                            }`}
                          >
                            3
                          </div>
                          <span className="block text-[10px] font-bold text-stone-700 mt-2">
                            {order.type === 'delivery' ? 'Dispatched' : 'Ready'}
                          </span>
                        </div>

                        {/* Step 4: Served */}
                        <div className="flex flex-col items-center">
                          <div
                            className={`h-7 w-7 rounded-full flex items-center justify-center border-2 text-xs font-bold transition-all ${
                              currentStep >= 4
                                ? 'bg-emerald-700 border-emerald-700 text-white'
                                : 'bg-white border-stone-300 text-stone-500'
                            }`}
                          >
                            4
                          </div>
                          <span className="block text-[10px] font-bold text-stone-700 mt-2">Enjoyed</span>
                        </div>
                      </div>
                    </div>

                    {/* Status commentary text banner */}
                    <div className="mt-6 bg-stone-50 border border-stone-200 rounded-2xl p-4 flex gap-3">
                      <Sparkles className="h-4.5 w-4.5 text-amber-500 shrink-0 mt-0.5" />
                      <div>
                        <span className="block text-xs font-bold text-stone-900 uppercase tracking-wide">
                          Status: {getStatusText(order.status)}
                        </span>
                        <p className="text-xxs text-stone-600 mt-1 leading-relaxed">
                          {getStatusDescription(order.status, order.type)}
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Cancelled order banner */
                  <div className="py-6">
                    <div className="bg-rose-50 border border-rose-150 rounded-2xl p-4 flex gap-3 text-rose-950">
                      <AlertCircle className="h-5 w-5 text-rose-800 shrink-0 mt-0.5" />
                      <div>
                        <span className="block text-xs font-bold uppercase tracking-wide text-rose-900">
                          Order Cancelled
                        </span>
                        <p className="text-xxs text-rose-700 mt-1 leading-relaxed">
                          {getStatusDescription(order.status, order.type)}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Items breakdown dropdown style */}
                <div className="border-t border-stone-150 pt-4">
                  <span className="block text-4xs font-mono uppercase tracking-widest text-stone-400 mb-2">Itemized Invoice</span>
                  <div className="space-y-2">
                    {order.items.map((item, index) => (
                      <div key={index} className="flex justify-between items-center text-xs">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span className="bg-stone-100 rounded-lg py-0.5 px-2 font-mono text-3xs font-extrabold text-stone-700 shrink-0">
                            {item.quantity}x
                          </span>
                          <div className="truncate">
                            <span className="font-bold text-stone-800">{item.name}</span>
                            {item.options && Object.keys(item.options).length > 0 && (
                              <span className="block text-5xs text-stone-500 uppercase tracking-wider mt-0.5">
                                {Object.entries(item.options)
                                  .filter(([_, v]) => v && v !== 'None')
                                  .map(([_, v]) => v)
                                  .join(', ')}
                              </span>
                            )}
                          </div>
                        </div>
                        <span className="font-mono font-bold text-stone-900 shrink-0 pl-3">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Delivery address details for delivery type */}
                  {order.type === 'delivery' && order.deliveryAddress && (
                    <div className="mt-4 pt-3 border-t border-dashed border-stone-200 flex gap-1.5 text-stone-600">
                      <MapPin className="h-3.5 w-3.5 text-stone-400 shrink-0" />
                      <span className="text-xxs font-semibold">
                        Ship to: <span className="font-bold text-stone-800">{order.deliveryAddress}</span>
                      </span>
                    </div>
                  )}
                </div>

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
}
