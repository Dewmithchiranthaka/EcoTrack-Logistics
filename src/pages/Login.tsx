import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Lock, User, UserPlus } from 'lucide-react';
import { login, signup, initializeUsers } from '@/lib/auth';
import { useToast } from '@/hooks/use-toast';
import { useEffect } from 'react';

export const Login = () => {
  const [isSignup, setIsSignup] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState<'customer' | 'driver' | 'supervisor'>('customer');
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    initializeUsers();
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    const user = login(username, password);
    
    if (user) {
      toast({
        title: 'Login successful!',
        description: `Welcome back, ${user.name}`
      });
      navigate('/dashboard');
    } else {
      toast({
        variant: 'destructive',
        title: 'Login failed',
        description: 'Invalid username or password'
      });
    }
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name.trim()) {
      toast({
        variant: 'destructive',
        title: 'Missing information',
        description: 'Please enter your full name'
      });
      return;
    }
    
    const result = signup(username, password, name, role);
    
    if (result.success && result.user) {
      toast({
        title: 'Account created!',
        description: result.message
      });
      
      // Auto-login after signup
      const user = login(username, password);
      if (user) {
        navigate('/dashboard');
      }
    } else {
      toast({
        variant: 'destructive',
        title: 'Signup failed',
        description: result.message
      });
    }
  };

  const quickLogin = (user: string) => {
    setUsername(user);
    setPassword('demo123');
    setIsSignup(false);
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-md">
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">
            {isSignup ? 'Sign Up for EcoTrack' : 'Login to EcoTrack'}
          </CardTitle>
          <CardDescription>
            {isSignup 
              ? 'Create a new account to get started' 
              : 'Access your role-based dashboard'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {!isSignup && (
            <Alert className="mb-6">
              <AlertDescription>
                <strong>Demo Credentials:</strong> Use demo accounts below or sign up for a new account
              </AlertDescription>
            </Alert>
          )}

          <form onSubmit={isSignup ? handleSignup : handleLogin} className="space-y-4">
            {isSignup && (
              <>
                <div>
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1.5"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="role">Account Type</Label>
                  <Select value={role} onValueChange={(value) => setRole(value as any)}>
                    <SelectTrigger id="role" className="mt-1.5">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="customer">Customer</SelectItem>
                      <SelectItem value="driver">Driver</SelectItem>
                      <SelectItem value="supervisor">Supervisor</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </>
            )}

            <div>
              <Label htmlFor="username">Username / Email</Label>
              <div className="relative mt-1.5">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="username"
                  type="text"
                  placeholder="Enter username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
            </div>

            <div>
              <Label htmlFor="password">Password</Label>
              <div className="relative mt-1.5">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
            </div>

            <Button type="submit" className="w-full">
              {isSignup ? (
                <>
                  <UserPlus className="h-4 w-4 mr-2" />
                  Create Account
                </>
              ) : (
                'Login'
              )}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <button
              onClick={() => {
                setIsSignup(!isSignup);
                setUsername('');
                setPassword('');
                setName('');
              }}
              className="text-sm text-primary hover:underline"
            >
              {isSignup 
                ? 'Already have an account? Login here' 
                : "Don't have an account? Sign up here"}
            </button>
          </div>

          {!isSignup && (
            <div className="mt-6">
              <div className="text-sm font-medium text-muted-foreground mb-3">Quick Login:</div>
              <div className="space-y-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => quickLogin('customer@ecotrack.lk')}
                  className="w-full justify-start"
                >
                  <User className="h-4 w-4 mr-2" />
                  Customer: customer@ecotrack.lk
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => quickLogin('driver01')}
                  className="w-full justify-start"
                >
                  <User className="h-4 w-4 mr-2" />
                  Driver: driver01
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => quickLogin('supervisor')}
                  className="w-full justify-start"
                >
                  <User className="h-4 w-4 mr-2" />
                  Supervisor: supervisor
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
