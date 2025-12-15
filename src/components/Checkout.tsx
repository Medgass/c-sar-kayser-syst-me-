import React, { useState } from 'react';
import { CreditCard, Smartphone, Check, Sparkles } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import type { OrderItem } from '../types';
import { useAuth } from '../context/AuthContext';

interface CheckoutProps {
  items: OrderItem[];
  total: number;
  tableNumber: string;
  onComplete: () => void;
}

export function Checkout({ items, total, tableNumber, onComplete }: CheckoutProps) {
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'mobile' | null>(null);
  const [processing, setProcessing] = useState(false);
  const { user, updateUser } = useAuth();

  const pointsToEarn = Math.floor(total * 10); // 10 points par euro

  const handlePayment = () => {
    setProcessing(true);
    
    // Simulation de paiement
    setTimeout(() => {
      // Mise à jour des points
      if (user) {
        updateUser({
          loyaltyPoints: user.loyaltyPoints + pointsToEarn,
          visitCount: user.visitCount + 1,
          totalSpent: user.totalSpent + total,
          lastVisit: new Date().toISOString()
        });
      }
      
      setProcessing(false);
      onComplete();
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-black p-6">
      <div className="max-w-2xl mx-auto space-y-8">
        {/* Order Summary */}
        <Card className="bg-black border border-white/10">
          <CardHeader className="border-b border-white/10">
            <CardTitle className="text-white tracking-[0.2em] uppercase text-base flex items-center gap-3">
              <span className="text-2xl">📋</span>
              Récapitulatif
            </CardTitle>
            <CardDescription className="flex items-center gap-2 text-white/40 tracking-widest uppercase text-xs mt-3">
              <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
              Table {tableNumber}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 pt-6">
            {items.map((item, index) => (
              <div key={index} className="flex justify-between items-center p-4 bg-white/5 border border-white/10">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 border border-primary/30 flex items-center justify-center">
                    <span className="text-primary tracking-wider text-sm">{item.quantity}×</span>
                  </div>
                  <div>
                    <p className="text-white tracking-wide text-sm">{item.name}</p>
                    <p className="text-white/40 text-xs tracking-wider">{item.price.toFixed(2)}€ l'unité</p>
                  </div>
                </div>
                <p className="text-white tracking-wider">{(item.price * item.quantity).toFixed(2)}€</p>
              </div>
            ))}
            
            <div className="border-t border-white/10 pt-6 mt-6">
              <div className="flex justify-between items-center">
                <span className="text-white/60 tracking-widest uppercase text-sm">Total</span>
                <span className="text-primary text-2xl tracking-wider">{total.toFixed(2)}€</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Loyalty Points */}
        {user && (
          <Card className="bg-primary/5 border border-primary/20">
            <CardContent className="pt-6">
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 border border-primary/30 flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-7 h-7 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-white/40 tracking-widest uppercase text-xs mb-2">Vous allez gagner</p>
                  <p className="text-primary text-2xl tracking-wider">+{pointsToEarn} points</p>
                  <p className="text-white/30 text-xs tracking-wider mt-1">{(pointsToEarn * 0.01).toFixed(2)}€ de réduction</p>
                </div>
                <Badge variant="outline" className="border border-primary/30 text-primary tracking-widest uppercase text-xs px-3 py-1">
                  {user.tier}
                </Badge>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Payment Method */}
        <Card className="bg-black border border-white/10">
          <CardHeader className="border-b border-white/10">
            <CardTitle className="text-white tracking-[0.2em] uppercase text-sm">Mode de paiement</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 pt-6">
            <Button
              variant="ghost"
              className={`w-full justify-start h-auto p-5 border ${
                paymentMethod === 'card'
                  ? 'border-primary bg-primary/5 text-white'
                  : 'border-white/10 text-white/60 hover:text-white hover:bg-white/5'
              }`}
              onClick={() => setPaymentMethod('card')}
            >
              <div className={`w-11 h-11 border flex items-center justify-center mr-4 ${
                paymentMethod === 'card' ? 'border-primary/30' : 'border-white/10'
              }`}>
                <CreditCard className="h-5 w-5" />
              </div>
              <div className="text-left flex-1">
                <p className="tracking-wider text-sm mb-1">Carte bancaire</p>
                <p className="text-xs opacity-50 tracking-wider">Visa, Mastercard, Amex</p>
              </div>
              {paymentMethod === 'card' && (
                <Check className="ml-auto h-5 w-5 text-primary" />
              )}
            </Button>

            <Button
              variant="ghost"
              className={`w-full justify-start h-auto p-5 border ${
                paymentMethod === 'mobile'
                  ? 'border-primary bg-primary/5 text-white'
                  : 'border-white/10 text-white/60 hover:text-white hover:bg-white/5'
              }`}
              onClick={() => setPaymentMethod('mobile')}
            >
              <div className={`w-11 h-11 border flex items-center justify-center mr-4 ${
                paymentMethod === 'mobile' ? 'border-primary/30' : 'border-white/10'
              }`}>
                <Smartphone className="h-5 w-5" />
              </div>
              <div className="text-left flex-1">
                <p className="tracking-wider text-sm mb-1">Paiement mobile</p>
                <p className="text-xs opacity-50 tracking-wider">Apple Pay, Google Pay</p>
              </div>
              {paymentMethod === 'mobile' && (
                <Check className="ml-auto h-5 w-5 text-primary" />
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Pay Button */}
        <Button
          size="lg"
          className="w-full bg-primary text-black border-0 hover:bg-primary/90 tracking-widest uppercase text-xs py-7"
          disabled={!paymentMethod || processing}
          onClick={handlePayment}
        >
          {processing ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-black mr-3" />
              Traitement...
            </>
          ) : (
            <>
              Payer {total.toFixed(2)}€
            </>
          )}
        </Button>

        <p className="text-xs text-center text-white/30 tracking-widest uppercase flex items-center justify-center gap-2">
          <span className="text-primary">🔒</span>
          Paiement sécurisé
        </p>
      </div>
    </div>
  );
}