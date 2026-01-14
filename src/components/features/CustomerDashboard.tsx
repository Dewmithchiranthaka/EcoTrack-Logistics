import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Package, TrendingDown, Clock, Eye } from 'lucide-react';
import { getStoredParcels, initializeParcels } from '@/lib/tracking';
import { getTickets } from '@/lib/data';
import type { User, Parcel } from '@/lib/data';
import { Link } from 'react-router-dom';

interface Props {
  user: User;
}

export const CustomerDashboard = ({ user }: Props) => {
  const [parcels, setParcels] = useState<Parcel[]>([]);
  const [tickets, setTickets] = useState(0);

  useEffect(() => {
    initializeParcels();
    const userParcels = getStoredParcels().filter(p => p.customer === user.username);
    setParcels(userParcels);
    setTickets(getTickets().length);
  }, [user.username]);

  const activeDeliveries = parcels.filter(p => p.status !== 'Delivered').length;
  const totalDelivered = parcels.filter(p => p.status === 'Delivered').length;
  const totalCO2Saved = parcels.reduce((acc, p) => acc + (p.weight * 0.2), 0);

  const getStatusColor = (status: Parcel['status']) => {
    switch (status) {
      case 'Picked Up': return 'bg-blue-500';
      case 'In Transit': return 'bg-yellow-500';
      case 'Out for Delivery': return 'bg-orange-500';
      case 'Delivered': return 'bg-green-500';
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Customer Dashboard</h1>
        <p className="text-lg text-muted-foreground">Welcome back, {user.name}!</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Active Deliveries</p>
                <p className="text-3xl font-bold">{activeDeliveries}</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-lg">
                <Package className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Delivered</p>
                <p className="text-3xl font-bold">{totalDelivered}</p>
              </div>
              <div className="bg-green-100 p-3 rounded-lg">
                <Package className="h-6 w-6 text-green-600" />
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

      {/* Delivery History */}
      <Card>
        <CardHeader>
          <CardTitle>Your Delivery History</CardTitle>
          <CardDescription>All your packages in one place</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {parcels.map((parcel) => (
              <div key={parcel.id} className="border rounded-lg p-4 hover:border-primary transition">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold">{parcel.id}</span>
                      <Badge className={getStatusColor(parcel.status)}>
                        {parcel.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      To: {parcel.destination} • Driver: {parcel.driver}
                    </p>
                  </div>
                  <Button variant="outline" size="sm" asChild>
                    <Link to={`/track?id=${parcel.id}`}>
                      <Eye className="h-4 w-4 mr-2" />
                      Track
                    </Link>
                  </Button>
                </div>
                
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Weight:</span>
                    <span className="ml-2 font-medium">{parcel.weight} kg</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Date:</span>
                    <span className="ml-2 font-medium">
                      {new Date(parcel.deliveryDate).toLocaleDateString()}
                    </span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Time:</span>
                    <span className="ml-2 font-medium">{parcel.deliveryTime}</span>
                  </div>
                </div>
              </div>
            ))}

            {parcels.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                <Package className="h-12 w-12 mx-auto mb-3 opacity-50" />
                <p>No delivery history yet</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <Link to="/track">
          <Card className="hover:border-primary transition cursor-pointer">
            <CardContent className="pt-6 text-center">
              <Package className="h-8 w-8 mx-auto mb-3 text-primary" />
              <h3 className="font-semibold mb-1">Track Package</h3>
              <p className="text-sm text-muted-foreground">Real-time GPS tracking</p>
            </CardContent>
          </Card>
        </Link>

        <Link to="/support">
          <Card className="hover:border-primary transition cursor-pointer">
            <CardContent className="pt-6 text-center">
              <Clock className="h-8 w-8 mx-auto mb-3 text-primary" />
              <h3 className="font-semibold mb-1">Support Tickets</h3>
              <p className="text-sm text-muted-foreground">{tickets} tickets submitted</p>
            </CardContent>
          </Card>
        </Link>

        <Link to="/route">
          <Card className="hover:border-primary transition cursor-pointer">
            <CardContent className="pt-6 text-center">
              <TrendingDown className="h-8 w-8 mx-auto mb-3 text-primary" />
              <h3 className="font-semibold mb-1">Route Optimizer</h3>
              <p className="text-sm text-muted-foreground">Calculate eco routes</p>
            </CardContent>
          </Card>
        </Link>
      </div>
    </div>
  );
};
