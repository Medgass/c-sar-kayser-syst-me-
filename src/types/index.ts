export type UserTier = 'Silver' | 'Gold' | 'Platinum';

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  birthday?: string;
  loyaltyPoints: number;
  tier: UserTier;
  memberSince: string;
  preferences: {
    allergies?: string[];
    favoriteItems?: string[];
  };
  totalSpent: number;
  visitCount: number;
  lastVisit?: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'Boissons' | 'Pâtisserie' | 'Salé' | 'Petit déjeuner';
  image: string;
  available: boolean;
  stock: number;
  salesVelocity: 'fast' | 'normal' | 'slow';
  discount?: number;
}

export interface Order {
  id: string;
  userId: string;
  tableNumber?: string;
  items: OrderItem[];
  total: number;
  status: 'pending' | 'preparing' | 'ready' | 'completed' | 'paid';
  timestamp: string;
  loyaltyPointsEarned: number;
}

export interface OrderItem {
  menuItemId: string;
  name: string;
  quantity: number;
  price: number;
  options?: string[];
}

export interface Mission {
  id: string;
  title: string;
  description: string;
  points: number;
  completed: boolean;
  type: 'social' | 'order' | 'visit' | 'review';
  icon: string;
  expiresAt?: string;
}

export interface Reward {
  id: string;
  name: string;
  description: string;
  pointsCost: number;
  type: 'discount' | 'freeItem' | 'upgrade';
  value: string;
  available: boolean;
}

export interface Campaign {
  id: string;
  name: string;
  type: 'birthday' | 'inactive' | 'vip' | 'event' | 'reactivation';
  status: 'active' | 'scheduled' | 'completed';
  targetSegment: string;
  message: string;
  offer?: string;
  sentCount: number;
  openRate: number;
  conversionRate: number;
  scheduledDate?: string;
}

export interface CustomerSegment {
  id: string;
  name: string;
  criteria: string;
  customerCount: number;
  averageValue: number;
  color: string;
}

export interface StockAlert {
  id: string;
  itemId: string;
  itemName: string;
  currentStock: number;
  recommendedAction: string;
  severity: 'low' | 'medium' | 'high';
  autoPromoEnabled: boolean;
}

export interface PromotionRule {
  id: string;
  name: string;
  condition: string;
  action: string;
  active: boolean;
  triggeredCount: number;
}
