import { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { PropertyCard } from './PropertyCard';
import { InvestmentModal } from './InvestmentModal';
import { MapPin, Clock, TrendingUp, Users } from 'lucide-react';

interface OpportunitiesPageProps {
  onPageChange?: (page: string) => void;
}

export function OpportunitiesPage({ onPageChange }: OpportunitiesPageProps) {
  const [locationFilter, setLocationFilter] = useState('all');
  const [roiFilter, setRoiFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [selectedProperty, setSelectedProperty] = useState<any>(null);
  const [isInvestModalOpen, setIsInvestModalOpen] = useState(false);

  const opportunities = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1515263487990-61b07816b324?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcGFydG1lbnQlMjBidWlsZGluZ3xlbnwxfHx8fDE3NTYxNjUzMzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      title: "Braamfontein Student Lofts",
      location: "Johannesburg CBD",
      city: "johannesburg",
      roi: 12,
      minInvestment: "R2,500",
      funded: 78,
      type: "student-housing",
      totalValue: "R8.5M",
      investors: 45,
      timeLeft: "12 days",
      term: "12-18 months",
      occupancy: "92%"
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1629818571588-65407f9dd1a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tZXJjaWFsJTIwb2ZmaWNlJTIwYnVpbGRpbmd8ZW58MXx8fHwxNzU2MjA0Mzc0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      title: "Rosebank Mixed-Use Tower",
      location: "Rosebank, Johannesburg",
      city: "johannesburg",
      roi: 14,
      minInvestment: "R5,000",
      funded: 92,
      type: "mixed-use",
      totalValue: "R18.2M",
      investors: 67,
      timeLeft: "5 days",
      term: "24 months",
      occupancy: "60% pre-let"
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjByZXNpZGVudGlhbCUyMHByb3BlcnR5fGVufDF8fHx8MTc1NjIzNTAxMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      title: "Cape Waterfront Suites",
      location: "V&A Waterfront, Cape Town",
      city: "cape-town",
      roi: 11,
      minInvestment: "R3,500",
      funded: 45,
      type: "residential",
      totalValue: "R22.8M",
      investors: 32,
      timeLeft: "28 days",
      term: "18 months",
      occupancy: "9.2% short-let yield"
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1669003750682-93cf2c65b9ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwd2FyZWhvdXNlJTIwcHJvcGVydHl8ZW58MXx8fHwxNzU2MjM1MDExfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      title: "Midrand Industrial Park",
      location: "Midrand, Johannesburg",
      city: "johannesburg",
      roi: 15.3,
      minInvestment: "R25,000",
      funded: 23,
      type: "industrial",
      totalValue: "R8.9M",
      investors: 18,
      timeLeft: "45 days",
      term: "36 months",
      occupancy: "85%"
    },
    {
      id: 5,
      image: "https://images.unsplash.com/photo-1515263487990-61b07816b324?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcGFydG1lbnQlMjBidWlsZGluZ3xlbnwxfHx8fDE3NTYxNjUzMzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      title: "Stellenbosch Student Housing",
      location: "Stellenbosch, Western Cape",
      city: "cape-town",
      roi: 18.7,
      minInvestment: "R35,000",
      funded: 67,
      type: "student-housing",
      totalValue: "R6.4M",
      investors: 78,
      timeLeft: "8 days",
      term: "12 months",
      occupancy: "95%"
    },
    {
      id: 6,
      image: "https://images.unsplash.com/photo-1629818571588-65407f9dd1a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tZXJjaWFsJTIwb2ZmaWNlJTIwYnVpbGRpbmd8ZW58MXx8fHwxNzU2MjA0Mzc0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      title: "Cape Town CBD Office Complex",
      location: "Cape Town CBD",
      city: "cape-town",
      roi: 17.1,
      minInvestment: "R90,000",
      funded: 34,
      type: "commercial",
      totalValue: "R45.2M",
      investors: 156,
      timeLeft: "22 days",
      term: "24 months",
      occupancy: "88%"
    }
  ];

  const filteredOpportunities = opportunities.filter(opp => {
    if (locationFilter !== 'all' && opp.city !== locationFilter) return false;
    if (roiFilter !== 'all') {
      if (roiFilter === 'high' && opp.roi < 15) return false;
      if (roiFilter === 'medium' && (opp.roi < 12 || opp.roi >= 15)) return false;
      if (roiFilter === 'low' && opp.roi >= 12) return false;
    }
    if (typeFilter !== 'all' && opp.type !== typeFilter) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-white py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Investment Opportunities
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover carefully curated property investments across South Africa's most promising markets. 
            Start building your wealth today with as little as R10,000.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 px-4 bg-white border-b">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Location</label>
                <Select value={locationFilter} onValueChange={setLocationFilter}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="All Locations" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Locations</SelectItem>
                    <SelectItem value="johannesburg">Johannesburg</SelectItem>
                    <SelectItem value="cape-town">Cape Town</SelectItem>
                    <SelectItem value="durban">Durban</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">ROI Range</label>
                <Select value={roiFilter} onValueChange={setRoiFilter}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="All ROI" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All ROI</SelectItem>
                    <SelectItem value="high">15%+ High</SelectItem>
                    <SelectItem value="medium">12-15% Medium</SelectItem>
                    <SelectItem value="low">Under 12%</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Property Type</label>
                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="All Types" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="residential">Residential</SelectItem>
                    <SelectItem value="commercial">Commercial</SelectItem>
                    <SelectItem value="industrial">Industrial</SelectItem>
                    <SelectItem value="mixed-use">Mixed-Use</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div className="text-sm text-gray-600">
              Showing {filteredOpportunities.length} of {opportunities.length} opportunities
            </div>
          </div>
        </div>
      </section>

      {/* Opportunities Grid */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredOpportunities.map((opportunity) => (
              <PropertyCard 
                key={opportunity.id} 
                property={opportunity} 
                onViewDetails={() => {
                  setSelectedProperty(opportunity);
                  setIsInvestModalOpen(true);
                }}
              />
            ))}
          </div>

          {filteredOpportunities.length === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-500 text-lg mb-4">No opportunities match your filters</div>
              <Button 
                variant="outline" 
                onClick={() => {
                  setLocationFilter('all');
                  setRoiFilter('all');
                  setTypeFilter('all');
                }}
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>
        
        {isInvestModalOpen && selectedProperty && (
          <InvestmentModal 
            isOpen={isInvestModalOpen}
            property={selectedProperty} 
            onClose={() => setIsInvestModalOpen(false)}
            onConfirm={() => {
              setIsInvestModalOpen(false);
              onPageChange?.('dashboard');
            }}
          />
        )}
      </section>
    </div>
  );
}