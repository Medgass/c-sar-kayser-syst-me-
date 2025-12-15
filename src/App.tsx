import React, { useState, useEffect } from 'react';
import { 
  QrCode, 
  Award, 
  Target, 
  Gift, 
  Package, 
  Mail, 
  Users,
  LayoutDashboard,
  Menu,
  X
} from 'lucide-react';
import { AuthProvider } from './context/AuthContext';
import { QRScanner } from './components/QRScanner';
import { MenuDigital } from './components/MenuDigital';
import { Checkout } from './components/Checkout';
import { OrderSuccess } from './components/OrderSuccess';
import { LoyaltyDashboard } from './components/LoyaltyDashboard';
import { Missions } from './components/Missions';
import { Rewards } from './components/Rewards';
import { StockManagement } from './components/StockManagement';
import { AutomatedCampaigns } from './components/AutomatedCampaigns';
import { CustomerProfiles } from './components/CustomerProfiles';
import { Dashboard } from './components/Dashboard';
import { Button } from './components/ui/button';
import { Card } from './components/ui/card';
import { Toaster } from './components/ui/sonner';
import type { OrderItem } from './types';

type View = 
  | 'home'
  | 'qr-scan'
  | 'menu'
  | 'checkout'
  | 'success'
  | 'loyalty'
  | 'missions'
  | 'rewards'
  | 'stock'
  | 'campaigns'
  | 'customers'
  | 'dashboard';

type UserMode = 'customer' | 'admin';

export default function App() {
  const [view, setView] = useState<View>('home');
  const [mode, setMode] = useState<UserMode>('customer');
  const [tableNumber, setTableNumber] = useState<string>('');
  const [sessionDuration, setSessionDuration] = useState<number>(0);
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
  const [orderTotal, setOrderTotal] = useState<number>(0);
  const [menuOpen, setMenuOpen] = useState(false);

  // Simuler le temps passé à table
  useEffect(() => {
    if (view === 'menu') {
      const interval = setInterval(() => {
        setSessionDuration(prev => prev + 1);
      }, 60000); // +1 minute chaque minute
      return () => clearInterval(interval);
    }
  }, [view]);

  const handleScanComplete = (table: string) => {
    setTableNumber(table);
    setView('menu');
    setSessionDuration(0);
  };

  const handleCheckout = (items: OrderItem[], total: number) => {
    setOrderItems(items);
    setOrderTotal(total);
    setView('checkout');
  };

  const handlePaymentComplete = () => {
    setView('success');
  };

  const handleOrderComplete = () => {
    setView('home');
    setOrderItems([]);
    setOrderTotal(0);
    setTableNumber('');
    setSessionDuration(0);
  };

  const renderView = () => {
    switch (view) {
      case 'qr-scan':
        return <QRScanner onScanComplete={handleScanComplete} />;
      case 'menu':
        return (
          <MenuDigital
            tableNumber={tableNumber}
            sessionDuration={sessionDuration}
            onCheckout={handleCheckout}
          />
        );
      case 'checkout':
        return (
          <Checkout
            items={orderItems}
            total={orderTotal}
            tableNumber={tableNumber}
            onComplete={handlePaymentComplete}
          />
        );
      case 'success':
        return (
          <OrderSuccess
            pointsEarned={Math.floor(orderTotal * 10)}
            onClose={handleOrderComplete}
          />
        );
      case 'loyalty':
        return <LoyaltyDashboard />;
      case 'missions':
        return <Missions />;
      case 'rewards':
        return <Rewards />;
      case 'stock':
        return <StockManagement />;
      case 'campaigns':
        return <AutomatedCampaigns />;
      case 'customers':
        return <CustomerProfiles />;
      case 'dashboard':
        return <Dashboard />;
      default:
        return renderHome();
    }
  };

  const renderHome = () => {
    return (
      <div className="min-h-screen bg-black">
        {/* Header */}
        <div className="border-b border-primary/20 bg-black/95 backdrop-blur-xl sticky top-0 z-10">
          <div className="max-w-7xl mx-auto px-6 py-8">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-6">
                <img 
                  src="/logo.png" 
                  alt="Eric Kayser" 
                  className="h-32 w-auto"
                />
                <div>
                  <h1 className="text-primary tracking-[0.3em] uppercase text-xl mb-1">César Kayser</h1>
                  <p className="text-white/60 tracking-[0.2em] uppercase text-xs">Artisan Boulanger — Paris</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Button
                  variant={mode === 'customer' ? 'default' : 'outline'}
                  onClick={() => setMode('customer')}
                  className={mode === 'customer' 
                    ? 'bg-primary text-black border-0 hover:bg-primary/90 tracking-widest uppercase text-xs px-6' 
                    : 'border-white/20 text-white/60 hover:text-white hover:border-white/40 tracking-widest uppercase text-xs px-6'}
                >
                  Client
                </Button>
                <Button
                  variant={mode === 'admin' ? 'default' : 'outline'}
                  onClick={() => setMode('admin')}
                  className={mode === 'admin' 
                    ? 'bg-primary text-black border-0 hover:bg-primary/90 tracking-widest uppercase text-xs px-6' 
                    : 'border-white/20 text-white/60 hover:text-white hover:border-white/40 tracking-widest uppercase text-xs px-6'}
                >
                  Admin
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-7xl mx-auto px-6 py-16">
          {mode === 'customer' ? (
            <>
              <div className="mb-16 text-center">
                <h2 className="text-primary tracking-[0.3em] uppercase text-2xl mb-4">Espace Client</h2>
                <div className="w-24 h-px bg-primary mx-auto mb-4"></div>
                <p className="text-white/60 tracking-[0.15em] uppercase text-sm">Commandez et profitez d'avantages exclusifs</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10">
                <Card 
                  className="bg-black border-0 cursor-pointer hover:bg-white/5 transition-all duration-500 group p-12"
                  onClick={() => setView('qr-scan')}
                >
                  <div className="flex flex-col items-center text-center">
                    <QrCode className="w-12 h-12 text-primary mb-8 group-hover:scale-110 transition-transform duration-500" />
                    <h3 className="text-white tracking-[0.2em] uppercase text-sm mb-4">Commander</h3>
                    <p className="text-white/30 text-xs tracking-wider">Scanner QR Code</p>
                  </div>
                </Card>

                <Card 
                  className="bg-black border-0 cursor-pointer hover:bg-white/5 transition-all duration-500 group p-12"
                  onClick={() => setView('loyalty')}
                >
                  <div className="flex flex-col items-center text-center">
                    <Award className="w-12 h-12 text-primary mb-8 group-hover:scale-110 transition-transform duration-500" />
                    <h3 className="text-white tracking-[0.2em] uppercase text-sm mb-4">Fidélité</h3>
                    <p className="text-white/30 text-xs tracking-wider">Points & niveau</p>
                  </div>
                </Card>

                <Card 
                  className="bg-black border-0 cursor-pointer hover:bg-white/5 transition-all duration-500 group p-12"
                  onClick={() => setView('missions')}
                >
                  <div className="flex flex-col items-center text-center">
                    <Target className="w-12 h-12 text-primary mb-8 group-hover:scale-110 transition-transform duration-500" />
                    <h3 className="text-white tracking-[0.2em] uppercase text-sm mb-4">Missions</h3>
                    <p className="text-white/30 text-xs tracking-wider">Gagnez des points</p>
                  </div>
                </Card>

                <Card 
                  className="bg-black border-0 cursor-pointer hover:bg-white/5 transition-all duration-500 group p-12"
                  onClick={() => setView('rewards')}
                >
                  <div className="flex flex-col items-center text-center">
                    <Gift className="w-12 h-12 text-primary mb-8 group-hover:scale-110 transition-transform duration-500" />
                    <h3 className="text-white tracking-[0.2em] uppercase text-sm mb-4">Récompenses</h3>
                    <p className="text-white/30 text-xs tracking-wider">Échangez vos points</p>
                  </div>
                </Card>
              </div>
            </>
          ) : (
            <>
              <div className="mb-16 text-center">
                <h2 className="text-primary tracking-[0.3em] uppercase text-2xl mb-4">Administration</h2>
                <div className="w-24 h-px bg-primary mx-auto mb-4"></div>
                <p className="text-white/60 tracking-[0.15em] uppercase text-sm">Gestion complète de votre établissement</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 mb-16">
                <Card 
                  className="bg-black border-0 cursor-pointer hover:bg-white/5 transition-all duration-500 group p-12"
                  onClick={() => setView('dashboard')}
                >
                  <div className="flex flex-col items-center text-center">
                    <LayoutDashboard className="w-12 h-12 text-primary mb-8 group-hover:scale-110 transition-transform duration-500" />
                    <h3 className="text-white tracking-[0.2em] uppercase text-sm mb-4">Dashboard</h3>
                    <p className="text-white/30 text-xs tracking-wider">Vue d'ensemble</p>
                  </div>
                </Card>

                <Card 
                  className="bg-black border-0 cursor-pointer hover:bg-white/5 transition-all duration-500 group p-12"
                  onClick={() => setView('stock')}
                >
                  <div className="flex flex-col items-center text-center">
                    <Package className="w-12 h-12 text-primary mb-8 group-hover:scale-110 transition-transform duration-500" />
                    <h3 className="text-white tracking-[0.2em] uppercase text-sm mb-4">Stock</h3>
                    <p className="text-white/30 text-xs tracking-wider">Gestion intelligente</p>
                  </div>
                </Card>

                <Card 
                  className="bg-black border-0 cursor-pointer hover:bg-white/5 transition-all duration-500 group p-12"
                  onClick={() => setView('campaigns')}
                >
                  <div className="flex flex-col items-center text-center">
                    <Mail className="w-12 h-12 text-primary mb-8 group-hover:scale-110 transition-transform duration-500" />
                    <h3 className="text-white tracking-[0.2em] uppercase text-sm mb-4">Campagnes</h3>
                    <p className="text-white/30 text-xs tracking-wider">Marketing auto</p>
                  </div>
                </Card>

                <Card 
                  className="bg-black border-0 cursor-pointer hover:bg-white/5 transition-all duration-500 group p-12"
                  onClick={() => setView('customers')}
                >
                  <div className="flex flex-col items-center text-center">
                    <Users className="w-12 h-12 text-primary mb-8 group-hover:scale-110 transition-transform duration-500" />
                    <h3 className="text-white tracking-[0.2em] uppercase text-sm mb-4">CRM</h3>
                    <p className="text-white/30 text-xs tracking-wider">Profils clients</p>
                  </div>
                </Card>
              </div>

              {/* Features Overview */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10">
                <Card className="bg-black border-0 p-12">
                  <div className="flex items-center gap-4 mb-8 pb-6 border-b border-white/10">
                    <span className="text-3xl">🎯</span>
                    <h3 className="text-white tracking-[0.2em] uppercase text-sm">Promotions dynamiques</h3>
                  </div>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3 text-white/50 text-sm">
                      <span className="text-primary mt-1">—</span>
                      <span>Upsell automatique contextuels</span>
                    </li>
                    <li className="flex items-start gap-3 text-white/50 text-sm">
                      <span className="text-primary mt-1">—</span>
                      <span>Réductions produits à rotation lente</span>
                    </li>
                    <li className="flex items-start gap-3 text-white/50 text-sm">
                      <span className="text-primary mt-1">—</span>
                      <span>Happy hours ciblés par segment</span>
                    </li>
                    <li className="flex items-start gap-3 text-white/50 text-sm">
                      <span className="text-primary mt-1">—</span>
                      <span>Suggestions intelligentes temps réel</span>
                    </li>
                  </ul>
                </Card>

                <Card className="bg-black border-0 p-12">
                  <div className="flex items-center gap-4 mb-8 pb-6 border-b border-white/10">
                    <span className="text-3xl">🎂</span>
                    <h3 className="text-white tracking-[0.2em] uppercase text-sm">Marketing automation</h3>
                  </div>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3 text-white/50 text-sm">
                      <span className="text-primary mt-1">—</span>
                      <span>Campagnes anniversaire automatiques</span>
                    </li>
                    <li className="flex items-start gap-3 text-white/50 text-sm">
                      <span className="text-primary mt-1">—</span>
                      <span>Relances clients inactifs personnalisées</span>
                    </li>
                    <li className="flex items-start gap-3 text-white/50 text-sm">
                      <span className="text-primary mt-1">—</span>
                      <span>Offres VIP exclusives et privilèges</span>
                    </li>
                    <li className="flex items-start gap-3 text-white/50 text-sm">
                      <span className="text-primary mt-1">—</span>
                      <span>Segmentation comportementale avancée</span>
                    </li>
                  </ul>
                </Card>
              </div>
            </>
          )}
        </div>
      </div>
    );
  };

  return (
    <AuthProvider>
      <div className="relative">
        {view !== 'home' && (
          <div className="fixed top-6 left-6 z-50">
            <Button
              variant="outline"
              onClick={() => setView('home')}
              className="bg-black/80 backdrop-blur-sm border-white/20 text-white hover:bg-white/10 hover:border-white/40 tracking-widest uppercase text-xs"
            >
              ← Accueil
            </Button>
          </div>
        )}
        {renderView()}
        <Toaster />
      </div>
    </AuthProvider>
  );
}