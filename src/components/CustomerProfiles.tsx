import React, { useState } from 'react';
import { Search, Filter, Mail, Phone, Calendar, ShoppingBag, TrendingUp, Award } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Avatar, AvatarFallback } from './ui/avatar';
import { mockCustomers, mockSegments } from '../data/mockData';
import type { User, CustomerSegment } from '../types';

export function CustomerProfiles() {
  const [customers] = useState<User[]>(mockCustomers);
  const [segments] = useState<CustomerSegment[]>(mockSegments);
  const [selectedCustomer, setSelectedCustomer] = useState<User | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCustomers = customers.filter(customer =>
    customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    customer.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const tierColors = {
    Silver: 'bg-gray-400',
    Gold: 'bg-amber-400',
    Platinum: 'bg-purple-400'
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  return (
    <div className="min-h-screen bg-black p-4">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-amber-400">CRM & Profils clients</h1>
          <p className="text-amber-200/70">Vue 360° de vos clients</p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm">Clients totaux</CardTitle>
              <ShoppingBag className="h-4 w-4 text-gray-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{customers.length}</div>
              <p className="text-xs text-gray-500">Base de données</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm">Membres VIP</CardTitle>
              <Award className="h-4 w-4 text-purple-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {customers.filter(c => c.tier === 'Gold' || c.tier === 'Platinum').length}
              </div>
              <p className="text-xs text-gray-500">Gold & Platinum</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm">Valeur moyenne</CardTitle>
              <TrendingUp className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {(customers.reduce((sum, c) => sum + c.totalSpent, 0) / customers.length).toFixed(0)}€
              </div>
              <p className="text-xs text-gray-500">Par client</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm">Visites moyennes</CardTitle>
              <Calendar className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {Math.round(customers.reduce((sum, c) => sum + c.visitCount, 0) / customers.length)}
              </div>
              <p className="text-xs text-gray-500">Par client</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Customer List */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Liste des clients</CardTitle>
                <div className="relative mt-4">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    placeholder="Rechercher un client..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 max-h-[600px] overflow-y-auto">
                  {filteredCustomers.map((customer) => (
                    <div
                      key={customer.id}
                      onClick={() => setSelectedCustomer(customer)}
                      className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                        selectedCustomer?.id === customer.id
                          ? 'bg-amber-900/30 border-amber-500'
                          : 'hover:bg-amber-900/10 border-amber-900/30'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarFallback className={tierColors[customer.tier]}>
                            {getInitials(customer.name)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium truncate">{customer.name}</p>
                          <p className="text-xs text-amber-200/60 truncate">{customer.email}</p>
                        </div>
                        <Badge variant="outline" className="flex-shrink-0">
                          {customer.tier}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Customer Detail */}
          <div className="lg:col-span-2">
            {selectedCustomer ? (
              <div className="space-y-6">
                {/* Profile Header */}
                <Card>
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4">
                      <Avatar className="w-16 h-16">
                        <AvatarFallback className={`${tierColors[selectedCustomer.tier]} text-xl`}>
                          {getInitials(selectedCustomer.name)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h2>{selectedCustomer.name}</h2>
                            <p className="text-amber-200/70">{selectedCustomer.email}</p>
                          </div>
                          <Badge className={tierColors[selectedCustomer.tier]}>
                            {selectedCustomer.tier}
                          </Badge>
                        </div>
                        <div className="grid grid-cols-2 gap-4 mt-4">
                          <div className="flex items-center gap-2 text-sm">
                            <Mail className="w-4 h-4 text-gray-400" />
                            <span>{selectedCustomer.email}</span>
                          </div>
                          {selectedCustomer.phone && (
                            <div className="flex items-center gap-2 text-sm">
                              <Phone className="w-4 h-4 text-gray-400" />
                              <span>{selectedCustomer.phone}</span>
                            </div>
                          )}
                          {selectedCustomer.birthday && (
                            <div className="flex items-center gap-2 text-sm">
                              <Calendar className="w-4 h-4 text-gray-400" />
                              <span>{new Date(selectedCustomer.birthday).toLocaleDateString('fr-FR')}</span>
                            </div>
                          )}
                          <div className="flex items-center gap-2 text-sm">
                            <Award className="w-4 h-4 text-gray-400" />
                            <span>{selectedCustomer.loyaltyPoints} points</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4">
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm">Total dépensé</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-2xl font-bold">{selectedCustomer.totalSpent.toFixed(2)}€</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm">Visites</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-2xl font-bold">{selectedCustomer.visitCount}</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm">Panier moyen</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-2xl font-bold">
                        {(selectedCustomer.totalSpent / selectedCustomer.visitCount).toFixed(2)}€
                      </p>
                    </CardContent>
                  </Card>
                </div>

                {/* Tabs */}
                <Tabs defaultValue="preferences" className="w-full">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="preferences">Préférences</TabsTrigger>
                    <TabsTrigger value="history">Historique</TabsTrigger>
                    <TabsTrigger value="activity">Activité</TabsTrigger>
                  </TabsList>

                  <TabsContent value="preferences">
                    <Card>
                      <CardHeader>
                        <CardTitle>Préférences & Allergies</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        {selectedCustomer.preferences.allergies && selectedCustomer.preferences.allergies.length > 0 && (
                          <div>
                            <p className="text-sm text-amber-200/60 mb-2">Allergies:</p>
                            <div className="flex gap-2">
                              {selectedCustomer.preferences.allergies.map((allergy, index) => (
                                <Badge key={index} variant="destructive">{allergy}</Badge>
                              ))}
                            </div>
                          </div>
                        )}
                        {selectedCustomer.preferences.favoriteItems && selectedCustomer.preferences.favoriteItems.length > 0 && (
                          <div>
                            <p className="text-sm text-amber-200/60 mb-2">Produits favoris:</p>
                            <div className="flex flex-wrap gap-2">
                              {selectedCustomer.preferences.favoriteItems.map((item, index) => (
                                <Badge key={index} variant="outline">{item}</Badge>
                              ))}
                            </div>
                          </div>
                        )}
                        <div>
                          <p className="text-sm text-amber-200/60 mb-1">Membre depuis:</p>
                          <p className="font-medium">
                            {new Date(selectedCustomer.memberSince).toLocaleDateString('fr-FR', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric'
                            })}
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="history">
                    <Card>
                      <CardHeader>
                        <CardTitle>Historique des commandes</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-amber-200/60">
                          Historique complet des {selectedCustomer.visitCount} visites
                        </p>
                        <div className="mt-4 space-y-2">
                          <div className="p-3 bg-amber-900/20 rounded-lg border border-amber-900/30">
                            <div className="flex justify-between items-start">
                              <div>
                                <p className="font-medium">Dernière visite</p>
                                <p className="text-sm text-amber-200/60">
                                  {selectedCustomer.lastVisit 
                                    ? new Date(selectedCustomer.lastVisit).toLocaleDateString('fr-FR')
                                    : 'N/A'}
                                </p>
                              </div>
                              <Badge>Récent</Badge>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="activity">
                    <Card>
                      <CardHeader>
                        <CardTitle>Activité récente</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="flex items-start gap-3 text-sm">
                            <div className="w-2 h-2 bg-green-500 rounded-full mt-1.5" />
                            <div>
                              <p>Commande validée</p>
                              <p className="text-xs text-amber-200/60">
                                {selectedCustomer.lastVisit 
                                  ? new Date(selectedCustomer.lastVisit).toLocaleDateString('fr-FR')
                                  : 'N/A'}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3 text-sm">
                            <div className="w-2 h-2 bg-blue-500 rounded-full mt-1.5" />
                            <div>
                              <p>Points fidélité gagnés</p>
                              <p className="text-xs text-amber-200/60">+{Math.floor(selectedCustomer.totalSpent * 10)} points</p>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>
                </Tabs>
              </div>
            ) : (
              <Card className="h-full flex items-center justify-center">
                <CardContent className="text-center py-12">
                  <Filter className="w-12 h-12 text-amber-500/50 mx-auto mb-4" />
                  <p className="text-amber-200/70">Sélectionnez un client pour voir ses détails</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* Segments */}
        <Card>
          <CardHeader>
            <CardTitle>Segmentation clients</CardTitle>
            <CardDescription>Répartition de votre base clients</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {segments.map((segment) => (
                <div 
                  key={segment.id}
                  className="p-4 rounded-lg border"
                  style={{ borderLeftWidth: '4px', borderLeftColor: segment.color }}
                >
                  <h3 className="mb-1">{segment.name}</h3>
                  <p className="text-2xl font-bold mb-2">{segment.customerCount}</p>
                  <p className="text-xs text-amber-200/60 mb-2">{segment.criteria}</p>
                  <p className="text-sm">
                    <span className="text-amber-200/60">Valeur moy:</span>{' '}
                    <span className="font-medium">{segment.averageValue.toFixed(2)}€</span>
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
