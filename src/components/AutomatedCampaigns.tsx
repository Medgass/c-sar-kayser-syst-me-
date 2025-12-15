import React, { useState } from 'react';
import { Mail, Send, Calendar, TrendingUp, Users, Gift } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { mockCampaigns, mockSegments } from '../data/mockData';
import type { Campaign, CustomerSegment } from '../types';

export function AutomatedCampaigns() {
  const [campaigns] = useState<Campaign[]>(mockCampaigns);
  const [segments] = useState<CustomerSegment[]>(mockSegments);

  const activeCampaigns = campaigns.filter(c => c.status === 'active');
  const scheduledCampaigns = campaigns.filter(c => c.status === 'scheduled');

  const totalSent = campaigns.reduce((sum, c) => sum + c.sentCount, 0);
  const avgOpenRate = campaigns.reduce((sum, c) => sum + c.openRate, 0) / campaigns.length;
  const avgConversionRate = campaigns.reduce((sum, c) => sum + c.conversionRate, 0) / campaigns.length;

  const campaignTypeIcons = {
    birthday: Gift,
    inactive: Mail,
    vip: TrendingUp,
    event: Calendar,
    reactivation: Send
  };

  const campaignTypeColors = {
    birthday: 'bg-pink-100 text-pink-700',
    inactive: 'bg-gray-100 text-gray-700',
    vip: 'bg-purple-100 text-purple-700',
    event: 'bg-blue-100 text-blue-700',
    reactivation: 'bg-orange-100 text-orange-700'
  };

  return (
    <div className="min-h-screen bg-black p-4">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-gold">Campagnes marketing automatisées</h1>
          <p className="text-white/70">Gérez vos communications clients automatiques</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="bg-white/5 border-gold/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm text-white">Campagnes actives</CardTitle>
              <Send className="h-4 w-4 text-gold" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gold">{activeCampaigns.length}</div>
              <p className="text-xs text-white/60">En cours d'envoi</p>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-gold/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm text-white">Messages envoyés</CardTitle>
              <Mail className="h-4 w-4 text-gold" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gold">{totalSent}</div>
              <p className="text-xs text-white/60">Ce mois-ci</p>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-gold/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm text-white">Taux d'ouverture</CardTitle>
              <TrendingUp className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gold">{avgOpenRate.toFixed(1)}%</div>
              <p className="text-xs text-white/60">Moyenne générale</p>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-gold/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm text-white">Taux de conversion</CardTitle>
              <Gift className="h-4 w-4 text-purple-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gold">{avgConversionRate.toFixed(1)}%</div>
              <p className="text-xs text-white/60">Moyenne générale</p>
            </CardContent>
          </Card>
        </div>

        {/* Campaigns */}
        <Tabs defaultValue="active" className="w-full">
          <TabsList>
            <TabsTrigger value="active">Actives ({activeCampaigns.length})</TabsTrigger>
            <TabsTrigger value="scheduled">Planifiées ({scheduledCampaigns.length})</TabsTrigger>
            <TabsTrigger value="all">Toutes ({campaigns.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="active" className="mt-6 space-y-4">
            {activeCampaigns.map((campaign) => {
              const Icon = campaignTypeIcons[campaign.type];
              return (
                <Card key={campaign.id} className="bg-white/5 border-gold/20">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${campaignTypeColors[campaign.type]}`}>
                          <Icon className="w-6 h-6" />
                        </div>
                        <div>
                          <CardTitle className="text-white">{campaign.name}</CardTitle>
                          <CardDescription className="text-white/60">{campaign.targetSegment}</CardDescription>
                        </div>
                      </div>
                      <Badge className="bg-green-500">Active</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="bg-white/10 p-4 rounded-lg border border-gold/20">
                      <p className="text-sm mb-1 text-gold">Message:</p>
                      <p className="font-medium text-white">{campaign.message}</p>
                      {campaign.offer && (
                        <Badge className="mt-2 border-gold text-gold" variant="outline">
                          {campaign.offer}
                        </Badge>
                      )}
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <p className="text-sm text-white/60">Envoyés</p>
                        <p className="text-xl font-bold text-gold">{campaign.sentCount}</p>
                      </div>
                      <div>
                        <p className="text-sm text-white/60">Taux d'ouverture</p>
                        <div className="flex items-center gap-2">
                          <p className="text-xl font-bold text-gold">{campaign.openRate}%</p>
                          <Progress value={campaign.openRate} className="flex-1 h-2" />
                        </div>
                      </div>
                      <div>
                        <p className="text-sm text-white/60">Conversion</p>
                        <div className="flex items-center gap-2">
                          <p className="text-xl font-bold text-gold">{campaign.conversionRate}%</p>
                          <Progress value={campaign.conversionRate} className="flex-1 h-2" />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </TabsContent>

          <TabsContent value="scheduled" className="mt-6 space-y-4">
            {scheduledCampaigns.map((campaign) => {
              const Icon = campaignTypeIcons[campaign.type];
              return (
                <Card key={campaign.id} className="bg-white/5 border-gold/20">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${campaignTypeColors[campaign.type]}`}>
                          <Icon className="w-6 h-6" />
                        </div>
                        <div>
                          <CardTitle className="text-white">{campaign.name}</CardTitle>
                          <CardDescription className="text-white/60">{campaign.targetSegment}</CardDescription>
                        </div>
                      </div>
                      <Badge variant="outline" className="border-gold text-gold">
                        <Calendar className="w-3 h-3 mr-1" />
                        {campaign.scheduledDate ? new Date(campaign.scheduledDate).toLocaleDateString('fr-FR') : 'Planifiée'}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-white/10 p-4 rounded-lg border border-gold/20">
                      <p className="text-sm mb-1 text-gold">Message:</p>
                      <p className="font-medium text-white">{campaign.message}</p>
                      {campaign.offer && (
                        <Badge className="mt-2 border-gold text-gold" variant="outline">
                          {campaign.offer}
                        </Badge>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </TabsContent>

          <TabsContent value="all" className="mt-6 space-y-4">
            {campaigns.map((campaign) => {
              const Icon = campaignTypeIcons[campaign.type];
              return (
                <Card key={campaign.id} className="bg-white/5 border-gold/20">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${campaignTypeColors[campaign.type]}`}>
                          <Icon className="w-6 h-6" />
                        </div>
                        <div>
                          <CardTitle className="text-white">{campaign.name}</CardTitle>
                          <CardDescription className="text-white/60">{campaign.targetSegment}</CardDescription>
                        </div>
                      </div>
                      <Badge variant={campaign.status === 'active' ? 'default' : 'outline'} className={campaign.status === 'active' ? 'bg-green-500' : 'border-gold text-gold'}>
                        {campaign.status === 'active' ? 'Active' : campaign.status === 'scheduled' ? 'Planifiée' : 'Terminée'}
                      </Badge>
                    </div>
                  </CardHeader>
                </Card>
              );
            })}
          </TabsContent>
        </Tabs>

        {/* Customer Segments */}
        <Card className="bg-white/5 border-gold/20">
          <CardHeader>
            <CardTitle className="text-gold">Segments clients</CardTitle>
            <CardDescription className="text-white/60">Audiences cibles pour vos campagnes</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {segments.map((segment) => (
                <div 
                  key={segment.id}
                  className="p-4 rounded-lg border border-white/20 bg-white/5"
                  style={{ borderLeftWidth: '4px', borderLeftColor: segment.color }}
                >
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-white font-medium">{segment.name}</h3>
                    <Badge variant="outline" className="border-gold text-gold">
                      <Users className="w-3 h-3 mr-1" />
                      {segment.customerCount}
                    </Badge>
                  </div>
                  <p className="text-sm text-white/60 mb-3">{segment.criteria}</p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-white/60">Valeur moyenne</span>
                    <span className="font-medium text-gold">{segment.averageValue.toFixed(2)}€</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Automation Rules */}
        <Card className="bg-white/5 border-gold/20">
          <CardHeader>
            <CardTitle className="text-gold">Règles d'automatisation</CardTitle>
            <CardDescription className="text-white/60">Déclencheurs automatiques configurés</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-green-900/30 rounded-lg border border-green-500/50">
                <div className="flex items-center gap-3">
                  <Gift className="w-5 h-5 text-green-400" />
                  <div>
                    <p className="font-medium text-white">Anniversaire</p>
                    <p className="text-sm text-white/60">Envoi automatique le jour J</p>
                  </div>
                </div>
                <Badge className="bg-green-500">Active</Badge>
              </div>

              <div className="flex items-center justify-between p-3 bg-orange-900/30 rounded-lg border border-orange-500/50">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-orange-400" />
                  <div>
                    <p className="font-medium text-white">Client inactif</p>
                    <p className="text-sm text-white/60">Après 30 jours sans visite</p>
                  </div>
                </div>
                <Badge className="bg-orange-500">Active</Badge>
              </div>

              <div className="flex items-center justify-between p-3 bg-purple-900/30 rounded-lg border border-purple-500/50">
                <div className="flex items-center gap-3">
                  <TrendingUp className="w-5 h-5 text-purple-400" />
                  <div>
                    <p className="font-medium text-white">Passage niveau supérieur</p>
                    <p className="text-sm text-white/60">Félicitations + avantages</p>
                  </div>
                </div>
                <Badge className="bg-purple-500">Active</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
