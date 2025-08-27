import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { MapPin, Clock, Users, TrendingUp } from 'lucide-react';

interface PropertyCardProps {
  property: {
    id: number;
    image: string;
    title: string;
    location: string;
    roi: number | string;
    minInvestment: string;
    funded: number;
    totalValue?: string;
    investors?: number;
    timeLeft?: string;
    term?: string;
    occupancy?: string;
    type?: string;
  };
  onViewDetails?: () => void;
  variant?: 'default' | 'featured';
}

export function PropertyCard({ property, onViewDetails, variant = 'default' }: PropertyCardProps) {
  return (
    <Card className={`overflow-hidden hover:shadow-xl transition-all duration-300 rounded-xl bg-white ${
      variant === 'featured' ? 'border-2 border-primary' : ''
    }`}>
      <div className="aspect-video relative">
        <ImageWithFallback
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 right-4 flex gap-2">
          <Badge className="bg-secondary text-white">
            {property.roi}% ROI
          </Badge>
          {property.timeLeft && parseInt(property.timeLeft) <= 7 && (
            <Badge variant="destructive">
              Closing Soon
            </Badge>
          )}
        </div>
        {variant === 'featured' && (
          <div className="absolute top-4 left-4">
            <Badge className="bg-primary text-white">
              Featured
            </Badge>
          </div>
        )}
      </div>
      
      <div className="p-6">
        <h3 className="font-semibold text-xl mb-2">{property.title}</h3>
        
        <div className="flex items-center text-gray-600 mb-4">
          <MapPin className="w-4 h-4 mr-1" />
          <span className="text-sm">{property.location}</span>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <div className="text-sm text-gray-500">Min. Investment</div>
            <div className="font-semibold">{property.minInvestment}</div>
          </div>
          {property.totalValue && (
            <div>
              <div className="text-sm text-gray-500">Total Value</div>
              <div className="font-semibold">{property.totalValue}</div>
            </div>
          )}
        </div>

        {property.investors && property.timeLeft && (
          <div className="flex items-center gap-4 mb-4 text-sm text-gray-600">
            <div className="flex items-center">
              <Users className="w-4 h-4 mr-1" />
              {property.investors} investors
            </div>
            <div className="flex items-center">
              <Clock className="w-4 h-4 mr-1" />
              {property.timeLeft} left
            </div>
          </div>
        )}

        <div className="mb-6">
          <div className="flex justify-between text-sm mb-2">
            <span>Funding Progress</span>
            <span className="font-medium">{property.funded}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div 
              className="bg-gradient-to-r from-primary to-secondary h-3 rounded-full transition-all duration-500" 
              style={{ width: `${property.funded}%` }}
            ></div>
          </div>
        </div>

        <Button 
          className="w-full bg-primary hover:bg-primary/90 text-white"
          size="lg"
          onClick={onViewDetails}
        >
          <TrendingUp className="w-4 h-4 mr-2" />
          View Opportunity
        </Button>
      </div>
    </Card>
  );
}