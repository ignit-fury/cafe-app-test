import React from 'react';
import { Coffee, Calendar, MapPin, Sparkles, Award, Clock } from 'lucide-react';

interface CustomerHeroProps {
  onExploreMenu: () => void;
  onBookTable: () => void;
  onViewReviews: () => void;
}

export default function CustomerHero({ onExploreMenu, onBookTable, onViewReviews }: CustomerHeroProps) {
  return (
    <div id="customer-hero-section" className="relative overflow-hidden bg-stone-50 py-12 md:py-20">
      
      {/* Decorative Warm Background Blurs */}
      <div className="absolute top-0 left-1/4 h-[400px] w-[400px] rounded-full bg-amber-100/40 blur-3xl" />
      <div className="absolute bottom-10 right-1/4 h-[300px] w-[300px] rounded-full bg-rose-100/30 blur-2xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid: Visuals + Copy */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          
          {/* Hero Copy (Left 7 Columns) */}
          <div className="lg:col-span-7 text-left space-y-6">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-800 border border-rose-100">
              <Sparkles className="h-3.5 w-3.5 text-rose-600" />
              <span>Artisanal Coffee & Hearty Gastronomy</span>
            </div>

            <h1 className="font-sans text-4xl font-extrabold tracking-tight text-stone-900 sm:text-5xl md:text-6xl">
              Where <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-800 to-amber-600">Passion</span> Meets
              <br className="hidden sm:inline" /> Every Single Brew.
            </h1>

            <p className="max-w-xl text-base text-stone-600 md:text-lg leading-relaxed">
              Welcome to <span className="font-semibold text-stone-800">Heart & Brew</span>, a boutique sanctuary where slow Kyoto cold drip meet curated sourdough creations, savory bistro grills, and warm ambient community spaces.
            </p>

            {/* Call to Actions */}
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                id="hero-btn-menu"
                onClick={onExploreMenu}
                className="flex items-center gap-2 rounded-xl bg-stone-900 px-6 py-3.5 text-sm font-semibold text-stone-50 shadow-md transition-all hover:bg-stone-800 hover:shadow-lg focus:outline-none"
              >
                <Coffee className="h-4.5 w-4.5" />
                Explore the Menu
              </button>
              <button
                id="hero-btn-reserve"
                onClick={onBookTable}
                className="flex items-center gap-2 rounded-xl border border-stone-300 bg-white px-6 py-3.5 text-sm font-semibold text-stone-700 transition-all hover:bg-stone-50 hover:border-stone-400 focus:outline-none"
              >
                <Calendar className="h-4.5 w-4.5 text-rose-700" />
                Reserve your Table
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-stone-200 max-w-lg">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-stone-100 text-rose-800">
                  <Award className="h-4 w-4" />
                </div>
                <div>
                  <span className="block font-mono text-sm font-bold text-stone-900">4.9 ★</span>
                  <span className="block text-xxs uppercase tracking-wider text-stone-500 font-semibold">1,200+ Reviews</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-stone-100 text-amber-700">
                  <Clock className="h-4 w-4" />
                </div>
                <div>
                  <span className="block font-sans text-sm font-bold text-stone-900">18 hr</span>
                  <span className="block text-xxs uppercase tracking-wider text-stone-500 font-semibold">Kyoto Slow Drip</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-stone-100 text-emerald-800">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <span className="block font-sans text-sm font-bold text-stone-900">Organic</span>
                  <span className="block text-xxs uppercase tracking-wider text-stone-500 font-semibold">Locally Sourced</span>
                </div>
              </div>
            </div>
          </div>

          {/* Hero Images Grid (Right 5 Columns) */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0">
            <div className="relative mx-auto max-w-[380px] sm:max-w-md lg:max-w-none">
              
              {/* Backing Card decoration */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-amber-200/50 to-rose-200/50 blur-lg transform rotate-3 scale-105" />

              {/* Primary image */}
              <div className="relative rounded-2xl overflow-hidden shadow-xl border-4 border-white bg-stone-100">
                <img
                  src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=800"
                  alt="Cozy Heart and Brew interior ambiance"
                  className="h-72 w-full object-cover sm:h-96"
                  referrerPolicy="no-referrer"
                />
                
                {/* Floating Card: Specials Offer */}
                <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-stone-900/90 backdrop-blur-xs p-4 border border-stone-800 text-left shadow-lg">
                  <span className="text-xxs font-mono uppercase tracking-widest text-amber-400 font-bold">Limited Signature Edition</span>
                  <h3 className="font-sans text-sm font-bold text-stone-100 mt-1">Kyoto Cold-Drip Coffee Tiramisu</h3>
                  <p className="text-xs text-stone-300 mt-0.5">Classic Italian recipe infused with our premium slow Kyoto cold-drip extract. Heaven in a cup.</p>
                  <div className="mt-2.5 flex items-center justify-between">
                    <span className="font-mono text-sm font-extrabold text-amber-300">$7.75</span>
                    <button
                      onClick={onExploreMenu}
                      className="text-xs font-semibold text-white bg-rose-700/80 hover:bg-rose-700 py-1 px-3 rounded-lg transition-colors focus:outline-none"
                    >
                      Order Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Quick Promotional Banners */}
        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          
          <div className="flex flex-col justify-between p-6 rounded-2xl bg-gradient-to-b from-stone-50 to-stone-100 border border-stone-200 text-left transition-transform hover:-translate-y-1">
            <div>
              <span className="font-mono text-xxs font-bold uppercase tracking-widest text-rose-700">Brew Member Promotion</span>
              <h4 className="font-sans text-base font-bold text-stone-900 mt-1">Unlock 15% Off Your First Order</h4>
              <p className="text-xs text-stone-600 mt-2">Apply promo code <span className="font-mono bg-stone-200 px-1.5 py-0.5 rounded font-bold text-stone-800">BREWLOVE</span> in checkout tray.</p>
            </div>
            <button
              onClick={onExploreMenu}
              className="text-left text-xs font-semibold text-rose-800 hover:text-rose-950 mt-4 focus:outline-none"
            >
              Claim discount &rarr;
            </button>
          </div>

          <div className="flex flex-col justify-between p-6 rounded-2xl bg-gradient-to-b from-stone-50 to-stone-100 border border-stone-200 text-left transition-transform hover:-translate-y-1">
            <div>
              <span className="font-mono text-xxs font-bold uppercase tracking-widest text-amber-700">Digital Loyalty Club</span>
              <h4 className="font-sans text-base font-bold text-stone-900 mt-1">Every Sip Earns Stars</h4>
              <p className="text-xs text-stone-600 mt-2">Get 10 stars with every coffee purchased. Redeem stars for free pastries or artisanal premium brews.</p>
            </div>
            <div className="flex items-center gap-1 mt-4">
              <span className="text-xs font-semibold text-amber-800">Start collecting today</span>
            </div>
          </div>

          <div className="flex flex-col justify-between p-6 rounded-2xl bg-gradient-to-b from-stone-50 to-stone-100 border border-stone-200 text-left transition-transform hover:-translate-y-1 sm:col-span-2 lg:col-span-1">
            <div>
              <span className="font-mono text-xxs font-bold uppercase tracking-widest text-stone-500">Live Table Planner</span>
              <h4 className="font-sans text-base font-bold text-stone-900 mt-1">Guarantee Your Perfect Nook</h4>
              <p className="text-xs text-stone-600 mt-2">Select exact table slots live on our visual cafe floor plan. No long queues, no surprises.</p>
            </div>
            <button
              onClick={onBookTable}
              className="text-left text-xs font-semibold text-stone-800 hover:text-stone-950 mt-4 focus:outline-none"
            >
              Book a table now &rarr;
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
