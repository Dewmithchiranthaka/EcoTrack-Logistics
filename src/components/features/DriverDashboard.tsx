import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Package, MapPin, Clock, Navigation } from 'lucide-react';
import { getStoredParcels, updateParcelLocation, initializeParcels } from '@/lib/tracking';
import type { User, Parcel } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';

interface Props {
  user: User;
}

export const DriverDashboard = ({ user }: Props) => {
  const [parcels, setParcels] = useState<Parcel[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    initializeParcels();
    loadDeliveries();
  }, []);

  const loadDeliveries = () => {
    const driverParcels = getStoredParcels().filter(p => p.driver === user.name);
    setParcels(driverParcels);
  };

  const handleUpdateLocation = (parcelId: string) => {
    const updated = updateParcelLocation(parcelId);
    if (updated) {
      loadDeliveries();
      toast({
        title: 'Location updated',
        description: `Package ${parcelId} location has been updated`
      });
    }
  };

  const todayDeliveries = parcels.filter(p => p.status !== 'Delivered');
  const completed = parcels.filter(p => p.status === 'Delivered').length;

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
        <h1 className="text-4xl font-bold mb-2">Driver Dashboard</h1>
        <p className="text-lg text-muted-foreground">Hello, {user.name}! Here are your deliveries.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Active Deliveries</p>
                <p className="text-3xl font-bold">{todayDeliveries.length}</p>
              </div>
              <div className="bg-orange-100 p-3 rounded-lg">
                <Package className="h-6 w-6 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Completed Today</p>
                <p className="text-3xl font-bold">{completed}</p>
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
                <p className="text-sm text-muted-foreground mb-1">Total Parcels</p>
                <p className="text-3xl font-bold">{parcels.length}</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-lg">
                <Navigation className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Today's Deliveries */}
      <Card>
        <CardHeader>
          <CardTitle>Today's Deliveries</CardTitle>
          <CardDescription>Active packages assigned to you</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {todayDeliveries.map((parcel) => (
              <div key={parcel.id} className="border rounded-lg p-4 hover:border-primary transition">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-lg">{parcel.id}</span>
                      <Badge className={getStatusColor(parcel.status)}>
                        {parcel.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Destination: {parcel.destination} • ETA: {parcel.eta}
                    </p>
                  </div>
                  <Button 
                    onClick={() => handleUpdateLocation(parcel.id)}
                    size="sm"
                  >
                    <MapPin className="h-4 w-4 mr-2" />
                    Update Location
                  </Button>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm bg-slate-50 p-3 rounded">
                  <div>
                    <span className="text-muted-foreground block">Current Location</span>
                    <span className="font-medium">{parcel.location}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground block">Delivery Date</span>
                    <span className="font-medium">
                      {new Date(parcel.deliveryDate).toLocaleDateString()}
                    </span>
                  </div>
                  <div>
                    <span className="text-muted-foreground block">Delivery Time</span>
                    <span className="font-medium">{parcel.deliveryTime}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground block">Weight</span>
                    <span className="font-medium">{parcel.weight} kg</span>
                  </div>
                </div>
              </div>
            ))}

            {todayDeliveries.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                <Package className="h-12 w-12 mx-auto mb-3 opacity-50" />
                <p>No active deliveries</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        <Card className="hover:border-primary transition">
          <CardContent className="pt-6">
            <Navigation className="h-8 w-8 mb-3 text-primary" />
            <h3 className="font-semibold mb-2">Route Navigation</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Optimize your delivery route for efficiency
            </p>
            <Button variant="outline" className="w-full">View Route Map</Button>
          </CardContent>
        </Card>

        <Card className="hover:border-primary transition">
          <CardContent className="pt-6">
            <Clock className="h-8 w-8 mb-3 text-primary" />
            <h3 className="font-semibold mb-2">Delivery Schedule</h3>
            <p className="text-sm text-muted-foreground mb-4">
              View your complete delivery timeline
            </p>
            <Button variant="outline" className="w-full">View Schedule</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
