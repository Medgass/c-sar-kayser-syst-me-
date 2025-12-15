import React, { useState } from 'react';
import { Gift, Lock, Check } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { mockRewards } from '../data/mockData';
import type { Reward } from '../types';
import { useAuth } from '../context/AuthContext';
import { toast } from 'sonner';

export function Rewards() {
  const [rewards] = useState<Reward[]>(mockRewards);
  const { user, updateUser } = useAuth();

  const redeemReward = (reward: Reward) => {
    if (!user || user.loyaltyPoints < reward.pointsCost) return;

    updateUser({
      loyaltyPoints: user.loyaltyPoints - reward.pointsCost
    });

    toast.success('Récompense débloquée !', {
      description: `${reward.name} - Vous recevrez un code promo par email`
    });
  };

  const canAfford = (cost: number) => {
    return user ? user.loyaltyPoints >= cost : false;
  };

  return (
    <div className="min-h-screen bg-black p-4">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-amber-400">Récompenses</h1>
          <p className="text-amber-200/70">Échangez vos points contre des récompenses</p>
        </div>

        {/* Points Balance */}
        {user && (
          <Card className="bg-gradient-to-br from-amber-600 to-amber-900 text-white border-0">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-amber-200 text-sm">Points disponibles</p>
                  <p className="text-4xl font-bold">{user.loyaltyPoints}</p>
                </div>
                <Gift className="w-12 h-12 text-amber-300/80" />
              </div>
            </CardContent>
          </Card>
        )}

        {/* Rewards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {rewards.map((reward) => {
            const affordable = canAfford(reward.pointsCost);
            const isAvailable = reward.available;

            return (
              <Card 
                key={reward.id} 
                className={`bg-black border-amber-900/30 ${!isAvailable ? 'opacity-50' : ''}`}
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full flex items-center justify-center bg-amber-900/30">
                        {!isAvailable ? (
                          <Lock className="w-6 h-6 text-amber-400" />
                        ) : (
                          <Gift className="w-6 h-6 text-amber-400" />
                        )}
                      </div>
                      <div>
                        <CardTitle className="text-lg">{reward.name}</CardTitle>
                        <CardDescription>{reward.description}</CardDescription>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <Badge variant={affordable ? 'default' : 'secondary'} className="text-base px-3 py-1">
                      {reward.pointsCost} points
                    </Badge>
                    
                    {isAvailable ? (
                      <Button
                        disabled={!affordable}
                        onClick={() => redeemReward(reward)}
                        size="sm"
                      >
                        {affordable ? (
                          <>
                            <Check className="mr-2 h-4 w-4" />
                            Échanger
                          </>
                        ) : (
                          <>
                            <Lock className="mr-2 h-4 w-4" />
                            {reward.pointsCost - (user?.loyaltyPoints || 0)} pts manquants
                          </>
                        )}
                      </Button>
                    ) : (
                      <Badge variant="outline">Bientôt disponible</Badge>
                    )}
                  </div>

                  {reward.type === 'upgrade' && !isAvailable && (
                    <p className="text-xs text-amber-200/50 mt-3">
                      Disponible uniquement pour les membres ayant effectué au moins 50 visites
                    </p>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* How it works */}
        <Card className="bg-black border-amber-900/30">
          <CardHeader>
            <CardTitle className="text-amber-400">Comment ça marche ?</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-amber-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-xs font-bold text-black">1</span>
                </div>
                <div>
                  <p className="font-medium text-white">Gagnez des points</p>
                  <p className="text-amber-200/60">10 points par euro dépensé + missions bonus</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-amber-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-xs font-bold text-black">2</span>
                </div>
                <div>
                  <p className="font-medium text-white">Choisissez votre récompense</p>
                  <p className="text-amber-200/60">Parcourez le catalogue et sélectionnez ce qui vous plaît</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-amber-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-xs font-bold text-black">3</span>
                </div>
                <div>
                  <p className="font-medium text-white">Profitez !</p>
                  <p className="text-amber-200/60">Recevez votre code promo par email et utilisez-le lors de votre prochaine visite</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
