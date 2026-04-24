import { createBrowserRouter, Navigate } from 'react-router';
import { Root } from './pages/Root';
import { Landing } from './pages/Landing';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { CardholderDashboard } from './pages/CardholderDashboard';
import { RequesterDashboard } from './pages/RequesterDashboard';
import { AdminDashboard } from './pages/AdminDashboard';
import { Profile } from './pages/Profile';
import { KYCVerification } from './pages/KYCVerification';
import { Transactions } from './pages/Transactions';
import { Wallet } from './pages/Wallet';
import { Matching } from './pages/Matching';
import { NotFound } from './pages/NotFound';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      { index: true, Component: Landing },
      { path: 'login', Component: Login },
      { path: 'register', Component: Register },
      { path: 'cardholder/dashboard', Component: CardholderDashboard },
      { path: 'requester/dashboard', Component: RequesterDashboard },
      { path: 'admin/dashboard', Component: AdminDashboard },
      { path: 'profile', Component: Profile },
      { path: 'kyc', Component: KYCVerification },
      { path: 'transactions', Component: Transactions },
      { path: 'wallet', Component: Wallet },
      { path: 'matching', Component: Matching },
      { path: '*', Component: NotFound },
    ],
  },
]);
