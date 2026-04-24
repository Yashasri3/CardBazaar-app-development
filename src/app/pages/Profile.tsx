import { useState } from 'react';
import { DashboardLayout } from '../components/DashboardLayout';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Badge } from '../components/ui/badge';
import { Textarea } from '../components/ui/textarea';
import { Checkbox } from '../components/ui/checkbox';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Phone, Shield, Star, CreditCard } from 'lucide-react';
import { Avatar, AvatarFallback } from '../components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { toast } from 'sonner';

const CARD_OPTIONS = [
  'HDFC Millennia',
  'HDFC Regalia',
  'SBI Cashback',
  'ICICI Amazon Pay',
  'Axis Flipkart',
  'AMEX Platinum',
  'Kotak 811',
  'IndusInd Pinnacle',
];

export const Profile = () => {
  const { user, updateUser } = useAuth();
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    bio: 'Trusted user with excellent transaction history.',
  });
  const [selectedCards, setSelectedCards] = useState<string[]>(user?.cardTypes || []);

  const reviews = [
    { id: '1', reviewer: 'Neha S.', rating: 5, comment: 'Very quick response and smooth transaction!', date: '2026-04-20' },
    { id: '2', reviewer: 'Karan D.', rating: 5, comment: 'Highly reliable and trustworthy.', date: '2026-04-18' },
    { id: '3', reviewer: 'Simran K.', rating: 4, comment: 'Good experience overall.', date: '2026-04-15' },
  ];

  const handleSave = () => {
    updateUser({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      cardTypes: user?.role === 'cardholder' ? selectedCards : undefined,
    });
    setEditMode(false);
    toast.success('Profile updated successfully!');
  };

  const toggleCard = (card: string) => {
    setSelectedCards(prev =>
      prev.includes(card) ? prev.filter(c => c !== card) : [...prev, card]
    );
  };

  return (
    <DashboardLayout title="Profile">
      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="p-6 lg:col-span-1">
          <div className="text-center mb-6">
            <Avatar className="h-24 w-24 mx-auto mb-4">
              <AvatarFallback className="text-3xl bg-blue-100 text-blue-600">
                {user?.name.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <h3 className="text-xl font-semibold">{user?.name}</h3>
            <p className="text-sm text-gray-600">{user?.email}</p>
            <Badge className="mt-2" variant={user?.kycVerified ? 'default' : 'secondary'}>
              {user?.role}
            </Badge>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-blue-600" />
                <span className="text-sm font-medium">Trust Score</span>
              </div>
              <span className="font-semibold">{user?.trustScore}/100</span>
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 text-yellow-500" />
                <span className="text-sm font-medium">Rating</span>
              </div>
              <span className="font-semibold">4.6 ⭐</span>
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-2">
                <User className="h-5 w-5 text-green-600" />
                <span className="text-sm font-medium">Member Since</span>
              </div>
              <span className="font-semibold text-sm">
                {new Date(user?.createdAt || '').toLocaleDateString()}
              </span>
            </div>

            {!user?.kycVerified && (
              <Button variant="outline" className="w-full gap-2">
                <Shield className="h-4 w-4" />
                Complete KYC
              </Button>
            )}
          </div>
        </Card>

        <Card className="p-6 lg:col-span-2">
          <Tabs defaultValue="details">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="details">Details</TabsTrigger>
              <TabsTrigger value="reviews">Reviews</TabsTrigger>
              {user?.role === 'cardholder' && <TabsTrigger value="cards">Cards</TabsTrigger>}
            </TabsList>

            <TabsContent value="details" className="space-y-4 mt-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Personal Information</h3>
                {!editMode ? (
                  <Button size="sm" onClick={() => setEditMode(true)}>Edit Profile</Button>
                ) : (
                  <div className="flex gap-2">
                    <Button size="sm" onClick={handleSave}>Save</Button>
                    <Button size="sm" variant="outline" onClick={() => setEditMode(false)}>Cancel</Button>
                  </div>
                )}
              </div>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="name">Full Name</Label>
                  {editMode ? (
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  ) : (
                    <div className="flex items-center gap-2 mt-2">
                      <User className="h-4 w-4 text-gray-500" />
                      <span>{user?.name}</span>
                    </div>
                  )}
                </div>

                <div>
                  <Label htmlFor="email">Email</Label>
                  {editMode ? (
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  ) : (
                    <div className="flex items-center gap-2 mt-2">
                      <Mail className="h-4 w-4 text-gray-500" />
                      <span>{user?.email}</span>
                    </div>
                  )}
                </div>

                <div>
                  <Label htmlFor="phone">Phone Number</Label>
                  {editMode ? (
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  ) : (
                    <div className="flex items-center gap-2 mt-2">
                      <Phone className="h-4 w-4 text-gray-500" />
                      <span>{user?.phone}</span>
                    </div>
                  )}
                </div>

                {editMode && (
                  <div>
                    <Label htmlFor="bio">Bio</Label>
                    <Textarea
                      id="bio"
                      value={formData.bio}
                      onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                      rows={3}
                    />
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="reviews" className="space-y-4 mt-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">User Reviews ({reviews.length})</h3>
                <div className="flex items-center gap-2">
                  <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold">4.6</span>
                  <span className="text-sm text-gray-600">/ 5.0</span>
                </div>
              </div>

              <div className="space-y-3">
                {reviews.map((review) => (
                  <div key={review.id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="text-sm">
                            {review.reviewer.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <span className="font-semibold">{review.reviewer}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-gray-700">{review.comment}</p>
                    <p className="text-xs text-gray-500 mt-2">{review.date}</p>
                  </div>
                ))}
              </div>
            </TabsContent>

            {user?.role === 'cardholder' && (
              <TabsContent value="cards" className="space-y-4 mt-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold">My Credit/Debit Cards</h3>
                  {editMode && (
                    <Badge variant="outline">Select cards you own</Badge>
                  )}
                </div>

                {editMode ? (
                  <div className="grid md:grid-cols-2 gap-3">
                    {CARD_OPTIONS.map((card) => (
                      <div key={card} className="flex items-center space-x-2 p-2 border rounded-lg">
                        <Checkbox
                          id={card}
                          checked={selectedCards.includes(card)}
                          onCheckedChange={() => toggleCard(card)}
                        />
                        <label htmlFor={card} className="text-sm cursor-pointer flex-1">
                          {card}
                        </label>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-2">
                    {user?.cardTypes?.map((card, idx) => (
                      <div key={idx} className="flex items-center gap-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                        <CreditCard className="h-5 w-5 text-blue-600" />
                        <span className="font-medium">{card}</span>
                        <Badge variant="secondary" className="ml-auto text-xs">Active</Badge>
                      </div>
                    ))}
                  </div>
                )}
              </TabsContent>
            )}
          </Tabs>
        </Card>
      </div>
    </DashboardLayout>
  );
};
