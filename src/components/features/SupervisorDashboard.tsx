import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Package, TrendingDown, Users, Activity } from 'lucide-react';
import { getStoredParcels, initializeParcels } from '@/lib/tracking';
import { drivers } from '@/lib/data';
import type { User, Parcel } from '@/lib/data';

interface Props {
  user: User;
}

export const SupervisorDashboard = ({ user }: Props) => {
  const [parcels, setParcels] = useState<Parcel[]>([]);

  useEffect(() => {
    initializeParcels();
    setParcels(getStoredParcels());
  }, []);

  const activeDrivers = drivers.length;
  const totalDeliveries = parcels.length;
  const completedToday = parcels.filter(p => p.status === 'Delivered').length;
  const totalCO2Saved = parcels.reduce((acc, p) => acc + (p.weight * 0.2), 0);

  const driverStats = drivers.map(driver => {
    const driverParcels = parcels.filter(p => p.driver === driver);
    const active = driverParcels.filter(p => p.status !== 'Delivered').length;
    const completed = driverParcels.filter(p => p.status === 'Delivered').length;
    return { driver, active, completed, total: driverParcels.length };
  });

  const statusCounts = {
    'Picked Up': parcels.filter(p => p.status === 'Picked Up').length,
    'In Transit': parcels.filter(p => p.status === 'In Transit').length,
    'Out for Delivery': parcels.filter(p => p.status === 'Out for Delivery').length,
    'Delivered': parcels.filter(p => p.status === 'Delivered').length,
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Supervisor Dashboard</h1>
        <p className="text-lg text-muted-foreground">Welcome, {user.name}! Monitor all operations.</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Active Drivers</p>
                <p className="text-3xl font-bold">{activeDrivers}</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-lg">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Deliveries</p>
                <p className="text-3xl font-bold">{totalDeliveries}</p>
              </div>
              <div className="bg-purple-100 p-3 rounded-lg">
                <Package className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Completed Today</p>
                <p className="text-3xl font-bold">{completedToday}</p>
              </div>
              <div className="bg-green-100 p-3 rounded-lg">
                <Activity className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">CO₂ Saved</p>
                <p className="text-3xl font-bold">{totalCO2Saved.toFixed(1)} kg</p>
              </div>
              <div className="bg-emerald-100 p-3 rounded-lg">
                <TrendingDown className="h-6 w-6 text-emerald-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Driver Performance */}
        <Card>
          <CardHeader>
            <CardTitle>Driver Performance</CardTitle>
            <CardDescription>Overview of all active drivers</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {driverStats.map(({ driver, active, completed, total }) => (
                <div key={driver} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold">{driver}</h3>
                    <Badge variant="outline">{total} total parcels</Badge>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="bg-orange-50 p-3 rounded">
                      <span className="text-muted-foreground block mb-1">Active</span>
                      <span className="text-2xl font-bold text-orange-600">{active}</span>
                    </div>
                    <div className="bg-green-50 p-3 rounded">
                      <span className="text-muted-foreground block mb-1">Completed</span>
                      <span className="text-2xl font-bold text-green-600">{completed}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Delivery Status Overview */}
        <Card>
          <CardHeader>
            <CardTitle>Delivery Status Overview</CardTitle>
            <CardDescription>Current state of all packages</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="border rounded-lg p-4 bg-blue-50">
                <div className="flex items-center justify-between">
                  <span className="font-medium">Picked Up</span>
                  <Badge className="bg-blue-500">{statusCounts['Picked Up']}</Badge>
                </div>
                <div className="mt-2 bg-blue-200 h-2 rounded-full">
                  <div 
                    className="bg-blue-500 h-2 rounded-full" 
                    style={{ width: `${(statusCounts['Picked Up'] / totalDeliveries) * 100}%` }}
                  />
                </div>
              </div>

              <div className="border rounded-lg p-4 bg-yellow-50">
                <div className="flex items-center justify-between">
                  <span className="font-medium">In Transit</span>
                  <Badge className="bg-yellow-500">{statusCounts['In Transit']}</Badge>
                </div>
                <div className="mt-2 bg-yellow-200 h-2 rounded-full">
                  <div 
                    className="bg-yellow-500 h-2 rounded-full" 
                    style={{ width: `${(statusCounts['In Transit'] / totalDeliveries) * 100}%` }}
                  />
                </div>
              </div>

              <div className="border rounded-lg p-4 bg-orange-50">
                <div className="flex items-center justify-between">
                  <span className="font-medium">Out for Delivery</span>
                  <Badge className="bg-orange-500">{statusCounts['Out for Delivery']}</Badge>
                </div>
                <div className="mt-2 bg-orange-200 h-2 rounded-full">
                  <div 
                    className="bg-orange-500 h-2 rounded-full" 
                    style={{ width: `${(statusCounts['Out for Delivery'] / totalDeliveries) * 100}%` }}
                  />
                </div>
              </div>

              <div className="border rounded-lg p-4 bg-green-50">
                <div className="flex items-center justify-between">
                  <span className="font-medium">Delivered</span>
                  <Badge className="bg-green-500">{statusCounts['Delivered']}</Badge>
                </div>
                <div className="mt-2 bg-green-200 h-2 rounded-full">
                  <div 
                    className="bg-green-500 h-2 rounded-full" 
                    style={{ width: `${(statusCounts['Delivered'] / totalDeliveries) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Environmental Impact */}
      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Environmental Impact</CardTitle>
          <CardDescription>Sustainability metrics for the fleet</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-emerald-50 rounded-lg">
              <TrendingDown className="h-8 w-8 mx-auto mb-2 text-emerald-600" />
              <p className="text-3xl font-bold text-emerald-600 mb-1">{totalCO2Saved.toFixed(1)} kg</p>
              <p className="text-sm text-muted-foreground">Total CO₂ Saved</p>
            </div>
            <div className="text-center p-6 bg-blue-50 rounded-lg">
              <Package className="h-8 w-8 mx-auto mb-2 text-blue-600" />
              <p className="text-3xl font-bold text-blue-600 mb-1">{totalDeliveries}</p>
              <p className="text-sm text-muted-foreground">Eco Deliveries</p>
            </div>
            <div className="text-center p-6 bg-purple-50 rounded-lg">
              <Activity className="h-8 w-8 mx-auto mb-2 text-purple-600" />
              <p className="text-3xl font-bold text-purple-600 mb-1">95%</p>
              <p className="text-sm text-muted-foreground">Efficiency Rate</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
