import { useState } from 'react';
import { DashboardLayout } from '../components/DashboardLayout';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { useAuth } from '../context/AuthContext';
import { Download, Search, Filter } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../components/ui/table';

interface Transaction {
  id: string;
  type: 'incoming' | 'outgoing';
  otherParty: string;
  product: string;
  amount: string;
  commission: string;
  status: 'completed' | 'pending' | 'escrow' | 'failed';
  date: string;
  platform: string;
}

export const Transactions = () => {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const transactions: Transaction[] = [
    {
      id: 'TXN2026042201',
      type: user?.role === 'cardholder' ? 'incoming' : 'outgoing',
      otherParty: user?.role === 'cardholder' ? 'Neha S.' : 'Raj M.',
      product: 'iPhone 15 Pro',
      amount: '₹14,900',
      commission: '₹450',
      status: 'completed',
      date: '2026-04-22 10:30 AM',
      platform: 'Amazon',
    },
    {
      id: 'TXN2026042102',
      type: user?.role === 'cardholder' ? 'incoming' : 'outgoing',
      otherParty: user?.role === 'cardholder' ? 'Karan D.' : 'Priya T.',
      product: 'MacBook Air M2',
      amount: '₹8,450',
      commission: '₹320',
      status: 'escrow',
      date: '2026-04-21 03:15 PM',
      platform: 'Flipkart',
    },
    {
      id: 'TXN2026042003',
      type: user?.role === 'cardholder' ? 'incoming' : 'outgoing',
      otherParty: user?.role === 'cardholder' ? 'Simran K.' : 'Amit K.',
      product: 'Sony WH-1000XM5',
      amount: '₹22,100',
      commission: '₹850',
      status: 'completed',
      date: '2026-04-20 11:45 AM',
      platform: 'Croma',
    },
    {
      id: 'TXN2026041904',
      type: user?.role === 'cardholder' ? 'incoming' : 'outgoing',
      otherParty: user?.role === 'cardholder' ? 'Rahul P.' : 'Deepa S.',
      product: 'Samsung Galaxy S24',
      amount: '₹5,200',
      commission: '₹185',
      status: 'pending',
      date: '2026-04-19 09:20 AM',
      platform: 'Amazon',
    },
  ];

  const filteredTransactions = transactions.filter(txn => {
    const matchesSearch = txn.product.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         txn.otherParty.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         txn.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterStatus === 'all' || txn.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  return (
    <DashboardLayout title="Transactions">
      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <Card className="p-6">
          <p className="text-sm text-gray-600 mb-1">Total Transactions</p>
          <p className="text-3xl font-bold">{transactions.length}</p>
        </Card>
        <Card className="p-6">
          <p className="text-sm text-gray-600 mb-1">
            {user?.role === 'cardholder' ? 'Total Earned' : 'Total Spent'}
          </p>
          <p className="text-3xl font-bold text-green-600">₹1,805</p>
        </Card>
        <Card className="p-6">
          <p className="text-sm text-gray-600 mb-1">In Escrow</p>
          <p className="text-3xl font-bold text-orange-600">₹320</p>
        </Card>
      </div>

      <Card className="p-6">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search transactions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-full md:w-48">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="escrow">In Escrow</SelectItem>
              <SelectItem value="failed">Failed</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" className="gap-2">
            <Download className="h-4 w-4" />
            Export
          </Button>
        </div>

        <Tabs defaultValue="all" className="mb-4">
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="completed">Completed</TabsTrigger>
            <TabsTrigger value="pending">Pending</TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Transaction ID</TableHead>
                <TableHead>{user?.role === 'cardholder' ? 'Requester' : 'Cardholder'}</TableHead>
                <TableHead>Product</TableHead>
                <TableHead>Platform</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Commission</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTransactions.map((txn) => (
                <TableRow key={txn.id}>
                  <TableCell className="font-medium">{txn.id}</TableCell>
                  <TableCell>{txn.otherParty}</TableCell>
                  <TableCell>{txn.product}</TableCell>
                  <TableCell>{txn.platform}</TableCell>
                  <TableCell className={txn.type === 'incoming' ? 'text-green-600' : 'text-red-600'}>
                    {txn.type === 'incoming' ? '+' : '-'}{txn.amount}
                  </TableCell>
                  <TableCell className="text-green-600">+{txn.commission}</TableCell>
                  <TableCell>
                    <Badge variant={
                      txn.status === 'completed' ? 'default' :
                      txn.status === 'pending' ? 'secondary' :
                      txn.status === 'escrow' ? 'outline' : 'destructive'
                    }>
                      {txn.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-gray-600">{txn.date}</TableCell>
                  <TableCell>
                    <Button size="sm" variant="ghost">View Details</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {filteredTransactions.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            No transactions found matching your criteria.
          </div>
        )}
      </Card>
    </DashboardLayout>
  );
};
