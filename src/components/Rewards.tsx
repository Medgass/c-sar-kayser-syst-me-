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
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1>Récompenses</h1>
          <p className="text-gray-600">Échangez vos points contre des récompenses</p>
        </div>

        {/* Points Balance */}
        {user && (
          <Card className="bg-gradient-to-br from-green-500 to-emerald-600 text-white border-0">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm">Points disponibles</p>
                  <p className="text-4xl font-bold">{user.loyaltyPoints}</p>
                </div>
                <Gift className="w-12 h-12 text-white/80" />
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
                className={!isAvailable ? 'opacity-50' : ''}
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        reward.type === 'freeItem' 
                          ? 'bg-blue-100' 
                          : reward.type === 'discount'
                            ? 'bg-amber-100'
                            : 'bg-purple-100'
                      }`}>
                        {!isAvailable ? (
                          <Lock className={`w-6 h-6 ${
                            reward.type === 'freeItem' 
                              ? 'text-blue-600' 
                              : reward.type === 'discount'
                                ? 'text-amber-600'
                                : 'text-purple-600'
                          }`} />
                        ) : (
                          <Gift className={`w-6 h-6 ${
                            reward.type === 'freeItem' 
                              ? 'text-blue-600' 
                              : reward.type === 'discount'
                                ? 'text-amber-600'
                                : 'text-purple-600'
                          }`} />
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
                    <p className="text-xs text-gray-500 mt-3">
                      Disponible uniquement pour les membres ayant effectué au moins 50 visites
                    </p>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* How it works */}
        <Card>
          <CardHeader>
            <CardTitle>Comment ça marche ?</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-xs font-bold text-amber-600">1</span>
                </div>
                <div>
                  <p className="font-medium">Gagnez des points</p>
                  <p className="text-gray-600">10 points par euro dépensé + missions bonus</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-xs font-bold text-amber-600">2</span>
                </div>
                <div>
                  <p className="font-medium">Choisissez votre récompense</p>
                  <p className="text-gray-600">Parcourez le catalogue et sélectionnez ce qui vous plaît</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-xs font-bold text-amber-600">3</span>
                </div>
                <div>
                  <p className="font-medium">Profitez !</p>
                  <p className="text-gray-600">Recevez votre code promo par email et utilisez-le lors de votre prochaine visite</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
