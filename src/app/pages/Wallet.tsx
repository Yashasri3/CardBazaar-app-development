import { useState } from 'react';
import { DashboardLayout } from '../components/DashboardLayout';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Badge } from '../components/ui/badge';
import { useAuth } from '../context/AuthContext';
import { Wallet as WalletIcon, ArrowUpRight, ArrowDownLeft, CreditCard, Building } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { toast } from 'sonner';

interface WalletTransaction {
  id: string;
  type: 'credit' | 'debit';
  description: string;
  amount: string;
  date: string;
  status: 'completed' | 'pending';
}

export const Wallet = () => {
  const { user, updateUser } = useAuth();
  const [addMoneyAmount, setAddMoneyAmount] = useState('');
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [upiId, setUpiId] = useState('');
  const [bankAccount, setBankAccount] = useState('');

  const walletTransactions: WalletTransaction[] = [
    { id: '1', type: 'credit', description: 'Earnings from transaction TXN2026042201', amount: '₹450', date: '2026-04-22 10:30 AM', status: 'completed' },
    { id: '2', type: 'debit', description: 'Payment for iPhone 15 Pro', amount: '₹14,900', date: '2026-04-22 10:30 AM', status: 'completed' },
    { id: '3', type: 'credit', description: 'Earnings from transaction TXN2026042003', amount: '₹850', date: '2026-04-20 11:45 AM', status: 'completed' },
    { id: '4', type: 'credit', description: 'Wallet recharge', amount: '₹5,000', date: '2026-04-19 02:15 PM', status: 'completed' },
    { id: '5', type: 'credit', description: 'Earnings from transaction TXN2026041804', amount: '₹320', date: '2026-04-18 09:20 AM', status: 'pending' },
  ];

  const handleAddMoney = () => {
    const amount = parseFloat(addMoneyAmount);
    if (!amount || amount <= 0) {
      toast.error('Please enter a valid amount');
      return;
    }
    if (!upiId) {
      toast.error('Please enter UPI ID');
      return;
    }

    updateUser({ walletBalance: (user?.walletBalance || 0) + amount });
    toast.success(`₹${amount} added to wallet successfully!`);
    setAddMoneyAmount('');
    setUpiId('');
  };

  const handleWithdraw = () => {
    const amount = parseFloat(withdrawAmount);
    if (!amount || amount <= 0) {
      toast.error('Please enter a valid amount');
      return;
    }
    if (amount > (user?.walletBalance || 0)) {
      toast.error('Insufficient balance');
      return;
    }
    if (!bankAccount) {
      toast.error('Please enter bank account details');
      return;
    }

    updateUser({ walletBalance: (user?.walletBalance || 0) - amount });
    toast.success(`₹${amount} withdrawal initiated! Will be credited in 1-2 business days.`);
    setWithdrawAmount('');
    setBankAccount('');
  };

  return (
    <DashboardLayout title="Wallet">
      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        <Card className="p-6 lg:col-span-1">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-blue-100 p-3 rounded-full">
              <WalletIcon className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Wallet Balance</p>
              <p className="text-3xl font-bold">₹{user?.walletBalance.toLocaleString()}</p>
            </div>
          </div>

          <div className="space-y-3 mt-6">
            <Dialog>
              <DialogTrigger asChild>
                <Button className="w-full gap-2">
                  <ArrowDownLeft className="h-4 w-4" />
                  Add Money
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add Money to Wallet</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div>
                    <Label htmlFor="addAmount">Amount</Label>
                    <Input
                      id="addAmount"
                      type="number"
                      placeholder="Enter amount"
                      value={addMoneyAmount}
                      onChange={(e) => setAddMoneyAmount(e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="upiId">UPI ID</Label>
                    <Input
                      id="upiId"
                      placeholder="example@upi"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                    />
                  </div>
                  <Button onClick={handleAddMoney} className="w-full">
                    Add Money
                  </Button>
                </div>
              </DialogContent>
            </Dialog>

            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline" className="w-full gap-2">
                  <ArrowUpRight className="h-4 w-4" />
                  Withdraw
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Withdraw Money</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div>
                    <Label htmlFor="withdrawAmount">Amount</Label>
                    <Input
                      id="withdrawAmount"
                      type="number"
                      placeholder="Enter amount"
                      value={withdrawAmount}
                      onChange={(e) => setWithdrawAmount(e.target.value)}
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Available: ₹{user?.walletBalance.toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <Label htmlFor="bankAccount">Bank Account Number</Label>
                    <Input
                      id="bankAccount"
                      placeholder="Enter account number"
                      value={bankAccount}
                      onChange={(e) => setBankAccount(e.target.value)}
                    />
                  </div>
                  <Button onClick={handleWithdraw} className="w-full">
                    Withdraw Money
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </Card>

        <Card className="p-6 lg:col-span-2">
          <h3 className="text-lg font-semibold mb-4">Quick Stats</h3>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="border rounded-lg p-4">
              <p className="text-sm text-gray-600 mb-1">Total Earned</p>
              <p className="text-2xl font-bold text-green-600">₹8,320</p>
            </div>
            <div className="border rounded-lg p-4">
              <p className="text-sm text-gray-600 mb-1">Total Spent</p>
              <p className="text-2xl font-bold text-red-600">₹22,100</p>
            </div>
            <div className="border rounded-lg p-4">
              <p className="text-sm text-gray-600 mb-1">In Escrow</p>
              <p className="text-2xl font-bold text-orange-600">₹320</p>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            <h4 className="font-semibold">Payment Methods</h4>
            <div className="flex items-center gap-3 p-3 border rounded-lg">
              <CreditCard className="h-5 w-5 text-blue-600" />
              <div className="flex-1">
                <p className="font-medium">UPI</p>
                <p className="text-sm text-gray-600">Fast & Secure</p>
              </div>
              <Badge variant="secondary">Active</Badge>
            </div>
            <div className="flex items-center gap-3 p-3 border rounded-lg">
              <Building className="h-5 w-5 text-green-600" />
              <div className="flex-1">
                <p className="font-medium">Bank Transfer</p>
                <p className="text-sm text-gray-600">1-2 business days</p>
              </div>
              <Badge variant="secondary">Active</Badge>
            </div>
          </div>
        </Card>
      </div>

      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Recent Transactions</h3>
        <div className="space-y-3">
          {walletTransactions.map((txn) => (
            <div key={txn.id} className="border rounded-lg p-4 flex items-center justify-between hover:shadow-md transition-shadow">
              <div className="flex items-center gap-4">
                <div className={`p-2 rounded-full ${txn.type === 'credit' ? 'bg-green-100' : 'bg-red-100'}`}>
                  {txn.type === 'credit' ? (
                    <ArrowDownLeft className={`h-5 w-5 ${txn.type === 'credit' ? 'text-green-600' : 'text-red-600'}`} />
                  ) : (
                    <ArrowUpRight className={`h-5 w-5 ${txn.type === 'credit' ? 'text-green-600' : 'text-red-600'}`} />
                  )}
                </div>
                <div>
                  <p className="font-medium">{txn.description}</p>
                  <p className="text-sm text-gray-600">{txn.date}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`text-lg font-semibold ${txn.type === 'credit' ? 'text-green-600' : 'text-red-600'}`}>
                  {txn.type === 'credit' ? '+' : '-'}{txn.amount}
                </p>
                <Badge variant={txn.status === 'completed' ? 'default' : 'secondary'} className="text-xs">
                  {txn.status}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </DashboardLayout>
  );
};
