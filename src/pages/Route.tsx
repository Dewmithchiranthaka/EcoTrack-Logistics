import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { MapPin, TrendingDown, Clock, DollarSign, AlertCircle } from 'lucide-react';
import { vehicles } from '@/lib/data';
import { calculateRouteOptions, type RouteResult } from '@/lib/routing';
import { useToast } from '@/hooks/use-toast';
import { RouteMap } from '@/components/features/RouteMap';

export const Route = () => {
  const [pickup, setPickup] = useState('Colombo Fort');
  const [delivery, setDelivery] = useState('Kandy City Center');
  const [vehicleType, setVehicleType] = useState('Van');
  const [routes, setRoutes] = useState<RouteResult[]>([]);
  const [apiFailure, setApiFailure] = useState(false);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleCalculate = () => {
    if (!pickup.trim() || !delivery.trim()) {
      toast({
        variant: 'destructive',
        title: 'Missing information',
        description: 'Please enter both pickup and delivery locations'
      });
      return;
    }

    setLoading(true);
    
    // Simulate calculation delay
    setTimeout(() => {
      const result = calculateRouteOptions(pickup, delivery, vehicleType);
      setRoutes(result.routes);
      setApiFailure(result.apiFailure);
      setLoading(false);
      
      if (result.apiFailure) {
        toast({
          variant: 'default',
          title: 'Using cached data',
          description: 'Route API unavailable - showing results from cached data'
        });
      } else {
        toast({
          title: 'Routes calculated!',
          description: 'Compare options below'
        });
      }
    }, 1200);
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Route Optimization</h1>
        <p className="text-lg text-muted-foreground">
          Calculate optimal routes and compare emissions
        </p>
      </div>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Route Parameters</CardTitle>
          <CardDescription>Enter journey details to calculate route options</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div>
              <Label htmlFor="pickup">Pickup Location</Label>
              <Input
                id="pickup"
                placeholder="e.g., Colombo Fort"
                value={pickup}
                onChange={(e) => setPickup(e.target.value)}
                className="mt-1.5"
              />
            </div>
            <div>
              <Label htmlFor="delivery">Delivery Location</Label>
              <Input
                id="delivery"
                placeholder="e.g., Kandy City Center"
                value={delivery}
                onChange={(e) => setDelivery(e.target.value)}
                className="mt-1.5"
              />
            </div>
            <div>
              <Label htmlFor="vehicle">Vehicle Type</Label>
              <Select value={vehicleType} onValueChange={setVehicleType}>
                <SelectTrigger id="vehicle" className="mt-1.5">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {vehicles.map((v) => (
                    <SelectItem key={v.type} value={v.type}>
                      {v.type} ({v.emission} kg CO₂/mile)
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <Button onClick={handleCalculate} disabled={loading} className="w-full md:w-auto">
            <MapPin className="h-4 w-4 mr-2" />
            {loading ? 'Calculating...' : 'Calculate Routes'}
          </Button>
        </CardContent>
      </Card>

      {apiFailure && (
        <Alert className="mb-6">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            <strong>API Unavailable:</strong> Using cached route data. Results may not reflect current traffic conditions.
          </AlertDescription>
        </Alert>
      )}

      {routes.length > 0 && (
        <div className="space-y-6">
          {/* Comparison Table */}
          <Card>
            <CardHeader>
              <CardTitle>Route Comparison</CardTitle>
              <CardDescription>Compare distance, time, emissions, and cost</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4 font-semibold">Route Type</th>
                      <th className="text-left py-3 px-4 font-semibold">Distance</th>
                      <th className="text-left py-3 px-4 font-semibold">Time</th>
                      <th className="text-left py-3 px-4 font-semibold">CO₂ Emissions</th>
                      <th className="text-left py-3 px-4 font-semibold">Fuel Cost (LKR)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {routes.map((route, idx) => (
                      <tr key={idx} className={`border-b ${idx === 1 ? 'bg-green-50' : ''}`}>
                        <td className="py-4 px-4 font-medium">
                          {route.type}
                          {idx === 1 && (
                            <span className="ml-2 text-xs bg-green-500 text-white px-2 py-1 rounded">
                              Eco Choice
                            </span>
                          )}
                        </td>
                        <td className="py-4 px-4">{route.distance} miles</td>
                        <td className="py-4 px-4">{route.time} min</td>
                        <td className="py-4 px-4 font-semibold text-green-600">
                          {route.co2Emissions} kg
                        </td>
                        <td className="py-4 px-4">Rs. {route.fuelCostLKR.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* Route Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {routes.map((route, idx) => (
              <Card key={idx} className={idx === 1 ? 'border-2 border-primary' : ''}>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    {route.type}
                    {idx === 1 && (
                      <span className="text-sm bg-primary text-white px-3 py-1 rounded-full">
                        Recommended
                      </span>
                    )}
                  </CardTitle>
                  <CardDescription>
                    {idx === 0 ? 'Fastest route available' : 'Lowest environmental impact'}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-primary" />
                      <div>
                        <div className="text-sm text-muted-foreground">Distance</div>
                        <div className="font-semibold">{route.distance} mi</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-primary" />
                      <div>
                        <div className="text-sm text-muted-foreground">Time</div>
                        <div className="font-semibold">{route.time} min</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <TrendingDown className="h-4 w-4 text-green-600" />
                      <div>
                        <div className="text-sm text-muted-foreground">CO₂</div>
                        <div className="font-semibold text-green-600">{route.co2Emissions} kg</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <DollarSign className="h-4 w-4 text-primary" />
                      <div>
                        <div className="text-sm text-muted-foreground">Fuel Cost</div>
                        <div className="font-semibold">Rs. {route.fuelCostLKR.toLocaleString()}</div>
                      </div>
                    </div>
                  </div>

                  {/* Interactive Route Map */}
                  <div className="rounded-lg overflow-hidden border border-slate-200" style={{ height: '250px' }}>
                    <RouteMap 
                      routePoints={route.coordinates} 
                      routeType={route.type}
                      distance={route.distance}
                    />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {routes.length === 0 && !loading && (
        <Card className="border-dashed">
          <CardContent className="py-12 text-center text-muted-foreground">
            <MapPin className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>Enter route details above to calculate options</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
