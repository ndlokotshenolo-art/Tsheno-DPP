import { Button } from './ui/button';
import { Card } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Target, Eye, Heart, Users, TrendingUp, Shield } from 'lucide-react';

interface AboutPageProps {
  onPageChange: (page: string) => void;
}

export function AboutPage({ onPageChange }: AboutPageProps) {
  const values = [
    {
      icon: <Shield className="w-8 h-8 text-primary" />,
      title: "Transparency",
      description: "We believe in complete transparency in all our property investments, fees, and returns."
    },
    {
      icon: <Users className="w-8 h-8 text-secondary" />,
      title: "Community",
      description: "Building a community of informed investors who support each other's financial growth."
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-primary" />,
      title: "Excellence",
      description: "We strive for excellence in property selection, customer service, and investment returns."
    }
  ];

  const team = [
    {
      name: "Lwazi Mkhonto",
      role: "Head of UIX",
      bio: "Award-winning user experience designer with expertise in fintech interfaces. Former lead designer at major South African digital agencies.",
      image: "https://images.unsplash.com/photo-1629507208649-70919ca33793?w=400&h=400&fit=crop&crop=face"
    },
    {
      name: "Dhashiel Maharaj",
      role: "Head of Strategy",
      bio: "Strategic business development leader with extensive experience in investment platforms and market expansion across emerging markets.",
      image: "https://images.unsplash.com/photo-1584940120743-8981ca35b012?w=400&h=400&fit=crop&crop=face"
    },
    {
      name: "Tshenolo Ndlokovane",
      role: "Head of Marketing",
      bio: "Digital marketing specialist with proven track record in fintech growth marketing and customer acquisition strategies.",
      image: "https://images.unsplash.com/photo-1732154478254-f94aebec9501?w=400&h=400&fit=crop&crop=face"
    }
  ];

  const pressLogos = [
    "Business Day", "Moneyweb", "Daily Maverick", "Mail & Guardian", "City Press"
  ];

  const stats = [
    { value: "R2.8B", label: "Total Investments" },
    { value: "15,000+", label: "Active Investors" },
    { value: "180+", label: "Properties Funded" },
    { value: "14.2%", label: "Average ROI" }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-green-50 py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Democratizing Property Investment
            <span className="text-primary block">Across South Africa</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Founded in 2020, PropStock has become South Africa's leading property co-investment 
            platform, making real estate accessible to everyday investors while delivering 
            exceptional returns.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="bg-white py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center mb-4">
                <Target className="w-8 h-8 text-primary mr-3" />
                <h2 className="text-3xl font-bold text-gray-900">Our Mission</h2>
              </div>
              <p className="text-lg text-gray-600 mb-6">
                To democratize property investment in South Africa by providing transparent, 
                accessible, and profitable co-investment opportunities that help build wealth 
                for all South Africans, regardless of their economic background.
              </p>
              <div className="flex items-center mb-4">
                <Eye className="w-8 h-8 text-secondary mr-3" />
                <h3 className="text-2xl font-bold text-gray-900">Our Vision</h3>
              </div>
              <p className="text-lg text-gray-600">
                To become Africa's largest property co-investment platform, empowering millions 
                to build generational wealth through real estate.
              </p>
            </div>
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=600&h=400&fit=crop"
                alt="Team collaboration"
                className="rounded-2xl shadow-lg w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-gray-50 py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-4">
              <Heart className="w-8 h-8 text-primary mr-3" />
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Our Values</h2>
            </div>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do at PropStock
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="p-8 text-center rounded-2xl">
                <div className="flex justify-center mb-4">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Meet Our Leadership Team
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Experienced professionals dedicated to transforming property investment in South Africa
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="p-6 text-center rounded-2xl">
                <div className="relative w-32 h-32 mx-auto mb-4">
                  <ImageWithFallback
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
                <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
                <p className="text-primary font-medium mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.bio}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Press Section */}
      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Trusted by Leading Media
            </h2>
            <p className="text-gray-600">
              Our story has been featured in South Africa's top publications
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center">
            {pressLogos.map((logo, index) => (
              <div key={index} className="text-center">
                <div className="text-gray-500 font-medium text-lg">{logo}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary py-20 px-4">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Join Our Mission
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Be part of the movement that's making property investment accessible to all South Africans.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              variant="secondary"
              onClick={() => onPageChange('opportunities')}
              className="bg-white text-primary hover:bg-gray-100 text-lg px-8 py-3"
            >
              Start Investing
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => onPageChange('contact')}
              className="border-white text-white hover:bg-white hover:text-primary text-lg px-8 py-3"
            >
              Get In Touch
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}