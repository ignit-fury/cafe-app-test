export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'coffee' | 'meals' | 'desserts' | 'drinks';
  image: string;
  isAvailable: boolean;
  isVegetarian?: boolean;
  isSpicy?: boolean;
  isGlutenFree?: boolean;
  rating: number;
  prepTime: number; // in minutes
}

export interface CustomizeOptions {
  size: 'Small' | 'Medium' | 'Large';
  milkType: 'Whole Milk' | 'Oat Milk' | 'Almond Milk' | 'None';
  sweetness: 'None' | 'Less' | 'Regular' | 'Extra';
  temperature: 'Hot' | 'Iced';
}

export interface CartItem {
  id: string; // unique hash of item id + customization
  item: MenuItem;
  quantity: number;
  options: CustomizeOptions;
  specialInstructions?: string;
}

export type OrderStatus = 'pending' | 'preparing' | 'ready' | 'completed' | 'cancelled';
export type OrderType = 'dine-in' | 'pickup' | 'delivery';

export interface Order {
  id: string;
  customerName: string;
  customerPhone?: string;
  items: {
    menuItemId: string;
    name: string;
    price: number;
    quantity: number;
    options: Partial<CustomizeOptions>;
  }[];
  total: number;
  subtotal: number;
  tax: number;
  discount: number;
  type: OrderType;
  tableNumber?: string;
  deliveryAddress?: string;
  status: OrderStatus;
  timestamp: string;
  prepTimeRemaining?: number; // minutes remaining
}

export type TableType = 'nook' | 'window' | 'booth' | 'bar' | 'garden';

export interface Table {
  id: string;
  name: string;
  capacity: number;
  type: TableType;
  status: 'available' | 'reserved' | 'occupied';
  x: number; // percentage coordinate for visual map
  y: number; // percentage coordinate for visual map
}

export interface Reservation {
  id: string;
  customerName: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  tableId: string;
  tableName: string;
  status: 'confirmed' | 'checked-in' | 'completed' | 'cancelled';
  specialRequests?: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
  avatar: string;
  isVerifiedPurchase: boolean;
}

export interface DailyAnalytics {
  date: string;
  sales: number;
  ordersCount: number;
  reservationsCount: number;
  averageOrderValue: number;
}
