import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import CustomerHero from './components/CustomerHero';
import CustomerMenu from './components/CustomerMenu';
import CustomerReservation from './components/CustomerReservation';
import CustomerCart from './components/CustomerCart';
import CustomerTracking from './components/CustomerTracking';
import ReviewsList from './components/ReviewsList';
import ManagerDashboard from './components/ManagerDashboard';

import {
  INITIAL_MENU_ITEMS,
  INITIAL_TABLES,
  INITIAL_REVIEWS,
  MOCK_DAILY_ANALYTICS
} from './data';
import { MenuItem, Table, Reservation, Order, Review, CartItem, OrderType, CustomizeOptions } from './types';

export default function App() {
  // Views navigation
  const [activeView, setActiveView] = useState<'customer' | 'manager'>('customer');
  const [customerTab, setCustomerTab] = useState<'home' | 'menu' | 'reserve' | 'track' | 'reviews'>('home');

  // Shared application-wide States
  const [menuItems, setMenuItems] = useState<MenuItem[]>(() => {
    const saved = localStorage.getItem('hb_menu');
    return saved ? JSON.parse(saved) : INITIAL_MENU_ITEMS;
  });

  const [tables, setTables] = useState<Table[]>(() => {
    const saved = localStorage.getItem('hb_tables');
    return saved ? JSON.parse(saved) : INITIAL_TABLES;
  });

  const [reviews, setReviews] = useState<Review[]>(() => {
    const saved = localStorage.getItem('hb_reviews');
    return saved ? JSON.parse(saved) : INITIAL_REVIEWS;
  });

  const [reservations, setReservations] = useState<Reservation[]>(() => {
    const saved = localStorage.getItem('hb_reservations');
    if (saved) return JSON.parse(saved);

    // Initial default mock reservation so manager sees something
    return [
      {
        id: 'RES-8942',
        customerName: 'Marcus Aurelius',
        email: 'marcus@philosophy.org',
        phone: '(555) 304-9543',
        date: new Date().toISOString().split('T')[0],
        time: '19:00',
        guests: 4,
        tableId: 't3',
        tableName: 'Table 3 (Window)',
        status: 'confirmed',
        specialRequests: 'Prefers quiet area for philosophical dialogue.'
      }
    ];
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('hb_orders');
    if (saved) return JSON.parse(saved);

    // Initial default mock order so kitchen dashboard is active on startup
    return [
      {
        id: 'HB-7253',
        customerName: 'Marcus Aurelius',
        customerPhone: '(555) 304-9543',
        items: [
          {
            menuItemId: 'c2',
            name: 'Smoked Hazelnut Latte',
            price: 5.25,
            quantity: 2,
            options: { size: 'Medium', milkType: 'Oat Milk', sweetness: 'Regular', temperature: 'Hot' }
          },
          {
            menuItemId: 'm1',
            name: 'Truffle Wild Mushroom Pasta',
            price: 16.50,
            quantity: 1,
            options: {}
          }
        ],
        subtotal: 27.00,
        tax: 2.16,
        discount: 0,
        total: 29.16,
        type: 'dine-in',
        tableNumber: 'Table 3 (Window)',
        status: 'pending',
        timestamp: 'Today at 12:45 PM',
        prepTimeRemaining: 15
      }
    ];
  });

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('hb_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [loyaltyStars, setLoyaltyStars] = useState<number>(() => {
    const saved = localStorage.getItem('hb_loyalty');
    return saved ? parseInt(saved, 10) : 40; // Default loyalty points
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [weeklyAnalytics, setWeeklyAnalytics] = useState(MOCK_DAILY_ANALYTICS);

  // Synchronize state with LocalStorage for session persistence
  useEffect(() => {
    localStorage.setItem('hb_menu', JSON.stringify(menuItems));
  }, [menuItems]);

  useEffect(() => {
    localStorage.setItem('hb_tables', JSON.stringify(tables));
  }, [tables]);

  useEffect(() => {
    localStorage.setItem('hb_reviews', JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem('hb_reservations', JSON.stringify(reservations));
  }, [reservations]);

  useEffect(() => {
    localStorage.setItem('hb_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('hb_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('hb_loyalty', loyaltyStars.toString());
  }, [loyaltyStars]);

  // Handle active countdown of preparing orders (simulated remaining preparation timer)
  useEffect(() => {
    const interval = setInterval(() => {
      setOrders((prevOrders) =>
        prevOrders.map((ord) => {
          if (ord.status === 'preparing' && ord.prepTimeRemaining && ord.prepTimeRemaining > 1) {
            return {
              ...ord,
              prepTimeRemaining: ord.prepTimeRemaining - 1,
            };
          } else if (ord.status === 'preparing' && ord.prepTimeRemaining === 1) {
            // Auto-advance to ready once prep time hits zero
            return {
              ...ord,
              status: 'ready',
              prepTimeRemaining: 0,
            };
          }
          return ord;
        })
      );
    }, 30000); // decrement remaining time every 30 seconds

    return () => clearInterval(interval);
  }, []);

  // FRONTEND CUSTOMER OPERATION HANDLERS

  // Add customized item to cart
  const handleAddToCart = (
    item: MenuItem,
    quantity: number,
    options: CustomizeOptions,
    specialInstructions: string
  ) => {
    const optionHash = `${options.size}-${options.milkType}-${options.sweetness}-${options.temperature}`;
    const cartId = `${item.id}-${optionHash}`;

    setCartItems((prevCart) => {
      const existing = prevCart.find((ci) => ci.id === cartId);
      if (existing) {
        return prevCart.map((ci) =>
          ci.id === cartId ? { ...ci, quantity: ci.quantity + quantity } : ci
        );
      }
      return [
        ...prevCart,
        {
          id: cartId,
          item,
          quantity,
          options,
          specialInstructions: specialInstructions || undefined,
        },
      ];
    });

    setIsCartOpen(true); // Open the sliding drawer automatically
  };

  const handleUpdateCartQty = (cartItemId: string, change: number) => {
    setCartItems((prevCart) =>
      prevCart
        .map((ci) => {
          if (ci.id === cartItemId) {
            const nextQty = ci.quantity + change;
            return nextQty > 0 ? { ...ci, quantity: nextQty } : null;
          }
          return ci;
        })
        .filter((ci): ci is CartItem => ci !== null)
    );
  };

  const handleRemoveCartItem = (cartItemId: string) => {
    setCartItems((prevCart) => prevCart.filter((ci) => ci.id !== cartItemId));
  };

  // Checkout submission
  const handleCheckout = (
    orderType: OrderType,
    details: { tableNumber?: string; address?: string },
    promoDiscount: number
  ) => {
    const subtotal = cartItems.reduce((acc, curr) => acc + curr.item.price * curr.quantity, 0);
    const tax = (subtotal - promoDiscount) * 0.08;
    const total = subtotal - promoDiscount + tax;

    const formattedTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const formattedDate = new Date().toLocaleDateString([], { month: 'short', day: 'numeric' });
    const timestampStr = `${formattedDate}, ${formattedTime}`;

    const orderId = 'HB-' + Math.floor(1000 + Math.random() * 9000);

    const newOrder: Order = {
      id: orderId,
      customerName: details.tableNumber || 'Valued Guest',
      items: cartItems.map((ci) => ({
        menuItemId: ci.item.id,
        name: ci.item.name,
        price: ci.item.price,
        quantity: ci.quantity,
        options: ci.options,
      })),
      subtotal,
      tax,
      discount: promoDiscount,
      total,
      type: orderType,
      tableNumber: details.tableNumber,
      deliveryAddress: details.address,
      status: 'pending',
      timestamp: timestampStr,
      prepTimeRemaining: cartItems.reduce((max, ci) => Math.max(max, ci.item.prepTime), 5), // max prep time of items
    };

    setOrders((prev) => [...prev, newOrder]);
    
    // Increment member loyalty stars
    setLoyaltyStars((prev) => prev + 10);

    // Empty Shopping Cart
    setCartItems([]);

    // Route customer directly to order tracking tab
    setCustomerTab('track');
  };

  // Seating Reservation
  const handleMakeReservation = (resDetails: Omit<Reservation, 'id'>) => {
    const mockId = 'RES-' + Math.floor(1000 + Math.random() * 9000);
    const newRes: Reservation = {
      id: mockId,
      ...resDetails,
    };

    setReservations((prev) => [...prev, newRes]);

    // Set table status to reserved
    setTables((prevTables) =>
      prevTables.map((t) => (t.id === resDetails.tableId ? { ...t, status: 'reserved' } : t))
    );
  };

  // Review posting
  const handleAddReview = (newRev: Omit<Review, 'id' | 'date' | 'avatar' | 'isVerifiedPurchase'>) => {
    const mockId = 'r' + (reviews.length + 1);
    const formattedDate = new Date().toLocaleDateString([], { year: 'numeric', month: 'long', day: 'numeric' });
    
    const submittedReview: Review = {
      id: mockId,
      author: newRev.author,
      rating: newRev.rating,
      comment: newRev.comment,
      date: formattedDate,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      isVerifiedPurchase: true, // customer is inside active app
    };

    setReviews((prev) => [submittedReview, ...prev]);
  };


  // BACK-OFFICE MANAGER HUD OPERATION HANDLERS

  const handleUpdateOrderStatus = (orderId: string, newStatus: Order['status']) => {
    setOrders((prevOrders) =>
      prevOrders.map((ord) => (ord.id === orderId ? { ...ord, status: newStatus } : ord))
    );

    // If order was cancelled, adjust any associated reservation (if dining at table)
    if (newStatus === 'completed' || newStatus === 'cancelled') {
      // Complete orders can trigger weekly chart updates
      const latestOrder = orders.find((o) => o.id === orderId);
      if (latestOrder && newStatus === 'completed') {
        const todayStr = new Date().toLocaleDateString([], { weekday: 'short' });
        setWeeklyAnalytics((prevCharts) =>
          prevCharts.map((day) => {
            if (day.date === todayStr) {
              return {
                ...day,
                sales: day.sales + latestOrder.total,
                ordersCount: day.ordersCount + 1,
              };
            }
            return day;
          })
        );
      }
    }
  };

  const handleUpdateReservationStatus = (resId: string, newStatus: Reservation['status']) => {
    setReservations((prevRes) =>
      prevRes.map((res) => (res.id === resId ? { ...res, status: newStatus } : res))
    );

    // Free the table if reservation is released / cancelled / completed
    const targetRes = reservations.find((r) => r.id === resId);
    if (targetRes && (newStatus === 'completed' || newStatus === 'cancelled')) {
      setTables((prevTables) =>
        prevTables.map((t) => (t.id === targetRes.tableId ? { ...t, status: 'available' } : t))
      );
    } else if (targetRes && newStatus === 'checked-in') {
      setTables((prevTables) =>
        prevTables.map((t) => (t.id === targetRes.tableId ? { ...t, status: 'occupied' } : t))
      );
    }
  };

  // Modifying menu details (pricing/stock availability)
  const handleUpdateMenuItem = (updatedItem: MenuItem) => {
    setMenuItems((prevItems) =>
      prevItems.map((item) => (item.id === updatedItem.id ? updatedItem : item))
    );
  };

  // Adding new recipe/drink to catalog
  const handleAddMenuItem = (newItem: Omit<MenuItem, 'id' | 'rating'>) => {
    const mockId = 'm-' + (menuItems.length + 1);
    const completedItem: MenuItem = {
      id: mockId,
      rating: 4.8, // defaults
      ...newItem,
    };

    setMenuItems((prev) => [...prev, completedItem]);
  };


  const hasActiveOrders = orders.some(
    (o) => o.status === 'pending' || o.status === 'preparing' || o.status === 'ready'
  );

  return (
    <div id="application-root" className="min-h-screen bg-stone-50 flex flex-col font-sans antialiased text-stone-800">
      
      {/* Unified Navigation Header */}
      <Navbar
        activeView={activeView}
        setActiveView={setActiveView}
        customerTab={customerTab}
        setCustomerTab={setCustomerTab}
        cartCount={cartItems.reduce((sum, ci) => sum + ci.quantity, 0)}
        onOpenCart={() => setIsCartOpen(true)}
        loyaltyStars={loyaltyStars}
        hasActiveOrders={hasActiveOrders}
      />

      {/* Main Body */}
      <main className="flex-grow">
        {activeView === 'customer' ? (
          /* CUSTOMER VIEWS */
          <>
            {customerTab === 'home' && (
              <CustomerHero
                onExploreMenu={() => setCustomerTab('menu')}
                onBookTable={() => setCustomerTab('reserve')}
                onViewReviews={() => setCustomerTab('reviews')}
              />
            )}

            {customerTab === 'menu' && (
              <CustomerMenu
                menuItems={menuItems}
                onAddToCart={handleAddToCart}
              />
            )}

            {customerTab === 'reserve' && (
              <CustomerReservation
                tables={tables}
                onMakeReservation={handleMakeReservation}
                activeReservations={reservations}
              />
            )}

            {customerTab === 'track' && (
              <CustomerTracking
                orders={orders}
              />
            )}

            {customerTab === 'reviews' && (
              <ReviewsList
                reviews={reviews}
                onAddReview={handleAddReview}
              />
            )}
          </>
        ) : (
          /* BACK-OFFICE OPERATIONS HUB */
          <ManagerDashboard
            orders={orders}
            reservations={reservations}
            menuItems={menuItems}
            tables={tables}
            weeklyAnalytics={weeklyAnalytics}
            onUpdateOrderStatus={handleUpdateOrderStatus}
            onUpdateReservationStatus={handleUpdateReservationStatus}
            onUpdateMenuItem={handleUpdateMenuItem}
            onAddMenuItem={handleAddMenuItem}
          />
        )}
      </main>

      {/* Shopping Cart Sliding Drawer */}
      <CustomerCart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onCheckout={handleCheckout}
      />

      {/* FOOTER */}
      <footer className={`py-6 text-center border-t border-stone-200 bg-white ${activeView === 'manager' ? 'bg-stone-950 border-stone-900 text-stone-500' : 'text-stone-400'}`}>
        <p className="text-xxs uppercase tracking-widest font-mono font-bold">
          © 2026 Heart & Brew Cafe and Restro • Artisanal Roastery & Fine Gastronomy
        </p>
      </footer>

    </div>
  );
}
