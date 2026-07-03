import React, { useState, useMemo } from 'react';
import { Search, Flame, Leaf, Coffee, Sliders, ChevronRight, X, AlertCircle, Plus, Minus, Check } from 'lucide-react';
import { MenuItem, CustomizeOptions, CartItem } from '../types';

interface CustomerMenuProps {
  menuItems: MenuItem[];
  onAddToCart: (item: MenuItem, quantity: number, options: CustomizeOptions, specialInstructions: string) => void;
}

export default function CustomerMenu({ menuItems, onAddToCart }: CustomerMenuProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'coffee' | 'meals' | 'desserts' | 'drinks'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Dietary filters
  const [showVegetarianOnly, setShowVegetarianOnly] = useState(false);
  const [showGlutenFreeOnly, setShowGlutenFreeOnly] = useState(false);
  const [showSpicyOnly, setShowSpicyOnly] = useState(false);

  // Customization modal state
  const [customizingItem, setCustomizingItem] = useState<MenuItem | null>(null);
  const [customQty, setCustomQty] = useState(1);
  const [customInstructions, setCustomInstructions] = useState('');
  const [customOptions, setCustomOptions] = useState<CustomizeOptions>({
    size: 'Medium',
    milkType: 'Whole Milk',
    sweetness: 'Regular',
    temperature: 'Hot',
  });

  // Filter items
  const filteredItems = useMemo(() => {
    return menuItems.filter((item) => {
      // Category match
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }
      // Search match
      if (searchQuery && !item.name.toLowerCase().includes(searchQuery.toLowerCase()) && !item.description.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false;
      }
      // Dietary filter match
      if (showVegetarianOnly && !item.isVegetarian) {
        return false;
      }
      if (showGlutenFreeOnly && !item.isGlutenFree) {
        return false;
      }
      if (showSpicyOnly && !item.isSpicy) {
        return false;
      }
      return true;
    });
  }, [menuItems, selectedCategory, searchQuery, showVegetarianOnly, showGlutenFreeOnly, showSpicyOnly]);

  // Open customization modal
  const handleOpenCustomize = (item: MenuItem) => {
    setCustomizingItem(item);
    setCustomQty(1);
    setCustomInstructions('');
    // Smart default choices depending on category
    setCustomOptions({
      size: 'Medium',
      milkType: item.category === 'coffee' ? 'Whole Milk' : 'None',
      sweetness: item.category === 'coffee' || item.category === 'drinks' ? 'Regular' : 'None',
      temperature: item.category === 'coffee' ? 'Hot' : 'Iced', // Default to iced for signature drinks
    });
  };

  // Confirm and Add to Cart
  const handleConfirmAdd = () => {
    if (!customizingItem) return;
    onAddToCart(customizingItem, customQty, customOptions, customInstructions);
    setCustomizingItem(null);
  };

  const categories: { value: 'all' | 'coffee' | 'meals' | 'desserts' | 'drinks'; label: string }[] = [
    { value: 'all', label: 'Full Menu' },
    { value: 'coffee', label: 'Coffee & Brews' },
    { value: 'meals', label: 'Hearty Meals' },
    { value: 'desserts', label: 'Signature Desserts' },
    { value: 'drinks', label: 'Bespoke Drinks' },
  ];

  return (
    <div id="customer-menu-section" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      
      {/* Title */}
      <div className="text-center md:text-left mb-8 border-b border-stone-200 pb-5">
        <h2 className="font-sans text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">
          The Heart & Brew Collection
        </h2>
        <p className="mt-2 text-sm text-stone-500">
          Handcrafted espresso drinks, slow cold brews, curated plates, and molten baked sweet specialties.
        </p>
      </div>

      {/* Control Panel: Search & Categories */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-center mb-8">
        
        {/* Search */}
        <div className="relative md:col-span-4">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <Search className="h-5 w-5 text-stone-400" />
          </div>
          <input
            id="menu-search-input"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search our delicious range..."
            className="block w-full rounded-xl border border-stone-300 bg-white py-2.5 pl-10 pr-4 text-sm text-stone-900 placeholder-stone-400 transition-colors focus:border-rose-800 focus:outline-none focus:ring-1 focus:ring-rose-800"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute inset-y-0 right-0 flex items-center pr-3 text-stone-400 hover:text-stone-600 focus:outline-none"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Categories Bar */}
        <div className="flex overflow-x-auto gap-2 py-1 scrollbar-none md:col-span-8 justify-start md:justify-end">
          {categories.map((cat) => (
            <button
              key={cat.value}
              id={`cat-btn-${cat.value}`}
              onClick={() => setSelectedCategory(cat.value)}
              className={`whitespace-nowrap px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-full border transition-all cursor-pointer focus:outline-none ${
                selectedCategory === cat.value
                  ? 'bg-rose-800 text-stone-50 border-rose-800 shadow-sm'
                  : 'bg-white text-stone-600 border-stone-200 hover:bg-stone-50'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Dietary Filtering Chips */}
      <div className="flex flex-wrap items-center gap-2 mb-8 bg-stone-100/60 p-3 rounded-2xl border border-stone-200/80">
        <span className="flex items-center gap-1 text-xs font-bold text-stone-500 uppercase tracking-wider pl-1 mr-2">
          <Sliders className="h-3.5 w-3.5" />
          Dietary Filters:
        </span>
        
        <button
          onClick={() => setShowVegetarianOnly(!showVegetarianOnly)}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all border cursor-pointer focus:outline-none ${
            showVegetarianOnly
              ? 'bg-emerald-800 text-white border-emerald-800 shadow-xs'
              : 'bg-white text-stone-600 border-stone-200 hover:bg-stone-50'
          }`}
        >
          <Leaf className={`h-3.5 w-3.5 ${showVegetarianOnly ? 'text-white' : 'text-emerald-600'}`} />
          Vegetarian Only
        </button>

        <button
          onClick={() => setShowGlutenFreeOnly(!showGlutenFreeOnly)}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all border cursor-pointer focus:outline-none ${
            showGlutenFreeOnly
              ? 'bg-amber-800 text-white border-amber-800 shadow-xs'
              : 'bg-white text-stone-600 border-stone-200 hover:bg-stone-50'
          }`}
        >
          <span className="text-xxs font-mono font-bold leading-none border border-current rounded px-0.5 mr-0.5">GF</span>
          Gluten Free
        </button>

        <button
          onClick={() => setShowSpicyOnly(!showSpicyOnly)}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all border cursor-pointer focus:outline-none ${
            showSpicyOnly
              ? 'bg-rose-700 text-white border-rose-700 shadow-xs'
              : 'bg-white text-stone-600 border-stone-200 hover:bg-stone-50'
          }`}
        >
          <Flame className={`h-3.5 w-3.5 ${showSpicyOnly ? 'text-white' : 'text-rose-600'}`} />
          Spicy Specialties
        </button>

        {(showVegetarianOnly || showGlutenFreeOnly || showSpicyOnly) && (
          <button
            onClick={() => {
              setShowVegetarianOnly(false);
              setShowGlutenFreeOnly(false);
              setShowSpicyOnly(false);
            }}
            className="text-xs font-bold text-rose-800 hover:text-rose-950 px-2 py-1 ml-auto focus:outline-none cursor-pointer"
          >
            Clear Filters
          </button>
        )}
      </div>

      {/* Grid of Menu Items */}
      {filteredItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 bg-white border border-stone-200 rounded-3xl p-8 shadow-xs">
          <AlertCircle className="h-10 w-10 text-stone-300 mb-3" />
          <h3 className="font-sans text-lg font-bold text-stone-900">No items match your criteria</h3>
          <p className="text-sm text-stone-500 text-center max-w-sm mt-1">
            Try resetting your dietary search parameters or searching for a different keyword.
          </p>
        </div>
      ) : (
        <div id="menu-items-grid" className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              id={`menu-card-${item.id}`}
              className={`flex flex-col justify-between overflow-hidden rounded-2xl border bg-white shadow-xs transition-all hover:shadow-md hover:-translate-y-0.5 ${
                item.isAvailable ? 'border-stone-200' : 'border-stone-200 bg-stone-50/50 opacity-75'
              }`}
            >
              
              {/* Image & Badges */}
              <div className="relative h-48 w-full bg-stone-100 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  referrerPolicy="no-referrer"
                />

                {/* Left floating badges */}
                <div className="absolute left-3 top-3 flex flex-col gap-1.5">
                  {item.isVegetarian && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-3xs font-extrabold uppercase tracking-wider text-emerald-800 border border-emerald-100">
                      <Leaf className="h-3 w-3" /> Veg
                    </span>
                  )}
                  {item.isGlutenFree && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-3xs font-extrabold uppercase tracking-wider text-amber-800 border border-amber-100">
                      GF
                    </span>
                  )}
                  {item.isSpicy && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2.5 py-1 text-3xs font-extrabold uppercase tracking-wider text-rose-800 border border-rose-100">
                      <Flame className="h-3 w-3" /> Spicy
                    </span>
                  )}
                </div>

                {/* Stock Out Overlay */}
                {!item.isAvailable && (
                  <div className="absolute inset-0 bg-stone-900/60 backdrop-blur-3xs flex items-center justify-center">
                    <span className="bg-stone-900 text-stone-100 border border-stone-800 rounded-lg py-1 px-3 text-xs font-bold uppercase tracking-wider shadow-md">
                      Sold Out
                    </span>
                  </div>
                )}
              </div>

              {/* Contents */}
              <div className="flex-1 p-5 text-left flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-3xs uppercase font-mono tracking-widest text-amber-700 font-semibold">
                      {item.category === 'coffee' ? 'Coffee Brew' : item.category === 'meals' ? 'Warm Plates' : item.category === 'desserts' ? 'Molten Baked' : 'Bespoke Drinks'}
                    </span>
                    <span className="text-xs font-bold text-stone-500 flex items-center gap-0.5">
                      ★ {item.rating}
                    </span>
                  </div>

                  <h3 className="font-sans text-base font-bold text-stone-900 mt-1 line-clamp-1">
                    {item.name}
                  </h3>

                  <p className="text-xs text-stone-500 mt-1.5 leading-relaxed line-clamp-2">
                    {item.description}
                  </p>
                </div>

                {/* Footer Controls */}
                <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between">
                  <span className="font-mono text-base font-extrabold text-stone-900">
                    ${item.price.toFixed(2)}
                  </span>

                  {item.isAvailable ? (
                    <button
                      onClick={() => handleOpenCustomize(item)}
                      className="flex items-center gap-1 rounded-xl bg-stone-900 px-3.5 py-1.5 text-xs font-semibold text-stone-50 hover:bg-stone-800 transition-colors focus:outline-none"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Add to Cart
                    </button>
                  ) : (
                    <button
                      disabled
                      className="rounded-xl border border-stone-200 bg-stone-100/50 px-3.5 py-1.5 text-xs font-semibold text-stone-400 focus:outline-none"
                    >
                      Out of stock
                    </button>
                  )}
                </div>
              </div>

            </div>
          ))}
        </div>
      )}

      {/* CUSTOMIZATION OVERLAY / MODAL */}
      {customizingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/60 backdrop-blur-xs p-4">
          <div className="w-full max-w-lg rounded-3xl bg-white shadow-2xl overflow-hidden border border-stone-200 animate-in fade-in zoom-in duration-200">
            
            {/* Header */}
            <div className="relative h-44 bg-stone-100">
              <img
                src={customizingItem.image}
                alt={customizingItem.name}
                className="h-full w-full object-cover"
                referrerPolicy="no-referrer"
              />
              <button
                onClick={() => setCustomizingItem(null)}
                className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-stone-900/70 text-white hover:bg-stone-900 transition-colors focus:outline-none"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-stone-950/80 to-transparent p-5 text-left">
                <span className="text-xxs font-mono font-bold uppercase tracking-widest text-amber-400">Customize Order</span>
                <h3 className="font-sans text-xl font-extrabold text-white mt-0.5">
                  {customizingItem.name}
                </h3>
              </div>
            </div>

            {/* Scrollable Customizer Panel */}
            <div className="max-h-[350px] overflow-y-auto p-6 text-left space-y-5">
              
              {/* Coffee and beverage exclusive customizations */}
              {(customizingItem.category === 'coffee' || customizingItem.category === 'drinks') && (
                <>
                  {/* Size Choice */}
                  <div className="space-y-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-stone-500">Select Size</label>
                    <div className="grid grid-cols-3 gap-2">
                      {(['Small', 'Medium', 'Large'] as const).map((sz) => (
                        <button
                          key={sz}
                          onClick={() => setCustomOptions({ ...customOptions, size: sz })}
                          className={`py-2 px-3 text-xs font-semibold rounded-xl border text-center transition-all focus:outline-none ${
                            customOptions.size === sz
                              ? 'bg-rose-800 text-white border-rose-800 shadow-xs'
                              : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
                          }`}
                        >
                          {sz}
                          <span className="block text-4xs font-mono font-normal opacity-75 mt-0.5">
                            {sz === 'Small' ? '8 oz' : sz === 'Medium' ? '12 oz' : '16 oz'}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Temperature Choice for Coffee */}
                  {customizingItem.category === 'coffee' && (
                    <div className="space-y-2">
                      <label className="block text-xs font-bold uppercase tracking-wider text-stone-500">Temperature</label>
                      <div className="grid grid-cols-2 gap-2">
                        {(['Hot', 'Iced'] as const).map((temp) => (
                          <button
                            key={temp}
                            onClick={() => setCustomOptions({ ...customOptions, temperature: temp })}
                            className={`py-2.5 px-3 text-xs font-semibold rounded-xl border text-center transition-all focus:outline-none ${
                              customOptions.temperature === temp
                                ? 'bg-rose-800 text-white border-rose-800 shadow-xs'
                                : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
                            }`}
                          >
                            {temp === 'Hot' ? '🔥 Steamed Hot' : '❄️ Chilled Iced'}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Milk selection (Exclusive to Coffee Category) */}
                  {customizingItem.category === 'coffee' && (
                    <div className="space-y-2">
                      <label className="block text-xs font-bold uppercase tracking-wider text-stone-500">Choice of Milk</label>
                      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                        {(['Whole Milk', 'Oat Milk', 'Almond Milk', 'None'] as const).map((milk) => (
                          <button
                            key={milk}
                            onClick={() => setCustomOptions({ ...customOptions, milkType: milk })}
                            className={`py-2 px-2 text-3xs font-bold rounded-xl border text-center transition-all focus:outline-none ${
                              customOptions.milkType === milk
                                ? 'bg-rose-800 text-white border-rose-800'
                                : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
                            }`}
                          >
                            {milk}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Sweetness Selector */}
                  <div className="space-y-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-stone-500">Sweetness Level</label>
                    <div className="grid grid-cols-4 gap-2">
                      {(['None', 'Less', 'Regular', 'Extra'] as const).map((sweet) => (
                        <button
                          key={sweet}
                          onClick={() => setCustomOptions({ ...customOptions, sweetness: sweet })}
                          className={`py-2 px-2 text-3xs font-bold rounded-xl border text-center transition-all focus:outline-none ${
                            customOptions.sweetness === sweet
                              ? 'bg-rose-800 text-white border-rose-800'
                              : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
                          }`}
                        >
                          {sweet}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {/* Special instructions textbox */}
              <div className="space-y-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-500">Special Instructions</label>
                <textarea
                  value={customInstructions}
                  onChange={(e) => setCustomInstructions(e.target.value)}
                  placeholder="E.g., No onions, extra ice, oat milk substitution, etc."
                  rows={2}
                  className="block w-full rounded-xl border border-stone-300 bg-white p-3 text-xs text-stone-900 placeholder-stone-400 focus:border-rose-800 focus:outline-none focus:ring-1 focus:ring-rose-800"
                />
              </div>

              {/* Quantity Selector */}
              <div className="flex items-center justify-between p-3.5 bg-stone-100/60 rounded-2xl border border-stone-200/80">
                <span className="text-xs font-bold uppercase tracking-wider text-stone-500">Select Quantity</span>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setCustomQty(Math.max(1, customQty - 1))}
                    className="flex h-8 w-8 items-center justify-center rounded-xl border border-stone-300 bg-white text-stone-600 hover:bg-stone-100 focus:outline-none cursor-pointer"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="font-mono text-base font-bold text-stone-900 w-6 text-center">
                    {customQty}
                  </span>
                  <button
                    onClick={() => setCustomQty(customQty + 1)}
                    className="flex h-8 w-8 items-center justify-center rounded-xl border border-stone-300 bg-white text-stone-600 hover:bg-stone-100 focus:outline-none cursor-pointer"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>

            </div>

            {/* Total and Submit Footer */}
            <div className="border-t border-stone-200 bg-stone-50 p-5 flex items-center justify-between">
              <div>
                <span className="block text-xxs font-mono uppercase tracking-widest text-stone-500">Total Price</span>
                <span className="font-mono text-xl font-extrabold text-stone-900">
                  ${(customizingItem.price * customQty).toFixed(2)}
                </span>
              </div>
              
              <button
                id="add-custom-confirm-btn"
                onClick={handleConfirmAdd}
                className="flex items-center gap-2 rounded-xl bg-stone-900 py-3 px-6 text-sm font-semibold text-white shadow-md hover:bg-stone-800 transition-colors focus:outline-none"
              >
                <Check className="h-4 w-4 text-emerald-400" />
                Add to Cart
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
