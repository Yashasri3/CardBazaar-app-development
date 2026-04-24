import React, { createContext, useContext, useState, useEffect } from 'react';

export type UserRole = 'cardholder' | 'requester' | 'admin';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  phone: string;
  kycVerified: boolean;
  trustScore: number;
  walletBalance: number;
  profileImage?: string;
  createdAt: string;
  cardTypes?: string[];
  responseTime?: number;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, role: UserRole) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
  isLoading: boolean;
}

interface RegisterData {
  email: string;
  password: string;
  name: string;
  phone: string;
  role: UserRole;
  cardTypes?: string[];
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('cardBazaarUser');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string, role: UserRole) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 800));

    const mockUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      name: email.split('@')[0],
      role,
      phone: '+91 98765 43210',
      kycVerified: Math.random() > 0.5,
      trustScore: Math.floor(Math.random() * 30) + 70,
      walletBalance: Math.floor(Math.random() * 5000),
      createdAt: new Date().toISOString(),
      cardTypes: role === 'cardholder' ? ['HDFC Millennia', 'SBI Cashback', 'ICICI Amazon Pay'] : undefined,
      responseTime: role === 'cardholder' ? Math.floor(Math.random() * 30) + 5 : undefined,
    };

    setUser(mockUser);
    localStorage.setItem('cardBazaarUser', JSON.stringify(mockUser));
    setIsLoading(false);
  };

  const register = async (data: RegisterData) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));

    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      email: data.email,
      name: data.name,
      role: data.role,
      phone: data.phone,
      kycVerified: false,
      trustScore: 50,
      walletBalance: 0,
      createdAt: new Date().toISOString(),
      cardTypes: data.cardTypes,
      responseTime: data.role === 'cardholder' ? 15 : undefined,
    };

    setUser(newUser);
    localStorage.setItem('cardBazaarUser', JSON.stringify(newUser));
    setIsLoading(false);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('cardBazaarUser');
  };

  const updateUser = (updates: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...updates };
      setUser(updatedUser);
      localStorage.setItem('cardBazaarUser', JSON.stringify(updatedUser));
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, updateUser, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
