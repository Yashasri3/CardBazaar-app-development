import { DashboardLayout } from '../components/DashboardLayout';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Users, CreditCard, AlertTriangle, TrendingUp, Activity, DollarSign } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../components/ui/table';

export const AdminDashboard = () => {
  const stats = [
    { icon: Users, label: 'Total Users', value: '2,847', change: '+12%', color: 'text-blue-600', bg: 'bg-blue-100' },
    { icon: Activity, label: 'Active Matches', value: '156', change: '+8%', color: 'text-green-600', bg: 'bg-green-100' },
    { icon: DollarSign, label: 'Total Volume', value: '₹42.5L', change: '+23%', color: 'text-purple-600', bg: 'bg-purple-100' },
    { icon: AlertTriangle, label: 'Fraud Alerts', value: '3', change: '-40%', color: 'text-red-600', bg: 'bg-red-100' },
  ];

  const fraudAlerts = [
    { id: '1', user: 'user_4521', type: 'Multiple Failed Transactions', severity: 'high', timestamp: '10 mins ago' },
    { id: '2', user: 'user_7893', type: 'Suspicious Pattern Detected', severity: 'medium', timestamp: '1 hour ago' },
    { id: '3', user: 'user_1234', type: 'Unusual Transaction Amount', severity: 'low', timestamp: '3 hours ago' },
  ];

  const recentUsers = [
    { id: '1', name: 'Amit Kumar', email: 'amit@example.com', role: 'cardholder', kycStatus: 'verified', trustScore: 85, joined: '2 days ago' },
    { id: '2', name: 'Priya Sharma', email: 'priya@example.com', role: 'requester', kycStatus: 'pending', trustScore: 72, joined: '1 day ago' },
    { id: '3', name: 'Rahul Patel', email: 'rahul@example.com', role: 'cardholder', kycStatus: 'verified', trustScore: 91, joined: '5 hours ago' },
  ];

  const transactions = [
    { id: 'TXN001', requester: 'Neha S.', cardholder: 'Raj M.', amount: '₹14,900', status: 'completed', platform: 'Amazon' },
    { id: 'TXN002', requester: 'Karan D.', cardholder: 'Priya T.', amount: '₹8,450', status: 'in-progress', platform: 'Flipkart' },
    { id: 'TXN003', requester: 'Simran K.', cardholder: 'Amit K.', amount: '₹22,100', status: 'escrow', platform: 'Myntra' },
  ];

  return (
    <DashboardLayout title="Admin Dashboard">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, idx) => (
          <Card key={idx} className="p-6">
            <div className="flex items-center justify-between mb-2">
              <div className={`${stat.bg} p-3 rounded-full`}>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
              <Badge variant={stat.change.startsWith('+') ? 'default' : 'secondary'}>
                {stat.change}
              </Badge>
            </div>
            <p className="text-sm text-gray-600">{stat.label}</p>
            <p className="text-2xl font-bold">{stat.value}</p>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Fraud Alerts</h3>
            <Badge variant="destructive">{fraudAlerts.length} Active</Badge>
          </div>
          <div className="space-y-3">
            {fraudAlerts.map((alert) => (
              <div key={alert.id} className="border border-red-200 rounded-lg p-4 bg-red-50">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <AlertTriangle className="h-4 w-4 text-red-600" />
                      <span className="font-semibold text-red-900">{alert.type}</span>
                    </div>
                    <p className="text-sm text-red-700">User ID: {alert.user}</p>
                    <p className="text-xs text-red-600 mt-1">{alert.timestamp}</p>
                  </div>
                  <Badge variant={
                    alert.severity === 'high' ? 'destructive' :
                    alert.severity === 'medium' ? 'default' : 'secondary'
                  }>
                    {alert.severity}
                  </Badge>
                </div>
                <div className="flex gap-2 mt-3">
                  <Button size="sm" variant="outline">Investigate</Button>
                  <Button size="sm" variant="destructive">Suspend User</Button>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Recent Users</h3>
          <div className="space-y-3">
            {recentUsers.map((user) => (
              <div key={user.id} className="border rounded-lg p-3">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h4 className="font-semibold">{user.name}</h4>
                    <p className="text-sm text-gray-600">{user.email}</p>
                  </div>
                  <div className="text-right">
                    <Badge variant="outline" className="mb-1">{user.role}</Badge>
                    <p className="text-xs text-gray-500">{user.joined}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Trust Score: <span className="font-semibold">{user.trustScore}</span></span>
                  <Badge variant={user.kycStatus === 'verified' ? 'default' : 'secondary'}>
                    KYC: {user.kycStatus}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Recent Transactions</h3>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Transaction ID</TableHead>
              <TableHead>Requester</TableHead>
              <TableHead>Cardholder</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Platform</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {transactions.map((txn) => (
              <TableRow key={txn.id}>
                <TableCell className="font-medium">{txn.id}</TableCell>
                <TableCell>{txn.requester}</TableCell>
                <TableCell>{txn.cardholder}</TableCell>
                <TableCell>{txn.amount}</TableCell>
                <TableCell>{txn.platform}</TableCell>
                <TableCell>
                  <Badge variant={
                    txn.status === 'completed' ? 'default' :
                    txn.status === 'in-progress' ? 'secondary' : 'outline'
                  }>
                    {txn.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Button size="sm" variant="ghost">View</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </DashboardLayout>
  );
};
