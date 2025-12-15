import React from 'react';
import { BarChart3, TrendingUp, Users, Package, Euro, Calendar } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { mockCustomers, mockMenuItems, mockPromotionRules } from '../data/mockData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

export function Dashboard() {
  const totalRevenue = mockCustomers.reduce((sum, c) => sum + c.totalSpent, 0);
  const totalCustomers = mockCustomers.length;
  const vipCustomers = mockCustomers.filter(c => c.tier === 'Gold' || c.tier === 'Platinum').length;
  const slowItems = mockMenuItems.filter(item => item.salesVelocity === 'slow').length;
  const activePromos = mockPromotionRules.filter(r => r.active).length;

  // Mock sales data
  const salesData = [
    { day: 'Lun', ventes: 450, clients: 32 },
    { day: 'Mar', ventes: 520, clients: 38 },
    { day: 'Mer', ventes: 480, clients: 35 },
    { day: 'Jeu', ventes: 610, clients: 42 },
    { day: 'Ven', ventes: 780, clients: 56 },
    { day: 'Sam', ventes: 890, clients: 68 },
    { day: 'Dim', ventes: 720, clients: 52 }
  ];

  const categoryData = [
    { category: 'Boissons', ventes: 2340 },
    { category: 'Pâtisserie', ventes: 1850 },
    { category: 'Salé', ventes: 1420 },
    { category: 'Petit déj', ventes: 1120 }
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1>Tableau de bord</h1>
          <p className="text-gray-600">Vue d'ensemble de votre activité</p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm">Chiffre d'affaires</CardTitle>
              <Euro className="h-4 w-4 text-gray-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalRevenue.toFixed(0)}€</div>
              <p className="text-xs text-gray-500">
                <span className="text-green-600">+12.5%</span> vs mois dernier
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm">Clients actifs</CardTitle>
              <Users className="h-4 w-4 text-gray-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalCustomers}</div>
              <p className="text-xs text-gray-500">
                {vipCustomers} VIP
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm">Panier moyen</CardTitle>
              <TrendingUp className="h-4 w-4 text-gray-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {(totalRevenue / mockCustomers.reduce((sum, c) => sum + c.visitCount, 0)).toFixed(2)}€
              </div>
              <p className="text-xs text-gray-500">
                <span className="text-green-600">+5.2%</span> cette semaine
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm">Promos actives</CardTitle>
              <Package className="h-4 w-4 text-gray-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{activePromos}</div>
              <p className="text-xs text-gray-500">
                {slowItems} produits lents
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Sales Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Ventes de la semaine</CardTitle>
              <CardDescription>Chiffre d'affaires journalier</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={salesData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="ventes" fill="#f59e0b" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Traffic Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Fréquentation</CardTitle>
              <CardDescription>Nombre de clients par jour</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={salesData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="clients" stroke="#3b82f6" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Category Performance */}
        <Card>
          <CardHeader>
            <CardTitle>Performance par catégorie</CardTitle>
            <CardDescription>Ventes par type de produit</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={categoryData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="category" type="category" />
                <Tooltip />
                <Bar dataKey="ventes" fill="#10b981" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Activité récente</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">Nouvelle commande - Table 12</p>
                    <p className="text-xs text-gray-500">Il y a 2 minutes</p>
                  </div>
                  <span className="text-sm font-medium">6.80€</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">Nouveau client inscrit</p>
                    <p className="text-xs text-gray-500">Il y a 15 minutes</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-purple-500 rounded-full mt-2" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">Promo automatique activée</p>
                    <p className="text-xs text-gray-500">Il y a 1 heure</p>
                  </div>
                  <span className="text-xs text-gray-500">-20% Pain aux raisins</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-amber-500 rounded-full mt-2" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">Campagne anniversaire envoyée</p>
                    <p className="text-xs text-gray-500">Il y a 2 heures</p>
                  </div>
                  <span className="text-xs text-gray-500">28 clients</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Alertes & Notifications</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                  <div className="flex items-start gap-2">
                    <Package className="w-4 h-4 text-red-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-red-900">Stock faible</p>
                      <p className="text-xs text-red-700">Quiche lorraine : 3 unités restantes</p>
                    </div>
                  </div>
                </div>
                <div className="p-3 bg-orange-50 border border-orange-200 rounded-lg">
                  <div className="flex items-start gap-2">
                    <TrendingUp className="w-4 h-4 text-orange-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-orange-900">Produit lent</p>
                      <p className="text-xs text-orange-700">Pain aux raisins - Promo auto active</p>
                    </div>
                  </div>
                </div>
                <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-start gap-2">
                    <Calendar className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-blue-900">Campagne planifiée</p>
                      <p className="text-xs text-blue-700">VIP Happy Hour - 16 décembre</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
