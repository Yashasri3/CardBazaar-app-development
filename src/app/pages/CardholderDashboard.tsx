import { useState } from 'react';
import { DashboardLayout } from '../components/DashboardLayout';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Switch } from '../components/ui/switch';
import { Label } from '../components/ui/label';
import { useAuth } from '../context/AuthContext';
import { CreditCard, TrendingUp, Clock, CheckCircle, Zap, AlertCircle } from 'lucide-react';
import { Progress } from '../components/ui/progress';
import { toast } from 'sonner';

interface MatchRequest {
  id: string;
  requester: string;
  product: string;
  platform: string;
  cardNeeded: string;
  discount: string;
  earning: string;
  trustScore: number;
  timestamp: string;
}

export const CardholderDashboard = () => {
  const { user } = useAuth();
  const [availability, setAvailability] = useState(true);

  const stats = [
    { icon: CreditCard, label: 'Active Cards', value: user?.cardTypes?.length.toString() || '0', color: 'text-blue-600', bg: 'bg-blue-100' },
    { icon: TrendingUp, label: 'Total Earnings', value: '₹8,320', color: 'text-green-600', bg: 'bg-green-100' },
    { icon: Clock, label: 'Pending Matches', value: '2', color: 'text-orange-600', bg: 'bg-orange-100' },
    { icon: CheckCircle, label: 'Completed', value: '23', color: 'text-purple-600', bg: 'bg-purple-100' },
  ];

  const pendingMatches: MatchRequest[] = [
    {
      id: '1',
      requester: 'Amit S.',
      product: 'iPhone 15 Pro (128GB)',
      platform: 'Amazon',
      cardNeeded: 'HDFC Millennia',
      discount: '10% + ₹2000 CB',
      earning: '₹450',
      trustScore: 85,
      timestamp: '5 mins ago',
    },
    {
      id: '2',
      requester: 'Neha K.',
      product: 'Samsung Galaxy Watch 6',
      platform: 'Flipkart',
      cardNeeded: 'SBI Cashback',
      discount: '15% Instant',
      earning: '₹320',
      trustScore: 92,
      timestamp: '12 mins ago',
    },
  ];

  const recentTransactions = [
    { id: '1', requester: 'Raj M.', product: 'MacBook Air M2', earning: '₹850', status: 'completed', rating: 5 },
    { id: '2', requester: 'Priya T.', product: 'Sony WH-1000XM5', earning: '₹380', status: 'completed', rating: 5 },
    { id: '3', requester: 'Karan D.', product: 'iPad Air', earning: '₹520', status: 'in-progress', rating: null },
  ];

  const handleAcceptMatch = (matchId: string) => {
    toast.success('Match accepted! Transaction initiated.');
  };

  const handleRejectMatch = (matchId: string) => {
    toast.info('Match rejected.');
  };

  const toggleAvailability = () => {
    setAvailability(!availability);
    toast.success(availability ? 'You are now offline' : 'You are now online for matching');
  };

  return (
    <DashboardLayout title="Cardholder Dashboard">
      {!user?.kycVerified && (
        <Card className="p-4 mb-6 bg-yellow-50 border-yellow-200">
          <div className="flex items-center gap-3">
            <AlertCircle className="h-5 w-5 text-yellow-600" />
            <div className="flex-1">
              <p className="font-semibold text-yellow-800">KYC Verification Pending</p>
              <p className="text-sm text-yellow-700">Complete KYC to start earning from card discounts</p>
            </div>
            <Button size="sm" variant="outline">Verify Now</Button>
          </div>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, idx) => (
          <Card key={idx} className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                <p className="text-2xl font-bold">{stat.value}</p>
              </div>
              <div className={`${stat.bg} p-3 rounded-full`}>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Availability Status</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="availability" className="text-base">Accept New Matches</Label>
                <p className="text-sm text-gray-600">Toggle to control match requests</p>
              </div>
              <Switch
                id="availability"
                checked={availability}
                onCheckedChange={toggleAvailability}
              />
            </div>
            <div className={`p-3 rounded-lg ${availability ? 'bg-green-50 border border-green-200' : 'bg-gray-50 border border-gray-200'}`}>
              <div className="flex items-center gap-2">
                <Zap className={`h-5 w-5 ${availability ? 'text-green-600' : 'text-gray-400'}`} />
                <span className={`font-semibold ${availability ? 'text-green-800' : 'text-gray-600'}`}>
                  {availability ? 'Online - Accepting Matches' : 'Offline'}
                </span>
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">My Cards</h3>
          <div className="space-y-2">
            {user?.cardTypes?.map((card, idx) => (
              <div key={idx} className="flex items-center justify-between p-2 bg-blue-50 rounded-lg">
                <span className="text-sm font-medium">{card}</span>
                <Badge variant="secondary" className="text-xs">Active</Badge>
              </div>
            ))}
          </div>
          <Button variant="outline" size="sm" className="w-full mt-3">+ Add Card</Button>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Performance</h3>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Response Time</span>
                <span className="font-semibold">{user?.responseTime || 0} min</span>
              </div>
              <Progress value={100 - (user?.responseTime || 0) * 2} className="h-2" />
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Trust Score</span>
                <span className="font-semibold">{user?.trustScore}/100</span>
              </div>
              <Progress value={user?.trustScore} className="h-2" />
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Success Rate</span>
              <span className="font-semibold">96%</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Avg Rating</span>
              <span className="font-semibold">4.8 ⭐</span>
            </div>
          </div>
        </Card>
      </div>

      <Card className="p-6 mb-6">
        <h3 className="text-lg font-semibold mb-4">Pending Match Requests</h3>
        <div className="space-y-4">
          {pendingMatches.map((match) => (
            <div key={match.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="font-semibold">{match.product}</h4>
                    <Badge className="bg-blue-100 text-blue-800">New</Badge>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-sm">
                    <div>
                      <span className="text-gray-600">Requester: </span>
                      <span className="font-medium">{match.requester}</span>
                      <Badge variant="outline" className="ml-2 text-xs">
                        Trust: {match.trustScore}
                      </Badge>
                    </div>
                    <div>
                      <span className="text-gray-600">Card: </span>
                      <span className="font-medium">{match.cardNeeded}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Your Earning: </span>
                      <span className="font-medium text-green-600">{match.earning}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Discount: </span>
                      <span className="font-medium">{match.discount}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Platform: </span>
                      <span className="font-medium">{match.platform}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Time: </span>
                      <span className="font-medium">{match.timestamp}</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" onClick={() => handleAcceptMatch(match.id)}>Accept</Button>
                  <Button size="sm" variant="outline" onClick={() => handleRejectMatch(match.id)}>Reject</Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Recent Transactions</h3>
        <div className="space-y-3">
          {recentTransactions.map((txn) => (
            <div key={txn.id} className="border rounded-lg p-4 flex items-center justify-between">
              <div>
                <h4 className="font-semibold mb-1">{txn.product}</h4>
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <span>Requester: {txn.requester}</span>
                  <span className="text-green-600 font-medium">+{txn.earning}</span>
                  {txn.rating && <span>⭐ {txn.rating}/5</span>}
                </div>
              </div>
              <Badge variant={txn.status === 'completed' ? 'default' : 'secondary'}>
                {txn.status}
              </Badge>
            </div>
          ))}
        </div>
      </Card>
    </DashboardLayout>
  );
};
