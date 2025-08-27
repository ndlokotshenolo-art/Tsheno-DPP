import { Button } from './ui/button';
import { Card } from './ui/card';
import { PropertyCard } from './PropertyCard';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Shield, TrendingUp, Users, Star, MapPin, Calendar } from 'lucide-react';

interface HomepageProps {
  onPageChange: (page: string) => void;
}

export function Homepage({ onPageChange }: HomepageProps) {
  const features = [
    {
      icon: <Shield className="w-8 h-8 text-primary" />,
      title: "Secure Investment",
      description: "All properties are thoroughly vetted and legally compliant with South African property investment regulations."
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-secondary" />,
      title: "High Returns",
      description: "Average ROI of 12-18% annually with transparent reporting and quarterly dividend distributions."
    },
    {
      icon: <Users className="w-8 h-8 text-primary" />,
      title: "Co-Investment Model",
      description: "Pool resources with other investors to access premium properties previously out of individual reach."
    }
  ];

  const opportunities = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1515263487990-61b07816b324?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcGFydG1lbnQlMjBidWlsZGluZ3xlbnwxfHx8fDE3NTYxNjUzMzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      title: "Braamfontein Student Lofts",
      location: "Johannesburg CBD",
      roi: "12%",
      minInvestment: "R2,500",
      funded: 78
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1629818571588-65407f9dd1a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tZXJjaWFsJTIwb2ZmaWNlJTIwYnVpbGRpbmd8ZW58MXx8fHwxNzU2MjA0Mzc0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      title: "Rosebank Mixed-Use Tower",
      location: "Rosebank, Johannesburg",
      roi: "14%",
      minInvestment: "R5,000",
      funded: 92
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjByZXNpZGVudGlhbCUyMHByb3BlcnR5fGVufDF8fHx8MTc1NjIzNTAxMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      title: "Cape Waterfront Suites",
      location: "V&A Waterfront, Cape Town",
      roi: "11%",
      minInvestment: "R3,500",
      funded: 45
    }
  ];

  const testimonials = [
    {
      name: "Lerato M.",
      role: "Property Investor",
      content: "The platform made co‑investing straightforward and transparent.",
      rating: 5
    },
    {
      name: "Yusuf K.",
      role: "Business Owner",
      content: "I diversified into property with confidence.",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-green-50 py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Redefining Real Estate Investment<br />
            <span className="text-primary">in South Africa</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Join thousands of South Africans building wealth through smart, accessible property co-investments. 
            Start with as little as R10,000 and earn returns of up to 18% annually.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              onClick={() => onPageChange('opportunities')}
              className="bg-primary hover:bg-primary/90 text-lg px-8 py-3"
            >
              Start Investing
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              onClick={() => onPageChange('how-it-works')}
              className="border-primary text-primary hover:bg-primary hover:text-white text-lg px-8 py-3"
            >
              How It Works
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose PropStock?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We've reimagined property investment to be more accessible, transparent, and profitable for everyone.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="p-8 text-center hover:shadow-lg transition-shadow rounded-xl">
                <div className="flex justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Investment Opportunities Preview */}
      <section className="bg-gray-50 py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Featured Investment Opportunities
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover high-potential properties across South Africa's major economic hubs.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {opportunities.map((opportunity) => (
              <Card key={opportunity.id} className="overflow-hidden hover:shadow-lg transition-shadow rounded-xl">
                <div className="aspect-video relative">
                  <ImageWithFallback
                    src={opportunity.image}
                    alt={opportunity.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-semibold text-lg mb-2">{opportunity.title}</h3>
                  <div className="flex items-center text-gray-600 mb-3">
                    <MapPin className="w-4 h-4 mr-1" />
                    <span className="text-sm">{opportunity.location}</span>
                  </div>
                  <div className="flex justify-between items-center mb-4">
                    <div>
                      <div className="text-2xl font-bold text-secondary">{opportunity.roi}</div>
                      <div className="text-xs text-gray-500">Annual ROI</div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold">{opportunity.minInvestment}</div>
                      <div className="text-xs text-gray-500">Min. Investment</div>
                    </div>
                  </div>
                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-1">
                      <span>Funding Progress</span>
                      <span>{opportunity.funded}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-secondary h-2 rounded-full" 
                        style={{ width: `${opportunity.funded}%` }}
                      ></div>
                    </div>
                  </div>
                  <Button 
                    className="w-full bg-primary hover:bg-primary/90"
                    onClick={() => onPageChange('opportunities')}
                  >
                    View Opportunity
                  </Button>
                </div>
              </Card>
            ))}
          </div>
          
          <div className="text-center">
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => onPageChange('opportunities')}
              className="border-primary text-primary hover:bg-primary hover:text-white"
            >
              View All Opportunities
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What Our Investors Say
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Join thousands of satisfied investors who are building wealth with PropStock.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-6 rounded-xl">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4">"{testimonial.content}"</p>
                <div>
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-gray-500">{testimonial.role}</div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary py-20 px-4">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Start Building Wealth?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Join PropStock today and take the first step towards financial freedom through smart property investment.
          </p>
          <Button 
            size="lg" 
            variant="secondary"
            onClick={() => onPageChange('opportunities')}
            className="bg-white text-primary hover:bg-gray-100 text-lg px-8 py-3"
          >
            Start Investing Now
          </Button>
        </div>
      </section>
    </div>
  );
}