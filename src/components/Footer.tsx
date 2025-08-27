import { Button } from './ui/button';
import { Input } from './ui/input';
import { Facebook, Twitter, Linkedin, Instagram, Mail } from 'lucide-react';

interface FooterProps {
  onPageChange: (page: string) => void;
}

export function Footer({ onPageChange }: FooterProps) {
  const footerSections = [
    {
      title: "Product",
      links: [
        { label: "Opportunities", page: "opportunities" },
        { label: "How It Works", page: "how-it-works" },
        { label: "Pricing", page: "pricing" },
        { label: "Dashboard", page: "dashboard" }
      ]
    },
    {
      title: "Company",
      links: [
        { label: "About Us", page: "about" },
        { label: "Insights", page: "insights" },
        { label: "Contact", page: "contact" },
        { label: "Careers", page: "contact" }
      ]
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy Policy", page: "contact" },
        { label: "Terms of Service", page: "contact" },
        { label: "Cookie Policy", page: "contact" },
        { label: "Disclaimer", page: "contact" }
      ]
    }
  ];

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <button
              onClick={() => onPageChange('home')}
              className="text-2xl font-bold mb-4 hover:text-blue-300 transition-colors"
            >
              PropStock
            </button>
            <p className="text-gray-300 mb-6">
              Democratizing property investment across South Africa through 
              transparent co-investment opportunities.
            </p>
            <div className="flex space-x-4">
              <Facebook className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
              <Twitter className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
              <Linkedin className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
              <Instagram className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Footer Sections */}
          {footerSections.map((section, index) => (
            <div key={index}>
              <h3 className="font-semibold mb-4">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <button
                      onClick={() => onPageChange(link.page)}
                      className="text-gray-300 hover:text-white transition-colors"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter */}
          <div>
            <h3 className="font-semibold mb-4">Stay Updated</h3>
            <p className="text-gray-300 mb-4">
              Get the latest property investment insights and exclusive opportunities.
            </p>
            <div className="space-y-3">
              <Input 
                type="email" 
                placeholder="Enter your email"
                className="bg-gray-800 border-gray-700 text-white placeholder-gray-400"
              />
              <Button className="w-full bg-primary hover:bg-primary/90">
                <Mail className="w-4 h-4 mr-2" />
                Subscribe
              </Button>
            </div>
            <p className="text-xs text-gray-400 mt-3">
              By subscribing, you agree to our Privacy Policy and consent to receive updates.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm">
              © 2024 PropStock. All rights reserved. PropStock (Pty) Ltd is an authorized Financial Services Provider.
            </div>
            <div className="text-gray-400 text-sm mt-4 md:mt-0">
              FSP License: 12345 | Privacy Policy | Terms of Service
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}