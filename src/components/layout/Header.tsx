import { Link, useNavigate } from 'react-router-dom';
import { Package, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getCurrentUser, logout } from '@/lib/auth';
import { useToast } from '@/hooks/use-toast';

export const Header = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const user = getCurrentUser();

  const handleLogout = () => {
    logout();
    toast({
      title: 'Logged out successfully',
      description: 'See you next time!'
    });
    navigate('/login');
  };

  return (
    <header className="border-b bg-white sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition">
            <div className="bg-primary rounded-lg p-2">
              <Package className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold text-foreground">EcoTrack</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-sm font-medium hover:text-primary transition">
              Home
            </Link>
            <Link to="/track" className="text-sm font-medium hover:text-primary transition">
              Track
            </Link>
            <Link to="/route" className="text-sm font-medium hover:text-primary transition">
              Route
            </Link>
            <Link to="/support" className="text-sm font-medium hover:text-primary transition">
              Support
            </Link>
            {user && (
              <Link to="/dashboard" className="text-sm font-medium hover:text-primary transition">
                Dashboard
              </Link>
            )}
          </nav>

          <div className="flex items-center gap-3">
            {user ? (
              <div className="flex items-center gap-3">
                <span className="text-sm text-muted-foreground hidden sm:inline">
                  {user.name}
                </span>
                <Button variant="outline" size="sm" onClick={handleLogout}>
                  <LogOut className="h-4 w-4 mr-2" />
                  Logout
                </Button>
              </div>
            ) : (
              <Button size="sm" asChild>
                <Link to="/login">Login</Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
