import React, { useState } from 'react';
import { Instagram, ShoppingCart, Share2, Star, Coffee, Check, Lock } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { mockMissions } from '../data/mockData';
import type { Mission } from '../types';
import { useAuth } from '../context/AuthContext';
import { toast } from 'sonner';

export function Missions() {
  const [missions, setMissions] = useState<Mission[]>(mockMissions);
  const { user, updateUser } = useAuth();

  const iconMap = {
    Instagram: Instagram,
    ShoppingCart: ShoppingCart,
    Share2: Share2,
    Star: Star,
    Coffee: Coffee
  };

  const completeMission = (missionId: string) => {
    const mission = missions.find(m => m.id === missionId);
    if (!mission || mission.completed) return;

    setMissions(missions.map(m => 
      m.id === missionId ? { ...m, completed: true } : m
    ));

    if (user) {
      updateUser({
        loyaltyPoints: user.loyaltyPoints + mission.points
      });
    }

    toast.success(`Mission accomplie ! +${mission.points} points`, {
      description: mission.title
    });
  };

  const completedCount = missions.filter(m => m.completed).length;
  const totalPoints = missions.filter(m => m.completed).reduce((sum, m) => sum + m.points, 0);
  const availablePoints = missions.filter(m => !m.completed).reduce((sum, m) => sum + m.points, 0);

  return (
    <div className="min-h-screen bg-black p-4">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-amber-400">Missions & Récompenses</h1>
          <p className="text-amber-200/70">Accomplissez des missions pour gagner des points bonus</p>
        </div>

        {/* Progress Card */}
        <Card className="bg-gradient-to-br from-amber-600 to-amber-900 text-white border-0">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-amber-200 text-sm">Progression</p>
                <p className="text-3xl font-bold">{completedCount}/{missions.length} missions</p>
              </div>
              <div className="text-right">
                <p className="text-amber-200 text-sm">Points gagnés</p>
                <p className="text-3xl font-bold">{totalPoints}</p>
              </div>
            </div>
            <Progress 
              value={(completedCount / missions.length) * 100} 
              className="h-2 bg-black/30"
            />
            <p className="text-sm text-amber-200 mt-2">
              {availablePoints} points disponibles
            </p>
          </CardContent>
        </Card>

        {/* Missions List */}
        <div className="space-y-4">
          <h2 className="text-amber-400">Missions actives</h2>
          
          {missions.map((mission) => {
            const Icon = iconMap[mission.icon as keyof typeof iconMap];
            const isExpiringSoon = mission.expiresAt && 
              new Date(mission.expiresAt).getTime() - Date.now() < 86400000;

            return (
              <Card key={mission.id} className={mission.completed ? 'bg-amber-900/20 border-amber-900/30' : 'bg-black border-amber-900/30'}>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                      mission.completed 
                        ? 'bg-green-100' 
                        : mission.type === 'social' 
                          ? 'bg-pink-100' 
                          : mission.type === 'order'
                            ? 'bg-blue-100'
                            : 'bg-amber-100'
                    }`}>
                      {mission.completed ? (
                        <Check className="w-6 h-6 text-green-600" />
                      ) : (
                        <Icon className={`w-6 h-6 ${
                          mission.type === 'social' 
                            ? 'text-pink-600' 
                            : mission.type === 'order'
                              ? 'text-blue-600'
                              : 'text-amber-600'
                        }`} />
                      )}
                    </div>

                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className={mission.completed ? 'text-amber-200/50' : 'text-white'}>
                            {mission.title}
                          </h3>
                          <p className="text-sm text-amber-200/60">{mission.description}</p>
                        </div>
                        <Badge 
                          variant={mission.completed ? 'secondary' : 'default'}
                          className="ml-2 flex-shrink-0"
                        >
                          {mission.completed ? (
                            <Check className="w-3 h-3 mr-1" />
                          ) : null}
                          {mission.points} pts
                        </Badge>
                      </div>

                      {mission.expiresAt && !mission.completed && (
                        <p className={`text-xs ${isExpiringSoon ? 'text-red-600' : 'text-gray-500'}`}>
                          Expire le {new Date(mission.expiresAt).toLocaleDateString('fr-FR')}
                          {isExpiringSoon && ' - Dernières heures !'}
                        </p>
                      )}

                      {!mission.completed && (
                        <Button 
                          className="mt-3"
                          size="sm"
                          onClick={() => completeMission(mission.id)}
                        >
                          {mission.type === 'social' ? 'Participer' : 'Valider'}
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Upcoming Missions */}
        <Card className="bg-black border-amber-900/30">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-amber-400">
              <Lock className="w-5 h-5" />
              Prochaines missions
            </CardTitle>
            <CardDescription className="text-amber-200/60">
              De nouvelles missions seront bientôt disponibles
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 text-sm text-amber-200/60">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-amber-500 rounded-full" />
                <span>Mission mensuelle : 10 visites = 200 points</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-amber-500 rounded-full" />
                <span>Parrainage : Invitez un ami = 150 points</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-amber-500 rounded-full" />
                <span>Challenge week-end : Petit-déjeuner samedi & dimanche</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
