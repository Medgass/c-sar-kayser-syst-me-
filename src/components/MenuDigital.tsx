import React, { useState, useEffect } from 'react';
import { ShoppingCart, Plus, Minus, Clock, TrendingUp, Tag } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import type { MenuItem, OrderItem } from '../types';
import { mockMenuItems } from '../data/mockData';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface MenuDigitalProps {
  tableNumber: string;
  sessionDuration: number; // en minutes
  onCheckout: (items: OrderItem[], total: number) => void;
}

export function MenuDigital({ tableNumber, sessionDuration, onCheckout }: MenuDigitalProps) {
  const [cart, setCart] = useState<OrderItem[]>([]);
  const [showUpsell, setShowUpsell] = useState(false);
  const [menuItems] = useState<MenuItem[]>(mockMenuItems);

  useEffect(() => {
    // Règle de promotion: après 60 minutes, afficher upsell
    if (sessionDuration > 60 && !showUpsell) {
      setShowUpsell(true);
    }
  }, [sessionDuration, showUpsell]);

  const addToCart = (item: MenuItem) => {
    const existingItem = cart.find(i => i.menuItemId === item.id);
    if (existingItem) {
      setCart(cart.map(i => 
        i.menuItemId === item.id 
          ? { ...i, quantity: i.quantity + 1 }
          : i
      ));
    } else {
      setCart([...cart, {
        menuItemId: item.id,
        name: item.name,
        quantity: 1,
        price: item.discount ? item.price * (1 - item.discount / 100) : item.price
      }]);
    }
  };

  const removeFromCart = (itemId: string) => {
    const existingItem = cart.find(i => i.menuItemId === itemId);
    if (existingItem && existingItem.quantity > 1) {
      setCart(cart.map(i => 
        i.menuItemId === itemId 
          ? { ...i, quantity: i.quantity - 1 }
          : i
      ));
    } else {
      setCart(cart.filter(i => i.menuItemId !== itemId));
    }
  };

  const getItemQuantity = (itemId: string) => {
    return cart.find(i => i.menuItemId === itemId)?.quantity || 0;
  };

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const categories = ['Boissons', 'Pâtisserie', 'Salé', 'Petit déjeuner'] as const;

  return (
    <div className="min-h-screen bg-black pb-32">
      {/* Header */}
      <div className="border-b border-white/10 bg-black/95 backdrop-blur-xl sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-white tracking-[0.3em] uppercase text-lg mb-2">Menu</h1>
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                <p className="text-white/40 tracking-widest uppercase text-xs">Table {tableNumber}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 px-4 py-2 border border-white/10">
              <Clock className="w-4 h-4 text-primary" />
              <span className="text-white/60 tracking-widest uppercase text-xs">{sessionDuration} min</span>
            </div>
          </div>
        </div>
      </div>

      {/* Upsell Banner */}
      {showUpsell && (
        <div className="bg-primary text-black border-b border-primary/20">
          <div className="max-w-6xl mx-auto px-6 py-4 flex items-center gap-4">
            <TrendingUp className="w-5 h-5 flex-shrink-0" />
            <div>
              <p className="tracking-widest uppercase text-xs font-medium">Offre exclusive</p>
              <p className="text-xs opacity-80 tracking-wider">2e boisson ou dessert à -20%</p>
            </div>
          </div>
        </div>
      )}

      {/* Menu Content */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        <Tabs defaultValue="Boissons" className="w-full">
          <TabsList className="grid w-full grid-cols-4 bg-white/5 border border-white/10 mb-12 p-1">
            {categories.map(cat => (
              <TabsTrigger 
                key={cat} 
                value={cat}
                className="data-[state=active]:bg-primary data-[state=active]:text-black tracking-widest uppercase text-xs"
              >
                {cat}
              </TabsTrigger>
            ))}
          </TabsList>

          {categories.map(category => (
            <TabsContent key={category} value={category} className="mt-0">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10">
                {menuItems
                  .filter(item => item.category === category)
                  .map(item => (
                    <Card key={item.id} className="bg-black border-0 group overflow-hidden">
                      <div className="relative h-56 overflow-hidden">
                        <ImageWithFallback
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
                        {item.discount && (
                          <Badge className="absolute top-4 right-4 bg-primary text-black border-0 tracking-widest uppercase text-xs">
                            -{item.discount}%
                          </Badge>
                        )}
                        {item.salesVelocity === 'slow' && (
                          <Badge className="absolute top-4 left-4 bg-white/10 text-white border border-white/20 backdrop-blur-sm tracking-widest uppercase text-xs">
                            Promotion
                          </Badge>
                        )}
                      </div>
                      <CardHeader className="relative">
                        <CardTitle className="flex items-start justify-between text-white tracking-wider">
                          <span className="text-base">{item.name}</span>
                          <span className="text-primary flex-shrink-0 ml-3">
                            {item.discount ? (
                              <span className="flex flex-col items-end">
                                <span className="line-through text-white/30 text-xs tracking-wider">
                                  {item.price.toFixed(2)}€
                                </span>
                                <span className="tracking-wider">
                                  {(item.price * (1 - item.discount / 100)).toFixed(2)}€
                                </span>
                              </span>
                            ) : (
                              <span className="tracking-wider">{item.price.toFixed(2)}€</span>
                            )}
                          </span>
                        </CardTitle>
                        <CardDescription className="text-white/40 text-xs tracking-wide">{item.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        {getItemQuantity(item.id) > 0 ? (
                          <div className="flex items-center justify-between bg-white/5 border border-white/10 p-2">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => removeFromCart(item.id)}
                              className="hover:bg-white/10 text-white"
                            >
                              <Minus className="h-4 w-4" />
                            </Button>
                            <span className="px-4 text-white tracking-wider">{getItemQuantity(item.id)}</span>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => addToCart(item)}
                              className="hover:bg-white/10 text-white"
                            >
                              <Plus className="h-4 w-4" />
                            </Button>
                          </div>
                        ) : (
                          <Button 
                            onClick={() => addToCart(item)} 
                            className="w-full bg-primary text-black border-0 hover:bg-primary/90 tracking-widest uppercase text-xs"
                            disabled={!item.available}
                          >
                            Ajouter
                          </Button>
                        )}
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>

      {/* Cart Footer */}
      {cart.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-black/95 backdrop-blur-xl border-t border-white/10">
          <div className="max-w-6xl mx-auto px-6 py-6">
            <div className="flex items-center justify-between gap-6">
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 border border-primary/30 flex items-center justify-center">
                  <ShoppingCart className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-white/40 tracking-widest uppercase text-xs mb-1">
                    {cart.reduce((sum, item) => sum + item.quantity, 0)} article(s)
                  </p>
                  <p className="text-white text-2xl tracking-wider">{total.toFixed(2)}€</p>
                </div>
              </div>
              <Button 
                size="lg"
                onClick={() => onCheckout(cart, total)}
                className="bg-primary text-black border-0 hover:bg-primary/90 tracking-widest uppercase text-xs px-12 py-6"
              >
                Commander
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}