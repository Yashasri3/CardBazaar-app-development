import { useState } from 'react';
import { DashboardLayout } from '../components/DashboardLayout';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';
import { useAuth } from '../context/AuthContext';
import { Users, Zap, TrendingUp, Clock, Star, Shield } from 'lucide-react';
import { Avatar, AvatarFallback } from '../components/ui/avatar';
import { toast } from 'sonner';

interface Match {
  id: string;
  name: string;
  trustScore: number;
  rating: number;
  totalTransactions: number;
  responseTime: number;
  kycVerified: boolean;
  matchScore: number;
  cardTypes?: string[];
  earning?: string;
  discount?: string;
}

export const Matching = () => {
  const { user } = useAuth();
  const [isMatching, setIsMatching] = useState(false);

  const aiMatchingFactors = [
    { label: 'Trust Score', weight: 35, icon: Shield },
    { label: 'Response Time', weight: 25, icon: Clock },
    { label: 'User Rating', weight: 20, icon: Star },
    { label: 'Transaction History', weight: 15, icon: TrendingUp },
    { label: 'Availability', weight: 5, icon: Users },
  ];

  const topMatches: Match[] = user?.role === 'requester' ? [
    {
      id: '1',
      name: 'Rajesh Kumar',
      trustScore: 95,
      rating: 4.9,
      totalTransactions: 156,
      responseTime: 8,
      kycVerified: true,
      matchScore: 98,
      cardTypes: ['HDFC Millennia', 'SBI Cashback'],
      earning: '₹450',
      discount: '10% + ₹2000 CB',
    },
    {
      id: '2',
      name: 'Priya Sharma',
      trustScore: 88,
      rating: 4.7,
      totalTransactions: 89,
      responseTime: 12,
      kycVerified: true,
      matchScore: 92,
      cardTypes: ['ICICI Amazon Pay', 'Axis Flipkart'],
      earning: '₹380',
      discount: 'Unlimited 5% CB',
    },
    {
      id: '3',
      name: 'Amit Patel',
      trustScore: 91,
      rating: 4.8,
      totalTransactions: 124,
      responseTime: 10,
      kycVerified: true,
      matchScore: 90,
      cardTypes: ['AMEX Platinum', 'HDFC Regalia'],
      earning: '₹520',
      discount: '15% Instant',
    },
  ] : [
    {
      id: '1',
      name: 'Neha Singh',
      trustScore: 87,
      rating: 4.6,
      totalTransactions: 45,
      responseTime: 0,
      kycVerified: true,
      matchScore: 94,
    },
    {
      id: '2',
      name: 'Karan Desai',
      trustScore: 92,
      rating: 4.8,
      totalTransactions: 78,
      responseTime: 0,
      kycVerified: true,
      matchScore: 91,
    },
    {
      id: '3',
      name: 'Simran Kaur',
      trustScore: 85,
      rating: 4.5,
      totalTransactions: 34,
      responseTime: 0,
      kycVerified: true,
      matchScore: 88,
    },
  ];

  const handleFindMatches = () => {
    setIsMatching(true);
    setTimeout(() => {
      setIsMatching(false);
      toast.success(`Found ${topMatches.length} AI-matched ${user?.role === 'requester' ? 'cardholders' : 'requesters'}!`);
    }, 2000);
  };

  const handleConnect = (matchId: string, matchName: string) => {
    toast.success(`Connection request sent to ${matchName}!`);
  };

  return (
    <DashboardLayout title="Smart Matching">
      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        <Card className="p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold">AI-Powered Matching System</h3>
              <p className="text-sm text-gray-600">
                Using machine learning to find the best {user?.role === 'requester' ? 'cardholders' : 'requesters'} for you
              </p>
            </div>
            <Button onClick={handleFindMatches} disabled={isMatching} className="gap-2">
              <Zap className="h-4 w-4" />
              {isMatching ? 'Matching...' : 'Find Matches'}
            </Button>
          </div>

          <div className="space-y-3">
            <h4 className="font-semibold text-sm">Matching Algorithm Factors:</h4>
            {aiMatchingFactors.map((factor, idx) => (
              <div key={idx} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <factor.icon className="h-4 w-4 text-blue-600" />
                    <span>{factor.label}</span>
                  </div>
                  <span className="font-semibold">{factor.weight}%</span>
                </div>
                <Progress value={factor.weight} className="h-1.5" />
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-start gap-3">
              <Zap className="h-5 w-5 text-blue-600 mt-0.5" />
              <div>
                <p className="font-semibold text-blue-900">Real-time Matching</p>
                <p className="text-sm text-blue-700">
                  Our AI analyzes trust scores, transaction history, response times, and user ratings to find the perfect match instantly.
                </p>
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Your Match Score</h3>
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-32 h-32 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-white mb-3">
              <div>
                <p className="text-4xl font-bold">{user?.trustScore}</p>
                <p className="text-sm">/ 100</p>
              </div>
            </div>
            <p className="text-sm text-gray-600">Based on your profile and history</p>
          </div>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Trust Score</span>
              <span className="font-semibold">{user?.trustScore}/100</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Avg Rating</span>
              <span className="font-semibold">4.6 ⭐</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Total Transactions</span>
              <span className="font-semibold">
                {user?.role === 'cardholder' ? '23' : '15'}
              </span>
            </div>
            {user?.role === 'cardholder' && (
              <div className="flex justify-between">
                <span className="text-gray-600">Response Time</span>
                <span className="font-semibold">{user.responseTime} min</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-gray-600">KYC Status</span>
              <Badge variant={user?.kycVerified ? 'default' : 'secondary'} className="text-xs">
                {user?.kycVerified ? 'Verified' : 'Pending'}
              </Badge>
            </div>
          </div>
        </Card>
      </div>

      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">
          Top AI Matches ({topMatches.length})
        </h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {topMatches.map((match) => (
            <Card key={match.id} className="p-4 hover:shadow-lg transition-shadow border-2">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className="bg-blue-100 text-blue-600">
                      {match.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-semibold">{match.name}</h4>
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                      <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                      <span>{match.rating}</span>
                    </div>
                  </div>
                </div>
                <Badge className="bg-green-100 text-green-800">
                  {match.matchScore}% Match
                </Badge>
              </div>

              <div className="space-y-2 text-sm mb-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Trust Score</span>
                  <span className="font-semibold">{match.trustScore}/100</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Transactions</span>
                  <span className="font-semibold">{match.totalTransactions}</span>
                </div>
                {user?.role === 'requester' && (
                  <>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Response Time</span>
                      <span className="font-semibold">{match.responseTime} min</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Your Earning</span>
                      <span className="font-semibold text-green-600">{match.earning}</span>
                    </div>
                  </>
                )}
                <div className="flex items-center gap-1">
                  {match.kycVerified && (
                    <Badge variant="outline" className="text-xs">
                      <Shield className="h-3 w-3 mr-1" />
                      KYC Verified
                    </Badge>
                  )}
                </div>
              </div>

              {user?.role === 'requester' && match.cardTypes && (
                <div className="mb-4">
                  <p className="text-xs text-gray-600 mb-1">Available Cards:</p>
                  <div className="flex flex-wrap gap-1">
                    {match.cardTypes.map((card, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs">
                        {card}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              <Button
                onClick={() => handleConnect(match.id, match.name)}
                className="w-full"
                size="sm"
              >
                Connect
              </Button>
            </Card>
          ))}
        </div>
      </Card>
    </DashboardLayout>
  );
};
