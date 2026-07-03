import { MenuItem, Table, Review, DailyAnalytics } from './types';

export const INITIAL_MENU_ITEMS: MenuItem[] = [
  // COFFEE & BREWS
  {
    id: 'c1',
    name: 'Artisanal Double Espresso',
    description: 'Perfectly balanced, double-shot espresso using single-origin Ethiopian beans with notes of jasmine, peach, and black tea.',
    price: 3.50,
    category: 'coffee',
    image: 'https://images.unsplash.com/photo-1510972527409-cef19039728b?auto=format&fit=crop&q=80&w=600',
    isAvailable: true,
    rating: 4.8,
    prepTime: 3
  },
  {
    id: 'c2',
    name: 'Smoked Hazelnut Latte',
    description: 'Double shot espresso, creamy oat milk, infused with house-made roasted hazelnut syrup, finished with a dash of smoked sea salt.',
    price: 5.25,
    category: 'coffee',
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=600',
    isAvailable: true,
    rating: 4.9,
    prepTime: 4
  },
  {
    id: 'c3',
    name: 'Matcha Rose Velvet Latte',
    description: 'Ceremonial grade Japanese Uji matcha steamed with creamy almond milk, gently sweetened with delicate organic rose petal syrup.',
    price: 5.75,
    category: 'coffee',
    image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&q=80&w=600',
    isAvailable: true,
    isVegetarian: true,
    rating: 4.7,
    prepTime: 4
  },
  {
    id: 'c4',
    name: 'Cold-Drip Kyoto Cold Brew',
    description: 'Slow-steeped for 18 hours through Kyoto-style drip towers, serving notes of dark chocolate, berry, and a smooth, syrup-like body.',
    price: 4.75,
    category: 'coffee',
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&q=80&w=600',
    isAvailable: true,
    rating: 4.6,
    prepTime: 2
  },

  // HEARTY MEALS
  {
    id: 'm1',
    name: 'Truffle Wild Mushroom Pasta',
    description: 'Artisanal tagliatelle tossed with an assortment of forest chanterelle and cremini mushrooms, double cream, white truffle oil, and aged Pecorino.',
    price: 16.50,
    category: 'meals',
    image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&q=80&w=600',
    isAvailable: true,
    isVegetarian: true,
    rating: 4.9,
    prepTime: 12
  },
  {
    id: 'm2',
    name: 'Heart & Brew Signature Burger',
    description: 'Prime wagyu beef patty, molten smoked white cheddar, caramelized balsamic onions, butter lettuce, and house secret espresso-BBQ glaze on brioche.',
    price: 17.00,
    category: 'meals',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=600',
    isAvailable: true,
    isSpicy: true,
    rating: 4.9,
    prepTime: 10
  },
  {
    id: 'm3',
    name: 'Smoked Salmon Avocado Sourdough',
    description: 'Hickory-smoked Atlantic salmon over smashed Hass avocados, organic microgreens, heirloom cherry tomatoes, and poached farm egg on toasted rustic sourdough.',
    price: 14.50,
    category: 'meals',
    image: 'https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&q=80&w=600',
    isAvailable: true,
    rating: 4.7,
    prepTime: 8
  },
  {
    id: 'm4',
    name: 'Roasted Garden Harvest Bowl',
    description: 'Warm organic quinoa, fire-roasted sweet potatoes, charred broccoli, baby kale, chickpeas, maple-tahini dressing, and toasted pumpkin seeds.',
    price: 13.00,
    category: 'meals',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=600',
    isAvailable: true,
    isVegetarian: true,
    isGlutenFree: true,
    rating: 4.5,
    prepTime: 7
  },

  // DESSERTS
  {
    id: 'd1',
    name: 'Molten Lava Fondant',
    description: 'Rich dark Belgian chocolate cake with a warm liquid chocolate center, served with a scoop of organic Tahitian vanilla bean gelato.',
    price: 8.50,
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=600',
    isAvailable: true,
    isVegetarian: true,
    rating: 4.9,
    prepTime: 8
  },
  {
    id: 'd2',
    name: 'Salted Caramel Pecan Waffles',
    description: 'Crisp, golden Belgian waffles topped with caramelized pecan halves, vanilla whipped cream, and a generous drizzle of hot butterscotch sauce.',
    price: 9.00,
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1562376502-6f769499c886?auto=format&fit=crop&q=80&w=600',
    isAvailable: true,
    isVegetarian: true,
    rating: 4.8,
    prepTime: 6
  },
  {
    id: 'd3',
    name: 'Espresso-Infused Tiramisu Cake',
    description: 'Classic Italian ladyfingers soaked in our Kyoto cold brew and dark rum, layered with whipped sweet mascarpone cream and dusted with dark cocoa.',
    price: 7.75,
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&q=80&w=600',
    isAvailable: true,
    rating: 4.9,
    prepTime: 2
  },

  // SIGNATURE DRINKS
  {
    id: 'dk1',
    name: 'Hibiscus Lavender Fizz',
    description: 'Refreshing cold soda infused with wild organic hibiscus flowers, French lavender buds, fresh lime squeeze, and natural cane sugar.',
    price: 6.00,
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&q=80&w=600',
    isAvailable: true,
    isVegetarian: true,
    isGlutenFree: true,
    rating: 4.7,
    prepTime: 3
  },
  {
    id: 'dk2',
    name: 'Mango-Chili Nitro Cold Tea',
    description: 'Nitrogen-infused jasmine green tea blended with fresh sweet mango puree, complete with a tiny Tajín spiced rim for an exotic, fiery kick.',
    price: 6.50,
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&q=80&w=600',
    isAvailable: true,
    isSpicy: true,
    rating: 4.8,
    prepTime: 3
  }
];

export const INITIAL_TABLES: Table[] = [
  // window side tables
  { id: 't1', name: 'Table 1 (Window)', capacity: 2, type: 'window', status: 'available', x: 15, y: 25 },
  { id: 't2', name: 'Table 2 (Window)', capacity: 2, type: 'window', status: 'available', x: 15, y: 55 },
  { id: 't3', name: 'Table 3 (Window)', capacity: 4, type: 'window', status: 'available', x: 15, y: 85 },
  // cozy nooks
  { id: 't4', name: 'Cozy Nook A', capacity: 2, type: 'nook', status: 'available', x: 45, y: 20 },
  { id: 't5', name: 'Cozy Nook B', capacity: 2, type: 'nook', status: 'available', x: 45, y: 50 },
  // family booths
  { id: 't6', name: 'Heritage Booth', capacity: 6, type: 'booth', status: 'available', x: 80, y: 20 },
  { id: 't7', name: 'Whiskey Booth', capacity: 6, type: 'booth', status: 'available', x: 80, y: 50 },
  // garden view
  { id: 't8', name: 'Garden Terrace 1', capacity: 4, type: 'garden', status: 'available', x: 45, y: 85 },
  { id: 't9', name: 'Garden Terrace 2', capacity: 4, type: 'garden', status: 'available', x: 80, y: 85 }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'r1',
    author: 'Eleanor Vance',
    rating: 5,
    comment: 'The Smoked Hazelnut Latte is to die for! The touch of smoked sea salt perfectly balances the nuttiness. Beautiful interior, friendly baristas, and lovely ambient acoustic playlist. My new remote work spot.',
    date: 'June 28, 2026',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    isVerifiedPurchase: true
  },
  {
    id: 'r2',
    author: 'Daniel Craig',
    rating: 5,
    comment: 'Had the Wagyu Burger with espresso-BBQ glaze. Genuinely one of the best bistro burgers I have had in years. The texture was perfect and the glaze is extremely unique. Service was exceptionally prompt!',
    date: 'June 25, 2026',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    isVerifiedPurchase: true
  },
  {
    id: 'r3',
    author: 'Aria Takahashi',
    rating: 4,
    comment: 'Gorgeous aesthetics. I reserved the Garden Terrace table for a birthday brunch. The table picker applet was accurate and we loved the garden breeze. The Matcha Rose Velvet latte was beautiful, though slightly sweet for my preference.',
    date: 'June 22, 2026',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    isVerifiedPurchase: false
  }
];

export const MOCK_DAILY_ANALYTICS: DailyAnalytics[] = [
  { date: 'Mon', sales: 1240, ordersCount: 52, reservationsCount: 8, averageOrderValue: 23.8 },
  { date: 'Tue', sales: 1450, ordersCount: 61, reservationsCount: 11, averageOrderValue: 23.7 },
  { date: 'Wed', sales: 1680, ordersCount: 70, reservationsCount: 14, averageOrderValue: 24.0 },
  { date: 'Thu', sales: 1590, ordersCount: 65, reservationsCount: 10, averageOrderValue: 24.4 },
  { date: 'Fri', sales: 2450, ordersCount: 98, reservationsCount: 22, averageOrderValue: 25.0 },
  { date: 'Sat', sales: 3420, ordersCount: 132, reservationsCount: 35, averageOrderValue: 25.9 },
  { date: 'Sun', sales: 2980, ordersCount: 115, reservationsCount: 28, averageOrderValue: 25.9 }
];
