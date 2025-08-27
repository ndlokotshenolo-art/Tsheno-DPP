import { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { MapPin, Phone, Mail, Clock, MessageCircle, Users, Building } from 'lucide-react';

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    // Show success message or handle API call
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const contactInfo = [
    {
      icon: <MapPin className="w-6 h-6 text-primary" />,
      title: "Johannesburg HQ",
      details: ["44 Stanley Avenue", "Milpark, Johannesburg", "2001, South Africa"],
      action: "Get Directions"
    },
    {
      icon: <Phone className="w-6 h-6 text-secondary" />,
      title: "Phone",
      details: ["+27 11 123 4567", "+27 11 123 4568"],
      action: "Call Now"
    },
    {
      icon: <Mail className="w-6 h-6 text-primary" />,
      title: "Email",
      details: ["hello@propstock.co.za", "support@propstock.co.za"],
      action: "Send Email"
    },
    {
      icon: <Clock className="w-6 h-6 text-secondary" />,
      title: "Business Hours",
      details: ["Monday - Friday: 8:00 AM - 6:00 PM", "Saturday: 9:00 AM - 2:00 PM", "Sunday: Closed"],
      action: null
    }
  ];

  const departments = [
    {
      icon: <MessageCircle className="w-8 h-8 text-primary" />,
      title: "General Inquiries",
      description: "Questions about our platform, investment process, or getting started.",
      email: "hello@propstock.co.za"
    },
    {
      icon: <Users className="w-8 h-8 text-secondary" />,
      title: "Investor Support",
      description: "Account management, portfolio questions, and investment assistance.",
      email: "support@propstock.co.za"
    },
    {
      icon: <Building className="w-8 h-8 text-primary" />,
      title: "Property Partnerships",
      description: "For property developers and owners interested in listing opportunities.",
      email: "partnerships@propstock.co.za"
    }
  ];

  const socialLinks = [
    { name: "LinkedIn", url: "#", color: "bg-blue-600" },
    { name: "Twitter", url: "#", color: "bg-sky-500" },
    { name: "Facebook", url: "#", color: "bg-blue-700" },
    { name: "Instagram", url: "#", color: "bg-pink-600" }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Get in Touch
          </h1>
          <p className="text-xl text-gray-600">
            Have questions about property investment or need help with your portfolio? 
            Our team is here to support your investment journey.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="p-8">
              <h2 className="text-2xl font-semibold mb-6">Send us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Full Name *</label>
                    <Input
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Email Address *</label>
                    <Input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      placeholder="Enter your email"
                      required
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Phone Number</label>
                    <Input
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      placeholder="+27 XX XXX XXXX"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Subject *</label>
                    <Select value={formData.subject} onValueChange={(value) => handleInputChange('subject', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a subject" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="general">General Inquiry</SelectItem>
                        <SelectItem value="investment">Investment Question</SelectItem>
                        <SelectItem value="support">Account Support</SelectItem>
                        <SelectItem value="partnership">Partnership Opportunity</SelectItem>
                        <SelectItem value="media">Media Inquiry</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Message *</label>
                  <Textarea
                    value={formData.message}
                    onChange={(e) => handleInputChange('message', e.target.value)}
                    placeholder="Tell us how we can help you..."
                    rows={6}
                    required
                  />
                </div>

                <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90">
                  Send Message
                </Button>
              </form>
            </Card>

            {/* Departments */}
            <div className="mt-12">
              <h2 className="text-2xl font-semibold mb-6">Contact by Department</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {departments.map((dept, index) => (
                  <Card key={index} className="p-6 text-center hover:shadow-lg transition-shadow">
                    <div className="flex justify-center mb-4">
                      {dept.icon}
                    </div>
                    <h3 className="font-semibold text-lg mb-2">{dept.title}</h3>
                    <p className="text-gray-600 text-sm mb-4">{dept.description}</p>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => window.location.href = `mailto:${dept.email}`}
                    >
                      {dept.email}
                    </Button>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Contact Details */}
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <Card key={index} className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      {info.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg mb-2">{info.title}</h3>
                      <div className="space-y-1">
                        {info.details.map((detail, detailIndex) => (
                          <p key={detailIndex} className="text-gray-600 text-sm">
                            {detail}
                          </p>
                        ))}
                      </div>
                      {info.action && (
                        <Button variant="ghost" size="sm" className="mt-3 p-0 h-auto text-primary hover:text-primary/80">
                          {info.action}
                        </Button>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Social Media */}
            <Card className="p-6">
              <h3 className="font-semibold text-lg mb-4">Follow Us</h3>
              <p className="text-gray-600 text-sm mb-4">
                Stay connected for the latest market insights and investment opportunities.
              </p>
              <div className="flex gap-3">
                {socialLinks.map((social, index) => (
                  <Button
                    key={index}
                    size="sm"
                    className={`${social.color} hover:opacity-90 text-white`}
                    onClick={() => window.open(social.url, '_blank')}
                  >
                    {social.name}
                  </Button>
                ))}
              </div>
            </Card>

            {/* Quick Stats */}
            <Card className="p-6 bg-gradient-to-br from-primary to-secondary text-white">
              <h3 className="font-semibold text-lg mb-4">Why Choose PropStock?</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-blue-100">Active Investors</span>
                  <span className="font-semibold">15,000+</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-blue-100">Properties Funded</span>
                  <span className="font-semibold">R2.8B</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-blue-100">Average ROI</span>
                  <span className="font-semibold">15.2%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-blue-100">Years of Experience</span>
                  <span className="font-semibold">8+</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Map Section */}
      <section className="bg-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Visit Our Office</h2>
            <p className="text-xl text-gray-600">
              Located in the heart of Johannesburg's financial district
            </p>
          </div>
          
          {/* Map Placeholder */}
          <Card className="h-96 bg-gray-100 rounded-xl overflow-hidden">
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-50 to-green-50">
              <div className="text-center">
                <MapPin className="w-16 h-16 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">PropStock HQ</h3>
                <p className="text-gray-600 mb-4">44 Stanley Avenue, Milpark<br />Johannesburg, 2001</p>
                <Button className="bg-primary hover:bg-primary/90">
                  Open in Google Maps
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600">
              Quick answers to common questions
            </p>
          </div>

          <div className="space-y-6">
            {[
              {
                question: "How quickly do you respond to inquiries?",
                answer: "We typically respond to all inquiries within 24 hours during business days. For urgent matters, please call our office directly."
              },
              {
                question: "Can I schedule a consultation?",
                answer: "Yes! We offer free 30-minute consultations to discuss your investment goals. Use our contact form or call us directly to schedule."
              },
              {
                question: "Do you have offices in other cities?",
                answer: "Currently, our main office is in Johannesburg, but we serve investors across South Africa and offer virtual consultations."
              },
              {
                question: "What information do I need for my first consultation?",
                answer: "Bring information about your investment goals, current financial situation, and any specific questions about our platform or properties."
              }
            ].map((faq, index) => (
              <Card key={index} className="p-6">
                <h3 className="font-semibold text-lg mb-2">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}