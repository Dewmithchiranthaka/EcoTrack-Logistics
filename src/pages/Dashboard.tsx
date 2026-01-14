import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCurrentUser } from '@/lib/auth';
import { CustomerDashboard } from '@/components/features/CustomerDashboard';
import { DriverDashboard } from '@/components/features/DriverDashboard';
import { SupervisorDashboard } from '@/components/features/SupervisorDashboard';

export const Dashboard = () => {
  const navigate = useNavigate();
  const user = getCurrentUser();

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user) return null;

  switch (user.role) {
    case 'customer':
      return <CustomerDashboard user={user} />;
    case 'driver':
      return <DriverDashboard user={user} />;
    case 'supervisor':
      return <SupervisorDashboard user={user} />;
    default:
      return null;
  }
};
