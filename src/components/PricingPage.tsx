import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Check, Star } from 'lucide-react';

interface PricingPageProps {
  onPageChange: (page: string) => void;
}

export function PricingPage({ onPageChange }: PricingPageProps) {
  const pricingTiers = [
    {
      name: 'Starter',
      price: 'R0',
      period: '/month',
      description: 'Perfect for exploring property investment opportunities',
      features: [
        'Browse all property opportunities',
        'Basic market insights',
        'Watchlist up to 5 properties',
        'Monthly newsletter',
        'Community access'
      ],
      cta: 'Get Started Free',
      popular: false,
      ctaVariant: 'outline' as const
    },
    {
      name: 'Growth',
      price: 'R99',
      period: '/month',
      description: 'For serious investors ready to build their portfolio',
      features: [
        'Everything in Starter',
        'Portfolio tracker & analytics',
        'Investment alerts & notifications',
        'Priority access to new opportunities',
        'Detailed property reports',
        'Investment calculator tools',
        'Email support'
      ],
      cta: 'Start Growing',
      popular: true,
      ctaVariant: 'default' as const
    },
    {
      name: 'Pro',
      price: 'R249',
      period: '/month',
      description: 'For professional investors and high-net-worth individuals',
      features: [
        'Everything in Growth',
        'Advanced analytics & reporting',
        'Data export capabilities',
        'Dedicated account manager',
        'Early access to exclusive deals',
        'Custom investment strategies',
        'Priority phone support',
        'Quarterly portfolio reviews'
      ],
      cta: 'Go Professional',
      popular: false,
      ctaVariant: 'outline' as const
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Choose Your Investment Plan
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Start free and scale as your portfolio grows. All plans include access to vetted 
            South African property opportunities with transparent fees.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricingTiers.map((tier, index) => (
              <Card 
                key={index} 
                className={`relative p-8 rounded-2xl ${
                  tier.popular 
                    ? 'border-2 border-primary shadow-xl scale-105' 
                    : 'border border-gray-200 shadow-lg'
                }`}
              >
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-primary text-white px-4 py-1 rounded-full">
                      <Star className="w-4 h-4 mr-1" />
                      Most Popular
                    </Badge>
                  </div>
                )}
                
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{tier.name}</h3>
                  <p className="text-gray-600 mb-4">{tier.description}</p>
                  <div className="flex items-baseline justify-center">
                    <span className="text-4xl font-bold text-gray-900">{tier.price}</span>
                    <span className="text-gray-600 ml-1">{tier.period}</span>
                  </div>
                </div>

                <ul className="space-y-3 mb-8">
                  {tier.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      <Check className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5 mr-3" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button 
                  className={`w-full ${
                    tier.popular 
                      ? 'bg-primary hover:bg-primary/90 text-white' 
                      : tier.ctaVariant === 'outline' 
                        ? 'border-primary text-primary hover:bg-primary hover:text-white'
                        : 'bg-primary hover:bg-primary/90 text-white'
                  }`}
                  variant={tier.ctaVariant}
                  onClick={() => onPageChange('opportunities')}
                >
                  {tier.cta}
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-white py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600">
              Everything you need to know about our pricing and plans
            </p>
          </div>

          <div className="grid gap-6">
            {[
              {
                question: "Can I change my plan anytime?",
                answer: "Yes, you can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle."
              },
              {
                question: "Are there any hidden fees?",
                answer: "No hidden fees. Our pricing is transparent. Investment fees are clearly disclosed for each property opportunity."
              },
              {
                question: "What payment methods do you accept?",
                answer: "We accept all major credit cards, EFT, and SnapScan. All payments are processed securely through our South African banking partners."
              },
              {
                question: "Is there a minimum investment amount?",
                answer: "Minimum investments start from R2,500 per property, regardless of your subscription plan."
              }
            ].map((faq, index) => (
              <Card key={index} className="p-6 rounded-xl">
                <h3 className="font-semibold text-lg mb-3">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary py-20 px-4">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Start Investing?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Join thousands of South Africans building wealth through property co-investment.
          </p>
          <Button 
            size="lg" 
            variant="secondary"
            onClick={() => onPageChange('opportunities')}
            className="bg-white text-primary hover:bg-gray-100 text-lg px-8 py-3"
          >
            Explore Opportunities
          </Button>
        </div>
      </section>
    </div>
  );
}