import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Search, MapPin, User, Clock, RefreshCw, AlertTriangle } from 'lucide-react';
import { getParcelById, updateParcelLocation, checkDelayAlert } from '@/lib/tracking';
import { useToast } from '@/hooks/use-toast';
import { DeliveryMap } from '@/components/features/DeliveryMap';
import type { Parcel } from '@/lib/data';

export const Track = () => {
  const [trackingId, setTrackingId] = useState('');
  const [parcel, setParcel] = useState<Parcel | null>(null);
  const [loading, setLoading] = useState(false);
  const [showDelay, setShowDelay] = useState(false);
  const [autoRefresh, setAutoRefresh] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (autoRefresh && parcel) {
      interval = setInterval(() => {
        console.log('Auto-refreshing location...');
        handleUpdateLocation();
      }, 30000); // 30 seconds
    }
    
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [autoRefresh, parcel]);

  const handleSearch = () => {
    if (!trackingId.trim()) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Please enter a tracking ID'
      });
      return;
    }

    setLoading(true);
    
    // Simulate API delay
    setTimeout(() => {
      const foundParcel = getParcelById(trackingId);
      
      if (foundParcel) {
        setParcel(foundParcel);
        setShowDelay(checkDelayAlert(foundParcel));
        setAutoRefresh(true);
        toast({
          title: 'Package found!',
          description: `Tracking ${foundParcel.id}`
        });
      } else {
        toast({
          variant: 'destructive',
          title: 'Not found',
          description: 'No package found with this tracking ID. Try ECO123, ECO456, ECO789'
        });
        setParcel(null);
        setAutoRefresh(false);
      }
      
      setLoading(false);
    }, 800);
  };

  const handleUpdateLocation = () => {
    if (!parcel) return;
    
    const updated = updateParcelLocation(parcel.id);
    if (updated) {
      setParcel(updated);
      setShowDelay(checkDelayAlert(updated));
      console.log('Location updated:', updated);
    }
  };

  const getStatusColor = (status: Parcel['status']) => {
    switch (status) {
      case 'Picked Up': return 'bg-blue-500';
      case 'In Transit': return 'bg-yellow-500';
      case 'Out for Delivery': return 'bg-orange-500';
      case 'Delivered': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Track Your Package</h1>
        <p className="text-lg text-muted-foreground">
          Enter your tracking ID to see real-time location updates
        </p>
      </div>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Enter Tracking ID</CardTitle>
          <CardDescription>Format: ECO123, ECO456, ECO789, ECO234, ECO567</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-3">
            <Input
              placeholder="Enter tracking ID (e.g., ECO123)"
              value={trackingId}
              onChange={(e) => setTrackingId(e.target.value.toUpperCase())}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              className="text-base"
            />
            <Button onClick={handleSearch} disabled={loading}>
              <Search className="h-4 w-4 mr-2" />
              {loading ? 'Searching...' : 'Track'}
            </Button>
          </div>
        </CardContent>
      </Card>

      {parcel && (
        <div className="space-y-6">
          {showDelay && (
            <Alert variant="destructive">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                <strong>Delay Alert:</strong> Delivery is running more than 30 minutes behind schedule. Driver is working to minimize delays.
              </AlertDescription>
            </Alert>
          )}

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Package {parcel.id}</CardTitle>
                <Badge className={getStatusColor(parcel.status)}>
                  {parcel.status}
                </Badge>
              </div>
              <CardDescription>
                Auto-refreshing every 30 seconds
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Status Progress */}
              <div className="relative">
                <div className="flex justify-between mb-2">
                  {['Picked Up', 'In Transit', 'Out for Delivery', 'Delivered'].map((status, idx) => {
                    const statuses = ['Picked Up', 'In Transit', 'Out for Delivery', 'Delivered'];
                    const currentIdx = statuses.indexOf(parcel.status);
                    const isActive = idx <= currentIdx;
                    
                    return (
                      <div key={status} className="flex flex-col items-center flex-1">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          isActive ? 'bg-primary text-white' : 'bg-gray-200 text-gray-400'
                        }`}>
                          {idx + 1}
                        </div>
                        <span className={`text-xs mt-2 text-center ${
                          isActive ? 'text-foreground font-medium' : 'text-muted-foreground'
                        }`}>
                          {status}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Details Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-lg md:col-span-2">
                  <Clock className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <div className="text-sm font-medium text-muted-foreground">Scheduled Delivery</div>
                    <div className="font-semibold">
                      {new Date(parcel.deliveryDate).toLocaleDateString('en-US', { 
                        weekday: 'long', 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}
                    </div>
                    <div className="text-sm text-muted-foreground mt-1">
                      Time: {parcel.deliveryTime} ({parcel.eta})
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-lg">
                  <MapPin className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <div className="text-sm font-medium text-muted-foreground">Current Location</div>
                    <div className="font-semibold">{parcel.location}</div>
                    <div className="text-sm text-muted-foreground mt-1">
                      GPS: {parcel.lat.toFixed(6)}, {parcel.lng.toFixed(6)}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-lg">
                  <User className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <div className="text-sm font-medium text-muted-foreground">Driver</div>
                    <div className="font-semibold">{parcel.driver}</div>
                  </div>
                </div>



                <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-lg">
                  <MapPin className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <div className="text-sm font-medium text-muted-foreground">Destination</div>
                    <div className="font-semibold">{parcel.destination}</div>
                  </div>
                </div>
              </div>

              {/* Interactive Map */}
              <div className="rounded-lg overflow-hidden border border-slate-200" style={{ height: '400px' }}>
                <DeliveryMap parcel={parcel} />
              </div>

              {/* Update Button */}
              <Button 
                onClick={handleUpdateLocation} 
                variant="outline" 
                className="w-full"
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Update Location Now (Simulates 5-min GPS Update)
              </Button>
            </CardContent>
          </Card>
        </div>
      )}

      {!parcel && !loading && (
        <Card className="border-dashed">
          <CardContent className="py-12 text-center text-muted-foreground">
            <Search className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>Enter a tracking ID above to see package details</p>
            <p className="text-sm mt-2">Try: ECO123, ECO456, ECO789, ECO234, ECO567</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
