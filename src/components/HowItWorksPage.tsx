import React from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { UserPlus, Search, Users, TrendingUp, Shield, CheckCircle } from 'lucide-react';

interface HowItWorksPageProps {
  onPageChange: (page: string) => void;
}

export function HowItWorksPage({ onPageChange }: HowItWorksPageProps) {
  const steps = [
    {
      number: "01",
      icon: <UserPlus className="w-12 h-12 text-primary" />,
      title: "Sign Up",
      description: "Create your free PropStock account in under 2 minutes. Complete our simple verification process to ensure security and compliance.",
      details: ["Quick online registration", "Identity verification", "Bank account linking", "Risk assessment profile"]
    },
    {
      number: "02",
      icon: <Search className="w-12 h-12 text-secondary" />,
      title: "Choose Property",
      description: "Browse our curated selection of high-potential properties. Each investment is thoroughly vetted by our expert team.",
      details: ["Detailed property analysis", "Location insights", "ROI projections", "Market research reports"]
    },
    {
      number: "03",
      icon: <Users className="w-12 h-12 text-primary" />,
      title: "Co-Invest",
      description: "Pool your resources with other investors to access premium properties. Invest as little as R10,000 to get started.",
      details: ["Flexible investment amounts", "Transparent fee structure", "Legal documentation", "Automated investment process"]
    },
    {
      number: "04",
      icon: <TrendingUp className="w-12 h-12 text-secondary" />,
      title: "Track Returns",
      description: "Monitor your investments through our intuitive dashboard. Receive regular dividends and track your portfolio growth.",
      details: ["Real-time performance tracking", "Quarterly dividend payments", "Detailed financial reports", "Portfolio diversification tools"]
    }
  ];

  const benefits = [
    {
      icon: <Shield className="w-8 h-8 text-primary" />,
      title: "Regulated & Secure",
      description: "Licensed by the Financial Sector Conduct Authority (FSCA) and fully compliant with South African regulations."
    },
    {
      icon: <CheckCircle className="w-8 h-8 text-secondary" />,
      title: "Low Minimum Investment",
      description: "Start building your property portfolio with as little as R10,000 - making real estate accessible to everyone."
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-primary" />,
      title: "High Returns",
      description: "Historical average returns of 12-18% annually, significantly outperforming traditional savings accounts."
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-br from-blue-50 to-green-50 py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            How PropStock Works
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We've simplified property investment into four easy steps. 
            Join thousands of South Africans who are building wealth through smart property co-investments.
          </p>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="space-y-16">
            {steps.map((step, index) => (
              <div key={index} className={`flex flex-col lg:flex-row items-center gap-12 ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                {/* Step Content */}
                <div className="flex-1 text-center lg:text-left">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-6">
                    {step.icon}
                  </div>
                  <div className="text-6xl font-bold text-gray-200 mb-2">{step.number}</div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">{step.title}</h2>
                  <p className="text-lg text-gray-600 mb-6">{step.description}</p>
                  <ul className="text-left space-y-2">
                    {step.details.map((detail, detailIndex) => (
                      <li key={detailIndex} className="flex items-center">
                        <CheckCircle className="w-5 h-5 text-secondary mr-3 flex-shrink-0" />
                        <span className="text-gray-600">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Step Visual */}
                <div className="flex-1">
                  <Card className="p-8 bg-gradient-to-br from-blue-50 to-green-50 border-none rounded-2xl">
                    <div className="flex justify-center">
                      <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center shadow-lg">
                        {React.cloneElement(step.icon, { className: "w-16 h-16 text-primary" })}
                      </div>
                    </div>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Flow Visualization */}
      <section className="bg-gray-50 py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Your Investment Journey
            </h2>
            <p className="text-xl text-gray-600">
              From sign-up to returns, here's how your money works for you
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="text-center relative">
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-primary to-secondary transform translate-x-4"></div>
                )}
                <div className="bg-white rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center shadow-lg">
                  {React.cloneElement(step.icon, { className: "w-8 h-8" })}
                </div>
                <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
                <p className="text-sm text-gray-600">{step.description.split('.')[0]}.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Why Choose PropStock?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We're committed to making property investment accessible, transparent, and profitable for all South Africans.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="p-8 text-center hover:shadow-lg transition-shadow rounded-xl">
                <div className="flex justify-center mb-4">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-gray-50 py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-6">
            {[
              {
                question: "What is the minimum investment amount?",
                answer: "You can start investing with as little as R10,000, making property investment accessible to everyone."
              },
              {
                question: "How are returns distributed?",
                answer: "Dividends are distributed quarterly directly to your bank account. You can also choose to reinvest automatically."
              },
              {
                question: "Is PropStock regulated?",
                answer: "Yes, we are fully licensed by the Financial Sector Conduct Authority (FSCA) and comply with all South African regulations."
              },
              {
                question: "Can I sell my investment before the property is sold?",
                answer: "Yes, we offer a secondary market where you can sell your shares to other investors, providing liquidity when needed."
              }
            ].map((faq, index) => (
              <Card key={index} className="p-6 rounded-xl">
                <h3 className="font-semibold text-lg mb-2">{faq.question}</h3>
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
            Ready to Start Your Investment Journey?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Join thousands of investors who are building wealth through PropStock. 
            Get started today with your first property investment.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              variant="secondary"
              onClick={() => onPageChange('opportunities')}
              className="bg-white text-primary hover:bg-gray-100 text-lg px-8 py-3"
            >
              View Opportunities
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => onPageChange('contact')}
              className="border-white text-white hover:bg-white hover:text-primary text-lg px-8 py-3"
            >
              Contact Us
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}