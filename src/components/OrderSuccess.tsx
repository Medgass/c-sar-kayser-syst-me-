import React from 'react';
import { CheckCircle, Sparkles, Gift, Home } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { useAuth } from '../context/AuthContext';

interface OrderSuccessProps {
  pointsEarned: number;
  onClose: () => void;
}

export function OrderSuccess({ pointsEarned, onClose }: OrderSuccessProps) {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-black p-6 flex items-center justify-center">
      <Card className="w-full max-w-md bg-black border border-white/10">
        <CardContent className="pt-16 pb-12 text-center">
          <div className="mb-12">
            <div className="w-20 h-20 border border-primary/30 mx-auto flex items-center justify-center mb-6">
              <CheckCircle className="w-12 h-12 text-primary" />
            </div>
            <h1 className="text-white tracking-[0.2em] uppercase text-xl mb-4">Commande confirmée</h1>
            <div className="w-16 h-px bg-primary/50 mx-auto mb-4"></div>
            <p className="text-white/40 tracking-wider text-sm">
              Votre commande a été envoyée en cuisine
            </p>
          </div>

          {/* Points Earned */}
          <div className="bg-primary/5 border border-primary/20 p-8 mb-10">
            <div className="flex items-center justify-center gap-4 mb-3">
              <Sparkles className="w-7 h-7 text-primary" />
              <p className="text-primary text-5xl tracking-wider">+{pointsEarned}</p>
            </div>
            <p className="text-white/40 tracking-widest uppercase text-xs">Points de fidélité gagnés</p>
            {user && (
              <p className="text-white/30 text-sm mt-3 tracking-wider">
                Nouveau solde : {user.loyaltyPoints} points
              </p>
            )}
          </div>

          {/* Next Steps */}
          <div className="space-y-4 mb-10">
            <div className="text-left p-5 bg-white/5 border border-white/10">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 border border-primary/30 flex items-center justify-center flex-shrink-0">
                  <span className="text-primary tracking-wider">1</span>
                </div>
                <div>
                  <p className="text-white tracking-wide text-sm mb-1">Commande en préparation</p>
                  <p className="text-white/40 text-xs tracking-wider">Temps estimé : 10-15 minutes</p>
                </div>
              </div>
            </div>

            <div className="text-left p-5 bg-white/5 border border-white/10">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 border border-primary/30 flex items-center justify-center flex-shrink-0">
                  <span className="text-primary tracking-wider">2</span>
                </div>
                <div>
                  <p className="text-white tracking-wide text-sm mb-1">Notification automatique</p>
                  <p className="text-white/40 text-xs tracking-wider">Quand votre commande sera prête</p>
                </div>
              </div>
            </div>
          </div>

          {/* Loyalty Reminder */}
          {user && user.loyaltyPoints >= 200 && (
            <div className="bg-primary/5 border border-primary/20 p-5 mb-10">
              <div className="flex items-center gap-4">
                <Gift className="w-6 h-6 text-primary flex-shrink-0" />
                <div className="text-left">
                  <p className="text-white tracking-wide text-sm mb-1">Vous avez assez de points</p>
                  <p className="text-white/40 text-xs tracking-wider">
                    Échangez-les contre des récompenses
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Actions */}
          <Button onClick={onClose} className="w-full bg-primary text-black border-0 hover:bg-primary/90 tracking-widest uppercase text-xs py-6" size="lg">
            <Home className="mr-3 h-5 w-5" />
            Retour à l'accueil
          </Button>

          <p className="text-white/30 text-xs mt-8 tracking-widest uppercase">
            Merci pour votre confiance
          </p>
        </CardContent>
      </Card>
    </div>
  );
}