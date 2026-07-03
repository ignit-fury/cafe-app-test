import React, { useState } from 'react';
import { ShoppingBag, X, Trash2, Tag, Percent, ArrowRight, HelpCircle, Utensils, MapPin, Check } from 'lucide-react';
import { CartItem, OrderType } from '../types';

interface CustomerCartProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQty: (cartItemId: string, change: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onCheckout: (orderType: OrderType, details: { tableNumber?: string; address?: string }, promoDiscount: number) => void;
}

export default function CustomerCart({
  isOpen,
  onClose,
  cartItems,
  onUpdateQty,
  onRemoveItem,
  onCheckout,
}: CustomerCartProps) {
  const [orderType, setOrderType] = useState<OrderType>('dine-in');
  const [tableNumber, setTableNumber] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [promoCode, setPromoCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0); // percentage e.g., 15 for 15%
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');

  if (!isOpen) return null;

  // Calculators
  const subtotal = cartItems.reduce((acc, curr) => acc + curr.item.price * curr.quantity, 0);
  const discountAmount = subtotal * (appliedDiscount / 100);
  const tax = (subtotal - discountAmount) * 0.08;
  const total = subtotal - discountAmount + tax;

  const handleApplyPromo = () => {
    setPromoError('');
    setPromoSuccess('');
    if (promoCode.trim().toUpperCase() === 'BREWLOVE') {
      setAppliedDiscount(15);
      setPromoSuccess('15% off applied successfully!');
    } else if (promoCode.trim() === '') {
      setPromoError('Please enter a promo code');
    } else {
      setPromoError('Invalid coupon code');
    }
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cartItems.length === 0) return;

    if (orderType === 'dine-in' && !tableNumber) {
      alert('Please enter your table number for Dine-In order.');
      return;
    }
    if (orderType === 'delivery' && !deliveryAddress) {
      alert('Please enter your delivery address.');
      return;
    }

    onCheckout(
      orderType,
      {
        tableNumber: orderType === 'dine-in' ? tableNumber : undefined,
        address: orderType === 'delivery' ? deliveryAddress : undefined,
      },
      discountAmount
    );

    // Reset fields on successful order submission
    setTableNumber('');
    setDeliveryAddress('');
    setPromoCode('');
    setAppliedDiscount(0);
    setPromoSuccess('');
    onClose();
  };

  return (
    <div id="cart-sliding-drawer" className="fixed inset-0 z-50 flex justify-end bg-stone-900/60 backdrop-blur-xs">
      
      {/* Backdrop click closer */}
      <div className="flex-1" onClick={onClose}></div>

      {/* Drawer content (Right side) */}
      <div className="w-full max-w-md bg-stone-50 h-full shadow-2xl flex flex-col justify-between border-l border-stone-200 animate-in slide-in-from-right duration-250">
        
        {/* Header */}
        <div className="p-4 border-b border-stone-200 bg-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-rose-800" />
            <span className="font-sans text-lg font-bold text-stone-900">Your Fresh Order</span>
            <span className="bg-rose-100 text-rose-800 text-xxs font-bold rounded-full h-5 px-2 flex items-center justify-center">
              {cartItems.length}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-stone-500 hover:bg-stone-100 hover:text-stone-800 focus:outline-none"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Item List & Form */}
        <div className="flex-1 overflow-y-auto p-4 space-y-5 text-left">
          
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center space-y-3">
              <ShoppingBag className="h-12 w-12 text-stone-300 animate-pulse" />
              <div>
                <h4 className="font-sans text-base font-bold text-stone-900">Your cart is empty</h4>
                <p className="text-xs text-stone-500 max-w-xs mt-1">
                  Add something aromatic or hearty from our cafe menu to kickstart your order.
                </p>
              </div>
            </div>
          ) : (
            <>
              {/* Product list */}
              <div className="space-y-3">
                {cartItems.map((cartItem) => (
                  <div
                    key={cartItem.id}
                    className="flex gap-3 bg-white p-3 rounded-2xl border border-stone-200/80 shadow-xs"
                  >
                    <img
                      src={cartItem.item.image}
                      alt={cartItem.item.name}
                      className="h-16 w-16 rounded-xl object-cover bg-stone-100 flex-shrink-0"
                      referrerPolicy="no-referrer"
                    />

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between">
                        <h4 className="font-sans text-sm font-bold text-stone-900 truncate">
                          {cartItem.item.name}
                        </h4>
                        <button
                          onClick={() => onRemoveItem(cartItem.id)}
                          className="p-1 text-stone-400 hover:text-rose-700 focus:outline-none"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      {/* Display Custom Options */}
                      <div className="flex flex-wrap gap-1 mt-1 text-[10px] text-stone-500 font-semibold uppercase tracking-wider">
                        <span className="bg-stone-100 rounded px-1.5 py-0.5">Size: {cartItem.options.size}</span>
                        {cartItem.options.milkType !== 'None' && (
                          <span className="bg-stone-100 rounded px-1.5 py-0.5">Milk: {cartItem.options.milkType}</span>
                        )}
                        {cartItem.options.sweetness !== 'None' && (
                          <span className="bg-stone-100 rounded px-1.5 py-0.5">Sweet: {cartItem.options.sweetness}</span>
                        )}
                        {cartItem.item.category === 'coffee' && (
                          <span className="bg-stone-100 rounded px-1.5 py-0.5">Temp: {cartItem.options.temperature}</span>
                        )}
                      </div>

                      {cartItem.specialInstructions && (
                        <p className="text-3xs text-stone-500 italic mt-1 line-clamp-1">
                          Note: "{cartItem.specialInstructions}"
                        </p>
                      )}

                      {/* Price & Quantity Adjuster */}
                      <div className="mt-2.5 flex items-center justify-between">
                        <span className="font-mono text-sm font-bold text-stone-900">
                          ${(cartItem.item.price * cartItem.quantity).toFixed(2)}
                        </span>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => onUpdateQty(cartItem.id, -1)}
                            className="h-6 w-6 rounded-md border border-stone-200 bg-stone-50 flex items-center justify-center text-stone-600 hover:bg-stone-100 focus:outline-none"
                          >
                            -
                          </button>
                          <span className="font-mono text-xs font-bold text-stone-900 w-4 text-center">
                            {cartItem.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQty(cartItem.id, 1)}
                            className="h-6 w-6 rounded-md border border-stone-200 bg-stone-50 flex items-center justify-center text-stone-600 hover:bg-stone-100 focus:outline-none"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Mode (Dine-in / Pickup / Delivery) */}
              <div className="space-y-2.5 bg-white p-4 rounded-2xl border border-stone-200/80">
                <span className="block text-xxs font-bold uppercase tracking-wider text-stone-500">Order Method</span>
                
                <div className="grid grid-cols-3 gap-1.5">
                  {(['dine-in', 'pickup', 'delivery'] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setOrderType(mode)}
                      className={`py-2 px-2 text-3xs font-bold rounded-xl border text-center transition-all uppercase tracking-wider focus:outline-none ${
                        orderType === mode
                          ? 'bg-rose-800 text-white border-rose-800'
                          : 'bg-stone-50 text-stone-600 border-stone-200 hover:bg-stone-100'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>

                {/* Conditional fields based on selection */}
                {orderType === 'dine-in' && (
                  <div className="pt-2 animate-in fade-in duration-200">
                    <label className="block text-4xs font-bold uppercase tracking-widest text-stone-400 mb-1">Enter Table Number</label>
                    <input
                      id="cart-table-input"
                      type="text"
                      required
                      value={tableNumber}
                      onChange={(e) => setTableNumber(e.target.value)}
                      placeholder="E.g., Table 1, Cozy Nook A"
                      className="block w-full rounded-xl border border-stone-300 py-1.5 px-3 text-xs text-stone-900 focus:border-rose-800 focus:outline-none"
                    />
                  </div>
                )}

                {orderType === 'delivery' && (
                  <div className="pt-2 animate-in fade-in duration-200">
                    <label className="block text-4xs font-bold uppercase tracking-widest text-stone-400 mb-1">Delivery Address</label>
                    <input
                      id="cart-address-input"
                      type="text"
                      required
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                      placeholder="E.g., 104 Walnut Street, Apt 3C"
                      className="block w-full rounded-xl border border-stone-300 py-1.5 px-3 text-xs text-stone-900 focus:border-rose-800 focus:outline-none"
                    />
                  </div>
                )}
              </div>

              {/* Promo Code Tray */}
              <div className="bg-white p-4 rounded-2xl border border-stone-200/80 space-y-2">
                <span className="block text-xxs font-bold uppercase tracking-wider text-stone-500">Apply Coupon</span>
                <div className="flex gap-2">
                  <input
                    id="promo-code-input"
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="E.g., BREWLOVE"
                    className="flex-1 block rounded-xl border border-stone-300 py-1.5 px-3 text-xs text-stone-900 focus:border-rose-800 focus:outline-none uppercase"
                  />
                  <button
                    type="button"
                    onClick={handleApplyPromo}
                    className="bg-stone-900 hover:bg-stone-800 text-white rounded-xl px-4 text-xs font-semibold focus:outline-none"
                  >
                    Apply
                  </button>
                </div>
                {promoError && (
                  <p className="text-3xs text-rose-700 font-semibold">{promoError}</p>
                )}
                {promoSuccess && (
                  <p className="text-3xs text-emerald-800 font-semibold flex items-center gap-1">
                    <Check className="h-3 w-3" /> {promoSuccess}
                  </p>
                )}
              </div>
            </>
          )}

        </div>

        {/* Pricing calculations details & Checkout trigger */}
        {cartItems.length > 0 && (
          <div className="border-t border-stone-200 bg-white p-4 space-y-4 shadow-lg">
            <div className="space-y-1.5 text-xs text-stone-600">
              
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-mono">${subtotal.toFixed(2)}</span>
              </div>

              {appliedDiscount > 0 && (
                <div className="flex justify-between text-emerald-800 font-semibold">
                  <span className="flex items-center gap-1">
                    <Percent className="h-3 w-3" />
                    Promo ({appliedDiscount}%)
                  </span>
                  <span className="font-mono">-${discountAmount.toFixed(2)}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>GST / Tax (8%)</span>
                <span className="font-mono">${tax.toFixed(2)}</span>
              </div>

              <div className="flex justify-between text-sm font-bold text-stone-900 pt-2 border-t border-stone-100">
                <span>Grand Total</span>
                <span className="font-mono text-base text-stone-950">${total.toFixed(2)}</span>
              </div>
            </div>

            {/* Check Out button */}
            <form onSubmit={handleCheckoutSubmit}>
              <button
                id="submit-checkout-btn"
                type="submit"
                className="w-full flex items-center justify-between rounded-xl bg-stone-900 hover:bg-stone-800 text-stone-50 py-3.5 px-4 font-semibold text-sm shadow-md transition-all focus:outline-none cursor-pointer"
              >
                <span>Complete Payment & Order</span>
                <span className="flex items-center gap-1">
                  ${total.toFixed(2)}
                  <ArrowRight className="h-4 w-4" />
                </span>
              </button>
            </form>

            <span className="block text-4xs text-stone-400 text-center uppercase tracking-widest font-semibold">
              ✨ Earns +10 Member Stars
            </span>
          </div>
        )}

      </div>
    </div>
  );
}
