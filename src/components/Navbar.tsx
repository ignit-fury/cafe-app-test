import React, { useState } from 'react';
import { Coffee, ShieldCheck, ShoppingBag, Sparkles, Utensils, Calendar, Clock, MessageSquare, Menu, X, Award } from 'lucide-react';

interface NavbarProps {
  activeView: 'customer' | 'manager';
  setActiveView: (view: 'customer' | 'manager') => void;
  customerTab: 'home' | 'menu' | 'reserve' | 'track' | 'reviews';
  setCustomerTab: (tab: 'home' | 'menu' | 'reserve' | 'track' | 'reviews') => void;
  cartCount: number;
  onOpenCart: () => void;
  loyaltyStars: number;
  hasActiveOrders: boolean;
}

export default function Navbar({
  activeView,
  setActiveView,
  customerTab,
  setCustomerTab,
  cartCount,
  onOpenCart,
  loyaltyStars,
  hasActiveOrders,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav id="app-navbar" className="sticky top-0 z-40 w-full border-b border-stone-200 bg-stone-50/90 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          
          {/* Logo and Brand */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setActiveView('customer');
                setCustomerTab('home');
              }}
              className="flex items-center gap-2 text-left group focus:outline-none"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-rose-800 to-amber-600 text-stone-50 shadow-md transition-transform group-hover:scale-105">
                <Coffee className="h-5 w-5" />
              </div>
              <div>
                <span className="block font-sans text-lg font-bold tracking-tight text-stone-900">
                  Heart & Brew
                </span>
                <span className="block text-xxs font-mono uppercase tracking-widest text-amber-700 -mt-1 font-semibold">
                  Cafe & Restro
                </span>
              </div>
            </button>
          </div>

          {/* Central Navigation for Customer App */}
          {activeView === 'customer' && (
            <div className="hidden md:flex items-center gap-1">
              <button
                id="nav-btn-home"
                onClick={() => setCustomerTab('home')}
                className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                  customerTab === 'home'
                    ? 'bg-rose-50 text-rose-900'
                    : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'
                }`}
              >
                Home
              </button>
              <button
                id="nav-btn-menu"
                onClick={() => setCustomerTab('menu')}
                className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                  customerTab === 'menu'
                    ? 'bg-rose-50 text-rose-900'
                    : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'
                }`}
              >
                Menu
              </button>
              <button
                id="nav-btn-reserve"
                onClick={() => setCustomerTab('reserve')}
                className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors flex items-center gap-1.5 ${
                  customerTab === 'reserve'
                    ? 'bg-rose-50 text-rose-900'
                    : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'
                }`}
              >
                <Calendar className="h-4 w-4" />
                Book Table
              </button>
              <button
                id="nav-btn-track"
                onClick={() => setCustomerTab('track')}
                className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors flex items-center gap-1.5 relative ${
                  customerTab === 'track'
                    ? 'bg-rose-50 text-rose-900'
                    : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'
                }`}
              >
                <Clock className="h-4 w-4" />
                Track Order
                {hasActiveOrders && (
                  <span className="absolute -top-0.5 -right-0.5 flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
                  </span>
                )}
              </button>
              <button
                id="nav-btn-reviews"
                onClick={() => setCustomerTab('reviews')}
                className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors flex items-center gap-1.5 ${
                  customerTab === 'reviews'
                    ? 'bg-rose-50 text-rose-900'
                    : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'
                }`}
              >
                <MessageSquare className="h-4 w-4" />
                Reviews
              </button>
            </div>
          )}

          {/* Right Side Utility Controls */}
          <div className="flex items-center gap-3">
            
            {/* Loyalty points badge for customer view */}
            {activeView === 'customer' && (
              <div className="hidden sm:flex items-center gap-1.5 bg-amber-50 border border-amber-200 rounded-full py-1 px-3">
                <Award className="h-4 w-4 text-amber-600" />
                <span className="font-mono text-xs font-semibold text-amber-900">{loyaltyStars} Stars</span>
              </div>
            )}

            {/* Shopping Cart Trigger */}
            {activeView === 'customer' && (
              <button
                id="cart-trigger"
                onClick={onOpenCart}
                className="relative p-2 text-stone-600 hover:bg-stone-100 hover:text-stone-900 rounded-lg transition-colors focus:outline-none"
                aria-label="Shopping Cart"
              >
                <ShoppingBag className="h-5. w-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-rose-700 text-xxs font-bold text-white shadow-sm ring-2 ring-white">
                    {cartCount}
                  </span>
                )}
              </button>
            )}

            {/* Mode Toggle: Customer vs Administration */}
            <div className="h-6 w-[1px] bg-stone-300 hidden md:block"></div>

            <button
              id="view-toggle-btn"
              onClick={() => setActiveView(activeView === 'customer' ? 'manager' : 'customer')}
              className={`hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold tracking-wide uppercase transition-all shadow-xs ${
                activeView === 'manager'
                  ? 'bg-stone-900 text-stone-100 border-stone-900 hover:bg-stone-800'
                  : 'bg-white text-rose-900 border-rose-200 hover:bg-rose-50/50'
              }`}
            >
              {activeView === 'manager' ? (
                <>
                  <Utensils className="h-3.5 w-3.5" />
                  Client App
                </>
              ) : (
                <>
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Manager Hub
                </>
              )}
            </button>

            {/* Mobile menu trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-stone-600 hover:bg-stone-100 rounded-lg md:hidden transition-colors"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="border-b border-stone-200 bg-stone-50 px-4 py-3 md:hidden">
          {activeView === 'customer' ? (
            <div className="space-y-1">
              <button
                onClick={() => {
                  setCustomerTab('home');
                  setMobileMenuOpen(false);
                }}
                className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium ${
                  customerTab === 'home' ? 'bg-rose-50 text-rose-950' : 'text-stone-700'
                }`}
              >
                Home
              </button>
              <button
                onClick={() => {
                  setCustomerTab('menu');
                  setMobileMenuOpen(false);
                }}
                className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium ${
                  customerTab === 'menu' ? 'bg-rose-50 text-rose-950' : 'text-stone-700'
                }`}
              >
                Menu
              </button>
              <button
                onClick={() => {
                  setCustomerTab('reserve');
                  setMobileMenuOpen(false);
                }}
                className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium ${
                  customerTab === 'reserve' ? 'bg-rose-50 text-rose-950' : 'text-stone-700'
                }`}
              >
                Book Table
              </button>
              <button
                onClick={() => {
                  setCustomerTab('track');
                  setMobileMenuOpen(false);
                }}
                className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium ${
                  customerTab === 'track' ? 'bg-rose-50 text-rose-950' : 'text-stone-700'
                }`}
              >
                Track Order
              </button>
              <button
                onClick={() => {
                  setCustomerTab('reviews');
                  setMobileMenuOpen(false);
                }}
                className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium ${
                  customerTab === 'reviews' ? 'bg-rose-50 text-rose-950' : 'text-stone-700'
                }`}
              >
                Reviews
              </button>
            </div>
          ) : (
            <div className="py-2 text-stone-500 text-sm font-medium">
              You are viewing the Manager Dashboard console.
            </div>
          )}

          <div className="mt-4 border-t border-stone-200 pt-3">
            <button
              onClick={() => {
                setActiveView(activeView === 'customer' ? 'manager' : 'customer');
                setMobileMenuOpen(false);
              }}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-stone-900 py-2.5 px-4 text-center text-sm font-semibold text-stone-100 shadow-md"
            >
              {activeView === 'manager' ? (
                <>
                  <Utensils className="h-4 w-4" />
                  Return to Client App
                </>
              ) : (
                <>
                  <ShieldCheck className="h-4 w-4" />
                  Switch to Manager Hub
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
