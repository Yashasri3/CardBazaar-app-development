import { Outlet } from 'react-router';
import { AuthProvider } from '../context/AuthContext';
import { Toaster } from '../components/ui/sonner';

export const Root = () => {
  return (
    <AuthProvider>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <Outlet />
        <Toaster />
      </div>
    </AuthProvider>
  );
};
