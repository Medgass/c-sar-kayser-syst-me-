import React, { useState } from 'react';
import { Package, TrendingDown, AlertTriangle, TrendingUp, Zap } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Switch } from './ui/switch';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { mockMenuItems, mockStockAlerts } from '../data/mockData';
import type { MenuItem, StockAlert } from '../types';

export function StockManagement() {
  const [menuItems] = useState<MenuItem[]>(mockMenuItems);
  const [stockAlerts, setStockAlerts] = useState<StockAlert[]>(mockStockAlerts);

  const toggleAutoPromo = (alertId: string) => {
    setStockAlerts(stockAlerts.map(alert =>
      alert.id === alertId
        ? { ...alert, autoPromoEnabled: !alert.autoPromoEnabled }
        : alert
    ));
  };

  const fastMoving = menuItems.filter(item => item.salesVelocity === 'fast');
  const slowMoving = menuItems.filter(item => item.salesVelocity === 'slow');
  const normal = menuItems.filter(item => item.salesVelocity === 'normal');

  const totalValue = menuItems.reduce((sum, item) => sum + (item.price * item.stock), 0);

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1>Gestion de stock</h1>
          <p className="text-gray-600">Suivez vos stocks et optimisez vos ventes</p>
        </div>

        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm">Valeur totale</CardTitle>
              <Package className="h-4 w-4 text-gray-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalValue.toFixed(0)}€</div>
              <p className="text-xs text-gray-500">Stock disponible</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm">Produits rapides</CardTitle>
              <TrendingUp className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{fastMoving.length}</div>
              <p className="text-xs text-gray-500">Forte rotation</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm">Produits lents</CardTitle>
              <TrendingDown className="h-4 w-4 text-orange-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{slowMoving.length}</div>
              <p className="text-xs text-gray-500">Rotation faible</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm">Alertes actives</CardTitle>
              <AlertTriangle className="h-4 w-4 text-red-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stockAlerts.length}</div>
              <p className="text-xs text-gray-500">Nécessitent attention</p>
            </CardContent>
          </Card>
        </div>

        {/* Stock Alerts */}
        <Card>
          <CardHeader>
            <CardTitle>Alertes stock & promotions automatiques</CardTitle>
            <CardDescription>
              Gérez les produits à rotation lente avec des promotions automatiques
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {stockAlerts.map((alert) => (
                <div 
                  key={alert.id}
                  className={`p-4 rounded-lg border ${
                    alert.severity === 'high' 
                      ? 'bg-red-50 border-red-200' 
                      : alert.severity === 'medium'
                        ? 'bg-orange-50 border-orange-200'
                        : 'bg-blue-50 border-blue-200'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <AlertTriangle className={`w-5 h-5 ${
                          alert.severity === 'high' 
                            ? 'text-red-600' 
                            : alert.severity === 'medium'
                              ? 'text-orange-600'
                              : 'text-blue-600'
                        }`} />
                        <h3>{alert.itemName}</h3>
                        <Badge variant={
                          alert.severity === 'high' 
                            ? 'destructive' 
                            : alert.severity === 'medium'
                              ? 'default'
                              : 'secondary'
                        }>
                          {alert.severity === 'high' ? 'Urgent' : alert.severity === 'medium' ? 'Attention' : 'Info'}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">
                        Stock actuel: {alert.currentStock} unités
                      </p>
                      <p className="text-sm">{alert.recommendedAction}</p>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="text-right mr-4">
                        <p className="text-xs text-gray-600 mb-1">Promo auto</p>
                        <Switch
                          checked={alert.autoPromoEnabled}
                          onCheckedChange={() => toggleAutoPromo(alert.id)}
                        />
                      </div>
                      {alert.autoPromoEnabled && (
                        <Badge className="bg-green-500">
                          <Zap className="w-3 h-3 mr-1" />
                          Active
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Products by Velocity */}
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="all">Tous ({menuItems.length})</TabsTrigger>
            <TabsTrigger value="fast">Rapides ({fastMoving.length})</TabsTrigger>
            <TabsTrigger value="normal">Normal ({normal.length})</TabsTrigger>
            <TabsTrigger value="slow">Lents ({slowMoving.length})</TabsTrigger>
          </TabsList>

          {['all', 'fast', 'normal', 'slow'].map((tab) => {
            const items = tab === 'all' 
              ? menuItems 
              : menuItems.filter(item => item.salesVelocity === tab);

            return (
              <TabsContent key={tab} value={tab}>
                <Card>
                  <CardContent className="pt-6">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Produit</TableHead>
                          <TableHead>Catégorie</TableHead>
                          <TableHead>Prix</TableHead>
                          <TableHead>Stock</TableHead>
                          <TableHead>Vélocité</TableHead>
                          <TableHead>Promo</TableHead>
                          <TableHead>Statut</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {items.map((item) => (
                          <TableRow key={item.id}>
                            <TableCell>{item.name}</TableCell>
                            <TableCell>{item.category}</TableCell>
                            <TableCell>{item.price.toFixed(2)}€</TableCell>
                            <TableCell>
                              <span className={
                                item.stock < 10 
                                  ? 'text-red-600 font-medium' 
                                  : item.stock < 20
                                    ? 'text-orange-600'
                                    : ''
                              }>
                                {item.stock}
                              </span>
                            </TableCell>
                            <TableCell>
                              <Badge variant={
                                item.salesVelocity === 'fast' 
                                  ? 'default' 
                                  : item.salesVelocity === 'slow'
                                    ? 'destructive'
                                    : 'secondary'
                              }>
                                {item.salesVelocity === 'fast' 
                                  ? <TrendingUp className="w-3 h-3 mr-1" />
                                  : item.salesVelocity === 'slow'
                                    ? <TrendingDown className="w-3 h-3 mr-1" />
                                    : null
                                }
                                {item.salesVelocity}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              {item.discount ? (
                                <Badge className="bg-red-500">-{item.discount}%</Badge>
                              ) : (
                                <span className="text-gray-400">-</span>
                              )}
                            </TableCell>
                            <TableCell>
                              <Badge variant={item.available ? 'default' : 'secondary'}>
                                {item.available ? 'Disponible' : 'Indisponible'}
                              </Badge>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </TabsContent>
            );
          })}
        </Tabs>
      </div>
    </div>
  );
}
