import type { User, MenuItem, Order, Mission, Reward, Campaign, CustomerSegment, StockAlert, PromotionRule } from '../types';

export const mockUser: User = {
  id: '1',
  name: 'Ahmed Benali',
  email: 'ahmed.benali@gmail.com',
  phone: '+33 6 12 34 56 78',
  birthday: '1990-05-15',
  loyaltyPoints: 1250,
  tier: 'Gold',
  memberSince: '2023-01-15',
  preferences: {
    allergies: ['Gluten'],
    favoriteItems: ['Cappuccino', 'Croissant aux amandes']
  },
  totalSpent: 456.80,
  visitCount: 34,
  lastVisit: '2024-12-10'
};

export const mockMenuItems: MenuItem[] = [
  {
    id: '1',
    name: 'Espresso',
    description: 'Café espresso italien traditionnel',
    price: 2.50,
    category: 'Boissons',
    image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlc3ByZXNzbyUyMGNvZmZlZXxlbnwxfHx8fDE3NjU3MTU2MjJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    available: true,
    stock: 100,
    salesVelocity: 'fast'
  },
  {
    id: '2',
    name: 'Cappuccino',
    description: 'Espresso avec lait mousseux',
    price: 4.00,
    category: 'Boissons',
    image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlc3ByZXNzbyUyMGNvZmZlZXxlbnwxfHx8fDE3NjU3MTU2MjJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    available: true,
    stock: 95,
    salesVelocity: 'fast'
  },
  {
    id: '3',
    name: 'Croissant',
    description: 'Croissant pur beurre artisanal',
    price: 2.80,
    category: 'Pâtisserie',
    image: 'https://images.unsplash.com/photo-1712723246766-3eaea22e52ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcm9pc3NhbnQlMjBwYXN0cnl8ZW58MXx8fHwxNzY1NzA3NjU0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    available: true,
    stock: 24,
    salesVelocity: 'normal'
  },
  {
    id: '4',
    name: 'Pain aux raisins',
    description: 'Viennoiserie avec raisins et crème',
    price: 3.20,
    category: 'Pâtisserie',
    image: 'https://images.unsplash.com/photo-1712723246766-3eaea22e52ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcm9pc3NhbnQlMjBwYXN0cnl8ZW58MXx8fHwxNzY1NzA3NjU0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    available: true,
    stock: 8,
    salesVelocity: 'slow',
    discount: 20
  },
  {
    id: '5',
    name: 'Sandwich jambon-fromage',
    description: 'Pain frais, jambon de pays, emmental',
    price: 6.50,
    category: 'Salé',
    image: 'https://images.unsplash.com/photo-1642335381031-8c80a25d1bbd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYW5kd2ljaCUyMGNhZmV8ZW58MXx8fHwxNzY1NjA5Mzk1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    available: true,
    stock: 12,
    salesVelocity: 'normal'
  },
  {
    id: '6',
    name: 'Quiche lorraine',
    description: 'Quiche maison aux lardons',
    price: 5.80,
    category: 'Salé',
    image: 'https://images.unsplash.com/photo-1642335381031-8c80a25d1bbd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYW5kd2ljaCUyMGNhZmV8ZW58MXx8fHwxNzY1NjA5Mzk1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    available: true,
    stock: 3,
    salesVelocity: 'slow',
    discount: 15
  }
];

export const mockOrders: Order[] = [
  {
    id: 'ORD-001',
    userId: '1',
    tableNumber: '12',
    items: [
      { menuItemId: '2', name: 'Cappuccino', quantity: 1, price: 4.00 },
      { menuItemId: '3', name: 'Croissant', quantity: 1, price: 2.80 }
    ],
    total: 6.80,
    status: 'completed',
    timestamp: '2024-12-14T09:30:00',
    loyaltyPointsEarned: 68
  }
];

export const mockMissions: Mission[] = [
  {
    id: 'M1',
    title: 'Suivre sur Instagram',
    description: 'Suivez notre compte @cafedelaplace pour gagner 50 points',
    points: 50,
    completed: false,
    type: 'social',
    icon: 'Instagram'
  },
  {
    id: 'M2',
    title: 'Commander 3 fois ce mois',
    description: 'Passez 3 commandes via QR code ce mois-ci',
    points: 100,
    completed: false,
    type: 'order',
    icon: 'ShoppingCart'
  },
  {
    id: 'M3',
    title: 'Partager un post',
    description: 'Partagez notre dernier post sur les réseaux sociaux',
    points: 30,
    completed: true,
    type: 'social',
    icon: 'Share2'
  },
  {
    id: 'M4',
    title: 'Laisser un avis',
    description: 'Laissez un avis sur Google',
    points: 75,
    completed: false,
    type: 'review',
    icon: 'Star'
  },
  {
    id: 'M5',
    title: 'Visite matinale',
    description: 'Visitez-nous avant 10h ce week-end',
    points: 40,
    completed: false,
    type: 'visit',
    icon: 'Coffee',
    expiresAt: '2024-12-15'
  }
];

export const mockRewards: Reward[] = [
  {
    id: 'R1',
    name: 'Boisson offerte',
    description: 'Une boisson chaude au choix',
    pointsCost: 200,
    type: 'freeItem',
    value: 'Café gratuit',
    available: true
  },
  {
    id: 'R2',
    name: 'Dessert gratuit',
    description: 'Une pâtisserie au choix',
    pointsCost: 300,
    type: 'freeItem',
    value: 'Pâtisserie gratuite',
    available: true
  },
  {
    id: 'R3',
    name: '-20% sur l\'addition',
    description: 'Réduction de 20% sur votre prochaine visite',
    pointsCost: 500,
    type: 'discount',
    value: '20%',
    available: true
  },
  {
    id: 'R4',
    name: 'Upgrade Platinum',
    description: 'Accès prioritaire et avantages exclusifs',
    pointsCost: 1500,
    type: 'upgrade',
    value: 'Tier Platinum',
    available: false
  }
];

export const mockCampaigns: Campaign[] = [
  {
    id: 'C1',
    name: 'Anniversaires Décembre',
    type: 'birthday',
    status: 'active',
    targetSegment: 'Clients avec anniversaire en décembre',
    message: 'Joyeux anniversaire ! 🎂 Profitez d\'un dessert offert',
    offer: 'Dessert gratuit',
    sentCount: 28,
    openRate: 72.4,
    conversionRate: 45.8
  },
  {
    id: 'C2',
    name: 'Réactivation clients inactifs',
    type: 'reactivation',
    status: 'active',
    targetSegment: 'Pas de visite depuis 30 jours',
    message: 'On vous a manqué ? Revenez avec -15%',
    offer: '15% de réduction',
    sentCount: 156,
    openRate: 38.2,
    conversionRate: 18.5
  },
  {
    id: 'C3',
    name: 'VIP Happy Hour',
    type: 'vip',
    status: 'scheduled',
    targetSegment: 'Clients Gold et Platinum',
    message: 'Happy Hour exclusif : 14h-16h, 2e boisson -50%',
    offer: '2e boisson -50%',
    sentCount: 0,
    openRate: 0,
    conversionRate: 0,
    scheduledDate: '2024-12-16'
  }
];

export const mockSegments: CustomerSegment[] = [
  {
    id: 'S1',
    name: 'VIP (Gold & Platinum)',
    criteria: 'Points > 1000 ou dépenses > 300€',
    customerCount: 87,
    averageValue: 425.50,
    color: '#FFD700'
  },
  {
    id: 'S2',
    name: 'Fans petit-déjeuner',
    criteria: 'Commandes avant 11h > 70%',
    customerCount: 234,
    averageValue: 156.20,
    color: '#FF6B6B'
  },
  {
    id: 'S3',
    name: 'Clients inactifs',
    criteria: 'Dernière visite > 30 jours',
    customerCount: 142,
    averageValue: 89.30,
    color: '#95A5A6'
  },
  {
    id: 'S4',
    name: 'Nouveaux clients',
    criteria: 'Inscription < 30 jours',
    customerCount: 68,
    averageValue: 34.70,
    color: '#4ECDC4'
  }
];

export const mockStockAlerts: StockAlert[] = [
  {
    id: 'SA1',
    itemId: '4',
    itemName: 'Pain aux raisins',
    currentStock: 8,
    recommendedAction: 'Activer promo -20% pour écouler le stock',
    severity: 'high',
    autoPromoEnabled: true
  },
  {
    id: 'SA2',
    itemId: '6',
    itemName: 'Quiche lorraine',
    currentStock: 3,
    recommendedAction: 'Vente lente - Promo automatique activée',
    severity: 'high',
    autoPromoEnabled: true
  },
  {
    id: 'SA3',
    itemId: '3',
    itemName: 'Croissant',
    currentStock: 24,
    recommendedAction: 'Stock normal - Surveiller la rotation',
    severity: 'low',
    autoPromoEnabled: false
  }
];

export const mockPromotionRules: PromotionRule[] = [
  {
    id: 'PR1',
    name: 'Upsell après 1h',
    condition: 'Temps passé à table > 60 minutes',
    action: 'Afficher offre dessert ou 2e boisson -20%',
    active: true,
    triggeredCount: 342
  },
  {
    id: 'PR2',
    name: 'Produits lents > 15%',
    condition: 'Vélocité "slow" et stock > seuil',
    action: 'Activer automatiquement réduction 15-20%',
    active: true,
    triggeredCount: 89
  },
  {
    id: 'PR3',
    name: 'Happy Hour creux',
    condition: 'Créneau 14h-16h, lundi-jeudi',
    action: 'Boissons -15% pour clients fidèles',
    active: true,
    triggeredCount: 156
  },
  {
    id: 'PR4',
    name: 'Complément de commande',
    condition: 'Commande sans boisson',
    action: 'Suggérer boisson avec -10%',
    active: true,
    triggeredCount: 567
  }
];

export const mockCustomers: User[] = [
  mockUser,
  {
    id: '2',
    name: 'Sophie Martin',
    email: 'sophie.martin@gmail.com',
    phone: '+33 6 23 45 67 89',
    birthday: '1985-03-22',
    loyaltyPoints: 2340,
    tier: 'Platinum',
    memberSince: '2022-06-10',
    preferences: {
      favoriteItems: ['Latte', 'Pain au chocolat']
    },
    totalSpent: 892.40,
    visitCount: 67,
    lastVisit: '2024-12-13'
  },
  {
    id: '3',
    name: 'Thomas Dubois',
    email: 'thomas.dubois@gmail.com',
    birthday: '1992-11-08',
    loyaltyPoints: 450,
    tier: 'Silver',
    memberSince: '2024-09-15',
    preferences: {},
    totalSpent: 124.50,
    visitCount: 12,
    lastVisit: '2024-11-05'
  }
];
