import { useState } from 'react';
import { DashboardLayout } from '../components/DashboardLayout';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';
import { useAuth } from '../context/AuthContext';
import { ShoppingCart, TrendingUp, Clock, CheckCircle, Link as LinkIcon, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';

interface DiscountDetection {
  platform: string;
  cardType: string;
  discount: string;
  detected: boolean;
}

export const RequesterDashboard = () => {
  const { user } = useAuth();
  const [productUrl, setProductUrl] = useState('');
  const [detecting, setDetecting] = useState(false);
  const [detectedDiscounts, setDetectedDiscounts] = useState<DiscountDetection[]>([]);

  const stats = [
    { icon: ShoppingCart, label: 'Active Requests', value: '3', color: 'text-blue-600', bg: 'bg-blue-100' },
    { icon: TrendingUp, label: 'Total Savings', value: '₹12,450', color: 'text-green-600', bg: 'bg-green-100' },
    { icon: Clock, label: 'Pending', value: '2', color: 'text-orange-600', bg: 'bg-orange-100' },
    { icon: CheckCircle, label: 'Completed', value: '15', color: 'text-purple-600', bg: 'bg-purple-100' },
  ];

  const recentRequests = [
    { id: '1', product: 'iPhone 15 Pro', platform: 'Amazon', status: 'matched', cardholder: 'Raj K.', discount: '10% + ₹2000 CB', savings: '₹14,900' },
    { id: '2', product: 'Sony WH-1000XM5', platform: 'Flipkart', status: 'pending', cardholder: '-', discount: '15% Instant', savings: '-' },
    { id: '3', product: 'MacBook Air M2', platform: 'Croma', status: 'completed', cardholder: 'Priya S.', discount: '₹5000 Cashback', savings: '₹5,000' },
  ];

  const handleDetectDiscount = async () => {
    if (!productUrl) {
      toast.error('Please enter a product URL');
      return;
    }

    setDetecting(true);
    await new Promise(resolve => setTimeout(resolve, 2000));

    const mockDiscounts: DiscountDetection[] = [
      { platform: 'Amazon', cardType: 'HDFC Millennia', discount: '10% instant + ₹2000 cashback', detected: true },
      { platform: 'Amazon', cardType: 'SBI Cashback', discount: '5% cashback (max ₹1000)', detected: true },
      { platform: 'Amazon', cardType: 'ICICI Amazon Pay', discount: 'Unlimited 5% cashback', detected: true },
    ];

    setDetectedDiscounts(mockDiscounts);
    setDetecting(false);
    toast.success(`Found ${mockDiscounts.length} card discounts!`);
  };

  return (
    <DashboardLayout title="Requester Dashboard">
      {!user?.kycVerified && (
        <Card className="p-4 mb-6 bg-yellow-50 border-yellow-200">
          <div className="flex items-center gap-3">
            <AlertCircle className="h-5 w-5 text-yellow-600" />
            <div className="flex-1">
              <p className="font-semibold text-yellow-800">KYC Verification Pending</p>
              <p className="text-sm text-yellow-700">Complete KYC to access all features and higher transaction limits</p>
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

      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Submit Product Link</h3>
          <div className="space-y-4">
            <div>
              <Label htmlFor="productUrl">Product URL</Label>
              <div className="flex gap-2 mt-2">
                <Input
                  id="productUrl"
                  placeholder="https://www.amazon.in/product/..."
                  value={productUrl}
                  onChange={(e) => setProductUrl(e.target.value)}
                />
                <Button onClick={handleDetectDiscount} disabled={detecting} className="whitespace-nowrap">
                  {detecting ? 'Detecting...' : 'Detect Discounts'}
                </Button>
              </div>
            </div>

            {detectedDiscounts.length > 0 && (
              <div className="space-y-3">
                <h4 className="font-semibold">Available Discounts:</h4>
                {detectedDiscounts.map((discount, idx) => (
                  <div key={idx} className="border rounded-lg p-3 bg-green-50">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-semibold text-green-800">{discount.cardType}</p>
                        <p className="text-sm text-green-700">{discount.discount}</p>
                      </div>
                      <Button size="sm">Request Match</Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Trust Score</h3>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl font-bold">{user?.trustScore}/100</span>
                <Badge variant={user && user.trustScore >= 70 ? 'default' : 'secondary'}>
                  {user && user.trustScore >= 70 ? 'Good' : 'Average'}
                </Badge>
              </div>
              <Progress value={user?.trustScore} className="h-2" />
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Completed Transactions</span>
                <span className="font-semibold">15</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Average Rating</span>
                <span className="font-semibold">4.6 ⭐</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">KYC Status</span>
                <Badge variant={user?.kycVerified ? 'default' : 'secondary'} className="text-xs">
                  {user?.kycVerified ? 'Verified' : 'Pending'}
                </Badge>
              </div>
            </div>
          </div>
        </Card>
      </div>

      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Recent Requests</h3>
        <div className="space-y-3">
          {recentRequests.map((request) => (
            <div key={request.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="font-semibold">{request.product}</h4>
                    <Badge variant={
                      request.status === 'completed' ? 'default' :
                      request.status === 'matched' ? 'secondary' : 'outline'
                    }>
                      {request.status}
                    </Badge>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
                    <div>
                      <span className="text-gray-600">Platform: </span>
                      <span className="font-medium">{request.platform}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Cardholder: </span>
                      <span className="font-medium">{request.cardholder}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Discount: </span>
                      <span className="font-medium text-green-600">{request.discount}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Savings: </span>
                      <span className="font-medium text-blue-600">{request.savings}</span>
                    </div>
                  </div>
                </div>
                {request.status === 'matched' && (
                  <Button size="sm" variant="outline">View Details</Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </DashboardLayout>
  );
};
