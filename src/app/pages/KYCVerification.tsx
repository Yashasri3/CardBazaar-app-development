import { useState } from 'react';
import { DashboardLayout } from '../components/DashboardLayout';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Badge } from '../components/ui/badge';
import { useAuth } from '../context/AuthContext';
import { Shield, Upload, CheckCircle, AlertCircle, FileText } from 'lucide-react';
import { Progress } from '../components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { toast } from 'sonner';

export const KYCVerification = () => {
  const { user, updateUser } = useAuth();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    idType: '',
    idNumber: '',
    fullName: '',
    dob: '',
    address: '',
    otp: '',
  });
  const [uploading, setUploading] = useState(false);

  const handleFileUpload = (type: string) => {
    setUploading(true);
    setTimeout(() => {
      setUploading(false);
      toast.success(`${type} uploaded successfully!`);
    }, 1500);
  };

  const handleSendOTP = () => {
    toast.success('OTP sent to your registered mobile number!');
  };

  const handleSubmit = () => {
    if (step < 3) {
      setStep(step + 1);
      toast.success('Step completed!');
    } else {
      updateUser({ kycVerified: true, trustScore: (user?.trustScore || 0) + 20 });
      toast.success('KYC verification submitted! You will be notified once verified.');
    }
  };

  if (user?.kycVerified) {
    return (
      <DashboardLayout title="KYC Verification">
        <Card className="p-8 max-w-2xl mx-auto text-center">
          <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="h-10 w-10 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold mb-2">KYC Verified</h2>
          <p className="text-gray-600 mb-6">
            Your account has been successfully verified. You can now access all features.
          </p>
          <Badge className="text-lg px-4 py-2">
            <Shield className="h-5 w-5 mr-2" />
            Verified User
          </Badge>
        </Card>
      </DashboardLayout>
    );
  }

  const progress = (step / 3) * 100;

  return (
    <DashboardLayout title="KYC Verification">
      <div className="max-w-3xl mx-auto">
        <Card className="p-6 mb-6 bg-blue-50 border-blue-200">
          <div className="flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5" />
            <div>
              <p className="font-semibold text-blue-900">Why KYC Verification?</p>
              <p className="text-sm text-blue-700">
                KYC verification helps build trust in the CardBazaar community and ensures secure transactions.
                It also increases your trust score by 20 points.
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-8">
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Step {step} of 3</span>
              <span className="text-sm text-gray-600">{Math.round(progress)}% Complete</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-4">Personal Details</h3>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="idType">ID Type</Label>
                    <Select value={formData.idType} onValueChange={(v) => setFormData({ ...formData, idType: v })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select ID type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="aadhaar">Aadhaar Card</SelectItem>
                        <SelectItem value="pan">PAN Card</SelectItem>
                        <SelectItem value="passport">Passport</SelectItem>
                        <SelectItem value="driving">Driving License</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="idNumber">ID Number</Label>
                    <Input
                      id="idNumber"
                      placeholder="Enter ID number"
                      value={formData.idNumber}
                      onChange={(e) => setFormData({ ...formData, idNumber: e.target.value })}
                    />
                  </div>

                  <div>
                    <Label htmlFor="fullName">Full Name (as per ID)</Label>
                    <Input
                      id="fullName"
                      placeholder="Enter full name"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    />
                  </div>

                  <div>
                    <Label htmlFor="dob">Date of Birth</Label>
                    <Input
                      id="dob"
                      type="date"
                      value={formData.dob}
                      onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                    />
                  </div>

                  <div>
                    <Label htmlFor="address">Address</Label>
                    <Input
                      id="address"
                      placeholder="Enter complete address"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <h3 className="text-xl font-semibold mb-4">Document Upload</h3>
              <div className="space-y-4">
                <div className="border-2 border-dashed rounded-lg p-6 text-center">
                  <Upload className="h-10 w-10 mx-auto mb-3 text-gray-400" />
                  <p className="font-medium mb-2">Upload ID Proof (Front)</p>
                  <p className="text-sm text-gray-600 mb-4">PNG, JPG or PDF (max 5MB)</p>
                  <Button
                    variant="outline"
                    onClick={() => handleFileUpload('ID Front')}
                    disabled={uploading}
                  >
                    {uploading ? 'Uploading...' : 'Choose File'}
                  </Button>
                </div>

                <div className="border-2 border-dashed rounded-lg p-6 text-center">
                  <Upload className="h-10 w-10 mx-auto mb-3 text-gray-400" />
                  <p className="font-medium mb-2">Upload ID Proof (Back)</p>
                  <p className="text-sm text-gray-600 mb-4">PNG, JPG or PDF (max 5MB)</p>
                  <Button
                    variant="outline"
                    onClick={() => handleFileUpload('ID Back')}
                    disabled={uploading}
                  >
                    {uploading ? 'Uploading...' : 'Choose File'}
                  </Button>
                </div>

                <div className="border-2 border-dashed rounded-lg p-6 text-center">
                  <FileText className="h-10 w-10 mx-auto mb-3 text-gray-400" />
                  <p className="font-medium mb-2">Upload Address Proof</p>
                  <p className="text-sm text-gray-600 mb-4">Utility bill, bank statement, etc.</p>
                  <Button
                    variant="outline"
                    onClick={() => handleFileUpload('Address Proof')}
                    disabled={uploading}
                  >
                    {uploading ? 'Uploading...' : 'Choose File'}
                  </Button>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <h3 className="text-xl font-semibold mb-4">Verify Mobile Number</h3>
              <div className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 mb-2">Registered Mobile Number</p>
                  <p className="text-lg font-semibold">{user?.phone}</p>
                </div>

                <div>
                  <Label htmlFor="otp">Enter OTP</Label>
                  <div className="flex gap-2">
                    <Input
                      id="otp"
                      placeholder="Enter 6-digit OTP"
                      maxLength={6}
                      value={formData.otp}
                      onChange={(e) => setFormData({ ...formData, otp: e.target.value })}
                    />
                    <Button variant="outline" onClick={handleSendOTP}>
                      Send OTP
                    </Button>
                  </div>
                </div>

                <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <p className="text-sm text-yellow-800">
                    <strong>Note:</strong> Make sure all information provided is accurate.
                    KYC verification typically takes 24-48 hours to process.
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="flex justify-between mt-8">
            <Button
              variant="outline"
              onClick={() => setStep(Math.max(1, step - 1))}
              disabled={step === 1}
            >
              Previous
            </Button>
            <Button onClick={handleSubmit}>
              {step === 3 ? 'Submit for Verification' : 'Next'}
            </Button>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
};
