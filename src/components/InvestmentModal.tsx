import { useState } from 'react';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Checkbox } from './ui/checkbox';
import { Card } from './ui/card';
import { Separator } from './ui/separator';
import { DollarSign, Shield, CheckCircle } from 'lucide-react';

interface InvestmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  property: {
    title: string;
    minInvestment: string;
    roi: number | string;
  };
}

export function InvestmentModal({ isOpen, onClose, onConfirm, property }: InvestmentModalProps) {
  const [amount, setAmount] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [step, setStep] = useState<'invest' | 'confirm' | 'success'>('invest');

  const minAmount = parseInt(property.minInvestment.replace(/[^\d]/g, ''));
  const investmentAmount = parseInt(amount.replace(/[^\d]/g, '')) || 0;
  const platformFee = Math.round(investmentAmount * 0.025); // 2.5% platform fee
  const totalAmount = investmentAmount + platformFee;

  const handleInvest = () => {
    if (investmentAmount >= minAmount && acceptedTerms) {
      setStep('confirm');
    }
  };

  const handleConfirm = () => {
    setStep('success');
    setTimeout(() => {
      onConfirm();
      onClose();
      setStep('invest');
      setAmount('');
      setAcceptedTerms(false);
    }, 2000);
  };

  const resetModal = () => {
    setStep('invest');
    setAmount('');
    setAcceptedTerms(false);
    onClose();
  };

  const renderInvestStep = () => (
    <>
      <DialogHeader>
        <DialogTitle className="flex items-center gap-2">
          <DollarSign className="w-5 h-5 text-primary" />
          Invest in {property.title}
        </DialogTitle>
      </DialogHeader>
      
      <div className="space-y-6">
        <Card className="p-4 bg-blue-50 border-primary/20">
          <div className="text-sm text-primary font-medium mb-2">Investment Details</div>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-gray-600">Expected ROI:</span>
              <div className="font-semibold">{property.roi}% p.a.</div>
            </div>
            <div>
              <span className="text-gray-600">Minimum Investment:</span>
              <div className="font-semibold">{property.minInvestment}</div>
            </div>
          </div>
        </Card>

        <div className="space-y-4">
          <div>
            <Label htmlFor="amount">Investment Amount (ZAR)</Label>
            <Input
              id="amount"
              type="text"
              placeholder="Enter amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value.replace(/[^\d]/g, ''))}
              className="text-lg"
            />
            {amount && investmentAmount < minAmount && (
              <p className="text-sm text-destructive mt-1">
                Minimum investment is {property.minInvestment}
              </p>
            )}
          </div>

          {investmentAmount > 0 && (
            <Card className="p-4">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Investment Amount:</span>
                  <span>R{investmentAmount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Platform Fee (2.5%):</span>
                  <span>R{platformFee.toLocaleString()}</span>
                </div>
                <Separator />
                <div className="flex justify-between font-semibold">
                  <span>Total Amount:</span>
                  <span>R{totalAmount.toLocaleString()}</span>
                </div>
              </div>
            </Card>
          )}

          <div className="flex items-start space-x-2">
            <Checkbox 
              id="terms" 
              checked={acceptedTerms}
              onCheckedChange={(checked) => setAcceptedTerms(checked as boolean)}
            />
            <Label htmlFor="terms" className="text-sm leading-5">
              I agree to the Terms of Service and understand that property investments 
              carry risk. I confirm that I have read the property documentation.
            </Label>
          </div>
        </div>

        <div className="flex gap-3">
          <Button variant="outline" onClick={resetModal} className="flex-1">
            Cancel
          </Button>
          <Button 
            onClick={handleInvest}
            disabled={investmentAmount < minAmount || !acceptedTerms}
            className="flex-1 bg-primary hover:bg-primary/90"
          >
            Review Investment
          </Button>
        </div>
      </div>
    </>
  );

  const renderConfirmStep = () => (
    <>
      <DialogHeader>
        <DialogTitle className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-primary" />
          Confirm Investment
        </DialogTitle>
      </DialogHeader>
      
      <div className="space-y-6">
        <div className="text-center p-6 bg-gray-50 rounded-lg">
          <div className="text-2xl font-bold text-primary mb-2">
            R{totalAmount.toLocaleString()}
          </div>
          <div className="text-gray-600">Total Investment</div>
        </div>

        <Card className="p-4">
          <h4 className="font-semibold mb-3">Investment Summary</h4>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Property:</span>
              <span className="font-medium">{property.title}</span>
            </div>
            <div className="flex justify-between">
              <span>Investment Amount:</span>
              <span>R{investmentAmount.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span>Platform Fee:</span>
              <span>R{platformFee.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span>Expected ROI:</span>
              <span>{property.roi}% p.a.</span>
            </div>
          </div>
        </Card>

        <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
          <div className="text-sm text-blue-800">
            <strong>Next Steps:</strong> Your investment will be processed within 1-2 business days. 
            You'll receive confirmation and access to your investment dashboard.
          </div>
        </div>

        <div className="flex gap-3">
          <Button variant="outline" onClick={() => setStep('invest')} className="flex-1">
            Back
          </Button>
          <Button onClick={handleConfirm} className="flex-1 bg-primary hover:bg-primary/90">
            Confirm Investment
          </Button>
        </div>
      </div>
    </>
  );

  const renderSuccessStep = () => (
    <div className="text-center py-8">
      <CheckCircle className="w-16 h-16 text-secondary mx-auto mb-4" />
      <h3 className="text-2xl font-bold text-gray-900 mb-2">Investment Confirmed!</h3>
      <p className="text-gray-600 mb-6">
        Your investment of R{totalAmount.toLocaleString()} has been successfully submitted.
      </p>
      <div className="text-sm text-gray-500">
        Redirecting to your dashboard...
      </div>
    </div>
  );

  return (
    <Dialog open={isOpen} onOpenChange={resetModal}>
      <DialogContent className="max-w-md">
        {step === 'invest' && renderInvestStep()}
        {step === 'confirm' && renderConfirmStep()}
        {step === 'success' && renderSuccessStep()}
      </DialogContent>
    </Dialog>
  );
}