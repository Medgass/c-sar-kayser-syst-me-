import React from 'react';
import { Trophy, Gift, TrendingUp, Calendar, Star, Award } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { useAuth } from '../context/AuthContext';

export function LoyaltyDashboard() {
  const { user } = useAuth();

  if (!user) return null;

  const tierProgress = {
    Silver: { min: 0, max: 500, next: 'Gold' },
    Gold: { min: 500, max: 1500, next: 'Platinum' },
    Platinum: { min: 1500, max: 1500, next: null }
  };

  const currentTier = tierProgress[user.tier];
  const progressPercentage = currentTier.next 
    ? ((user.loyaltyPoints - currentTier.min) / (currentTier.max - currentTier.min)) * 100
    : 100;

  const tierColors = {
    Silver: 'bg-gray-400',
    Gold: 'bg-amber-400',
    Platinum: 'bg-purple-400'
  };

  return (
    <div className="min-h-screen bg-black p-6">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-white tracking-[0.3em] uppercase text-xl mb-4">Programme de fidélité</h1>
          <div className="w-24 h-px bg-primary mx-auto mb-4"></div>
          <p className="text-white/40 tracking-[0.15em] uppercase text-xs">Votre statut et avantages exclusifs</p>
        </div>

        {/* Points Card */}
        <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -mr-32 -mt-32"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-primary/5 rounded-full -ml-24 -mb-24"></div>
          <CardContent className="pt-12 pb-12 relative z-10">
            <div className="flex items-center justify-between mb-10">
              <div>
                <p className="text-white/40 tracking-widest uppercase text-xs mb-3">Vos points</p>
                <p className="text-primary text-6xl tracking-wider mb-3">{user.loyaltyPoints}</p>
                <p className="text-white/30 tracking-wider text-sm">= {(user.loyaltyPoints * 0.01).toFixed(2)}€ de réduction</p>
              </div>
              <div className={`w-20 h-20 border-2 ${tierColors[user.tier]} flex items-center justify-center`}>
                <Trophy className="w-10 h-10 text-primary" />
              </div>
            </div>
            
            <div className="flex items-center justify-between mb-4">
              <Badge variant="outline" className="border border-primary/30 text-primary tracking-widest uppercase text-xs px-4 py-1.5">
                <Award className="w-3 h-3 mr-2" />
                Niveau {user.tier}
              </Badge>
              {currentTier.next && (
                <span className="text-sm text-white/40 tracking-wider">
                  {currentTier.max - user.loyaltyPoints} points → {currentTier.next}
                </span>
              )}
            </div>
            
            {currentTier.next && (
              <div className="space-y-2">
                <Progress value={progressPercentage} className="h-2 bg-white/10" />
                <p className="text-xs text-white/30 text-right tracking-wider">{progressPercentage.toFixed(0)}% vers {currentTier.next}</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10">
          <Card className="bg-black border-0 p-8">
            <div className="flex items-center justify-between mb-6">
              <h4 className="text-white/60 tracking-widest uppercase text-xs">Visites</h4>
              <div className="w-10 h-10 border border-primary/30 flex items-center justify-center">
                <Calendar className="h-5 w-5 text-primary" />
              </div>
            </div>
            <div className="text-primary text-4xl tracking-wider mb-2">{user.visitCount}</div>
            <p className="text-white/30 text-xs tracking-wider">
              Depuis {new Date(user.memberSince).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })}
            </p>
          </Card>

          <Card className="bg-black border-0 p-8">
            <div className="flex items-center justify-between mb-6">
              <h4 className="text-white/60 tracking-widest uppercase text-xs">Dépenses</h4>
              <div className="w-10 h-10 border border-primary/30 flex items-center justify-center">
                <TrendingUp className="h-5 w-5 text-primary" />
              </div>
            </div>
            <div className="text-primary text-4xl tracking-wider mb-2">{user.totalSpent.toFixed(2)}€</div>
            <p className="text-white/30 text-xs tracking-wider">
              Moyenne: {(user.totalSpent / user.visitCount).toFixed(2)}€
            </p>
          </Card>

          <Card className="bg-black border-0 p-8">
            <div className="flex items-center justify-between mb-6">
              <h4 className="text-white/60 tracking-widest uppercase text-xs">Dernière visite</h4>
              <div className="w-10 h-10 border border-primary/30 flex items-center justify-center">
                <Star className="h-5 w-5 text-primary" />
              </div>
            </div>
            <div className="text-primary text-4xl tracking-wider mb-2">
              {user.lastVisit ? new Date(user.lastVisit).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' }) : '-'}
            </div>
            <p className="text-white/30 text-xs tracking-wider">
              Il y a {user.lastVisit ? Math.floor((Date.now() - new Date(user.lastVisit).getTime()) / (1000 * 60 * 60 * 24)) : 0} jours
            </p>
          </Card>
        </div>

        {/* Tier Benefits */}
        <Card className="bg-black border border-white/10">
          <CardHeader className="border-b border-white/10">
            <CardTitle className="text-white tracking-[0.2em] uppercase text-sm flex items-center gap-3">
              <Gift className="w-5 h-5 text-primary" />
              Avantages {user.tier}
            </CardTitle>
            <CardDescription className="text-white/40 tracking-wider text-xs mt-2">Profitez de vos privilèges exclusifs</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-3">
              {user.tier === 'Silver' && (
                <>
                  <div className="flex items-center gap-4 p-4 bg-white/5 border border-white/10">
                    <div className="w-10 h-10 border border-white/20 flex items-center justify-center flex-shrink-0">
                      <Gift className="w-5 h-5 text-white/60" />
                    </div>
                    <span className="text-white/60 tracking-wide text-sm">1 point = 0.01€ de réduction</span>
                  </div>
                  <div className="flex items-center gap-4 p-4 bg-white/5 border border-white/10">
                    <div className="w-10 h-10 border border-white/20 flex items-center justify-center flex-shrink-0">
                      <Star className="w-5 h-5 text-white/60" />
                    </div>
                    <span className="text-white/60 tracking-wide text-sm">Offres spéciales membres</span>
                  </div>
                </>
              )}
              {user.tier === 'Gold' && (
                <>
                  <div className="flex items-center gap-4 p-4 bg-primary/5 border border-primary/20">
                    <div className="w-10 h-10 border border-primary/30 flex items-center justify-center flex-shrink-0">
                      <Gift className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-white tracking-wide text-sm">1 point = 0.015€ de réduction</p>
                      <p className="text-primary text-xs tracking-wider">+50% de valeur</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-4 bg-primary/5 border border-primary/20">
                    <div className="w-10 h-10 border border-primary/30 flex items-center justify-center flex-shrink-0">
                      <Star className="w-5 h-5 text-primary" />
                    </div>
                    <span className="text-white tracking-wide text-sm">Accès anticipé aux nouveautés</span>
                  </div>
                  <div className="flex items-center gap-4 p-4 bg-primary/5 border border-primary/20">
                    <div className="w-10 h-10 border border-primary/30 flex items-center justify-center flex-shrink-0">
                      <Trophy className="w-5 h-5 text-primary" />
                    </div>
                    <span className="text-white tracking-wide text-sm">Happy Hours exclusifs</span>
                  </div>
                </>
              )}
              {user.tier === 'Platinum' && (
                <>
                  <div className="flex items-center gap-4 p-4 bg-primary/5 border border-primary/20">
                    <div className="w-10 h-10 border border-primary/30 flex items-center justify-center flex-shrink-0">
                      <Gift className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-white tracking-wide text-sm">1 point = 0.02€ de réduction</p>
                      <p className="text-primary text-xs tracking-wider">+100% de valeur</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-4 bg-primary/5 border border-primary/20">
                    <div className="w-10 h-10 border border-primary/30 flex items-center justify-center flex-shrink-0">
                      <Star className="w-5 h-5 text-primary" />
                    </div>
                    <span className="text-white tracking-wide text-sm">Réservation prioritaire</span>
                  </div>
                  <div className="flex items-center gap-4 p-4 bg-primary/5 border border-primary/20">
                    <div className="w-10 h-10 border border-primary/30 flex items-center justify-center flex-shrink-0">
                      <Trophy className="w-5 h-5 text-primary" />
                    </div>
                    <span className="text-white tracking-wide text-sm">Événements VIP exclusifs</span>
                  </div>
                  <div className="flex items-center gap-4 p-4 bg-primary/5 border border-primary/20">
                    <div className="w-10 h-10 border border-primary/30 flex items-center justify-center flex-shrink-0">
                      <Calendar className="w-5 h-5 text-primary" />
                    </div>
                    <span className="text-white tracking-wide text-sm">Cadeau d'anniversaire premium</span>
                  </div>
                </>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}