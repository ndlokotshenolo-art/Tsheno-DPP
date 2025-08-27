import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, DollarSign, Building, Calendar, Bell, Download, MapPin, ArrowUpRight, ArrowDownRight } from 'lucide-react';

interface DashboardPageProps {
  onPageChange: (page: string) => void;
}

export function DashboardPage({ onPageChange }: DashboardPageProps) {
  const portfolioData = [
    { month: 'Jan', value: 10000, roi: 0 },
    { month: 'Feb', value: 10200, roi: 2 },
    { month: 'Mar', value: 10450, roi: 4.5 },
    { month: 'Apr', value: 10680, roi: 6.8 },
    { month: 'May', value: 10920, roi: 9.2 },
    { month: 'Jun', value: 11180, roi: 11.8 },
    { month: 'Jul', value: 11450, roi: 14.5 },
    { month: 'Aug', value: 11720, roi: 17.2 },
    { month: 'Sep', value: 12010, roi: 20.1 },
    { month: 'Oct', value: 12320, roi: 23.2 },
    { month: 'Nov', value: 12650, roi: 26.5 },
    { month: 'Dec', value: 13000, roi: 30 }
  ];

  const investmentTypes = [
    { name: 'Residential', value: 45, color: '#1e40af' },
    { name: 'Commercial', value: 30, color: '#16a34a' },
    { name: 'Industrial', value: 15, color: '#0891b2' },
    { name: 'Mixed-Use', value: 10, color: '#7c3aed' }
  ];

  const myInvestments = [
    {
      id: 1,
      name: "Sandton Central Apartments",
      location: "Sandton, Johannesburg",
      image: "https://images.unsplash.com/photo-1515263487990-61b07816b324?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcGFydG1lbnQlMjBidWlsZGluZ3xlbnwxfHx8fDE3NTYxNjUzMzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      invested: 75000,
      currentValue: 82500,
      roi: 10.0,
      status: "Active",
      lastPayout: "R1,250",
      nextPayout: "15 Feb 2024"
    },
    {
      id: 2,
      name: "Cape Town CBD Office Complex",
      location: "Cape Town, Western Cape",
      image: "https://images.unsplash.com/photo-1629818571588-65407f9dd1a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tZXJjaWFsJTIwb2ZmaWNlJTIwYnVpbGRpbmd8ZW58MXx8fHwxNzU2MjA0Mzc0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      invested: 50000,
      currentValue: 56500,
      roi: 13.0,
      status: "Active",
      lastPayout: "R975",
      nextPayout: "28 Feb 2024"
    },
    {
      id: 3,
      name: "Stellenbosch Student Housing",
      location: "Stellenbosch, Western Cape",
      image: "https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjByZXNpZGVudGlhbCUyMHByb3BlcnR5fGVufDF8fHx8MTc1NjIzNTAxMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      invested: 35000,
      currentValue: 41650,
      roi: 19.0,
      status: "Active",
      lastPayout: "R825",
      nextPayout: "10 Mar 2024"
    }
  ];

  const notifications = [
    {
      id: 1,
      type: "payout",
      message: "Dividend payment of R1,250 received from Sandton Central Apartments",
      time: "2 hours ago",
      unread: true
    },
    {
      id: 2,
      type: "opportunity",
      message: "New investment opportunity: Rosebank Mixed-Use Development",
      time: "1 day ago",
      unread: true
    },
    {
      id: 3,
      type: "update",
      message: "Property valuation updated for Cape Town CBD Office Complex",
      time: "3 days ago",
      unread: false
    },
    {
      id: 4,
      type: "report",
      message: "Quarterly performance report now available",
      time: "1 week ago",
      unread: false
    }
  ];

  const totalInvested = myInvestments.reduce((sum, inv) => sum + inv.invested, 0);
  const totalCurrentValue = myInvestments.reduce((sum, inv) => sum + inv.currentValue, 0);
  const totalGains = totalCurrentValue - totalInvested;
  const overallROI = ((totalCurrentValue - totalInvested) / totalInvested) * 100;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-white py-8 px-4 border-b">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Investment Dashboard</h1>
              <p className="text-gray-600">Welcome back! Here's your portfolio overview.</p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" className="flex items-center gap-2">
                <Download className="w-4 h-4" />
                Export Report
              </Button>
              <Button onClick={() => onPageChange('opportunities')} className="bg-primary hover:bg-primary/90">
                New Investment
              </Button>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto p-4 space-y-8">
        {/* Portfolio Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Invested</p>
                <p className="text-2xl font-bold">R{totalInvested.toLocaleString()}</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-full">
                <DollarSign className="w-6 h-6 text-primary" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Current Value</p>
                <p className="text-2xl font-bold">R{totalCurrentValue.toLocaleString()}</p>
              </div>
              <div className="bg-green-100 p-3 rounded-full">
                <TrendingUp className="w-6 h-6 text-secondary" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Gains</p>
                <p className="text-2xl font-bold text-secondary">+R{totalGains.toLocaleString()}</p>
                <div className="flex items-center mt-1">
                  <ArrowUpRight className="w-4 h-4 text-secondary mr-1" />
                  <span className="text-sm text-secondary">{overallROI.toFixed(1)}%</span>
                </div>
              </div>
              <div className="bg-green-100 p-3 rounded-full">
                <ArrowUpRight className="w-6 h-6 text-secondary" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Active Properties</p>
                <p className="text-2xl font-bold">{myInvestments.length}</p>
              </div>
              <div className="bg-orange-100 p-3 rounded-full">
                <Building className="w-6 h-6 text-orange-600" />
              </div>
            </div>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Portfolio Performance Chart */}
          <Card className="p-6 lg:col-span-2">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold">Portfolio Performance</h2>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">6M</Button>
                <Button variant="outline" size="sm">1Y</Button>
                <Button size="sm" className="bg-primary hover:bg-primary/90">All</Button>
              </div>
            </div>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={portfolioData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip 
                    formatter={(value, name) => [
                      name === 'value' ? `R${value.toLocaleString()}` : `${value}%`,
                      name === 'value' ? 'Portfolio Value' : 'ROI'
                    ]}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#1e40af" 
                    strokeWidth={3}
                    dot={{ fill: '#1e40af', strokeWidth: 2, r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* Investment Distribution */}
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-6">Investment Distribution</h2>
            <div className="h-64 mb-4">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={investmentTypes}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {investmentTypes.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [`${value}%`, 'Allocation']} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2">
              {investmentTypes.map((type, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div 
                      className="w-3 h-3 rounded-full mr-2" 
                      style={{ backgroundColor: type.color }}
                    ></div>
                    <span className="text-sm">{type.name}</span>
                  </div>
                  <span className="text-sm font-medium">{type.value}%</span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* My Investments */}
        <Card className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold">My Investments</h2>
            <Button 
              variant="outline" 
              onClick={() => onPageChange('opportunities')}
            >
              Add Investment
            </Button>
          </div>
          <div className="overflow-x-auto">
            <div className="grid gap-4">
              {myInvestments.map((investment) => (
                <div key={investment.id} className="flex flex-col md:flex-row items-start md:items-center gap-4 p-4 bg-gray-50 rounded-lg">
                  <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                    <ImageWithFallback
                      src={investment.image}
                      alt={investment.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-lg mb-1">{investment.name}</h3>
                    <div className="flex items-center text-gray-600 mb-2">
                      <MapPin className="w-4 h-4 mr-1" />
                      <span className="text-sm">{investment.location}</span>
                    </div>
                    <Badge variant="outline" className="text-secondary border-secondary">
                      {investment.status}
                    </Badge>
                  </div>

                  <div className="flex flex-col md:flex-row gap-8 text-sm">
                    <div>
                      <div className="text-gray-500">Invested</div>
                      <div className="font-semibold">R{investment.invested.toLocaleString()}</div>
                    </div>
                    <div>
                      <div className="text-gray-500">Current Value</div>
                      <div className="font-semibold">R{investment.currentValue.toLocaleString()}</div>
                    </div>
                    <div>
                      <div className="text-gray-500">ROI</div>
                      <div className="font-semibold text-secondary">{investment.roi}%</div>
                    </div>
                    <div>
                      <div className="text-gray-500">Last Payout</div>
                      <div className="font-semibold">{investment.lastPayout}</div>
                    </div>
                    <div>
                      <div className="text-gray-500">Next Payout</div>
                      <div className="font-semibold">{investment.nextPayout}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Notifications */}
        <Card className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold flex items-center">
              <Bell className="w-5 h-5 mr-2" />
              Recent Notifications
            </h2>
            <Button variant="ghost" size="sm">Mark all as read</Button>
          </div>
          <div className="space-y-4">
            {notifications.map((notification) => (
              <div 
                key={notification.id} 
                className={`flex items-start gap-3 p-3 rounded-lg ${
                  notification.unread ? 'bg-blue-50 border-l-4 border-primary' : 'bg-gray-50'
                }`}
              >
                <div className={`w-2 h-2 rounded-full mt-2 ${
                  notification.unread ? 'bg-primary' : 'bg-gray-300'
                }`}></div>
                <div className="flex-1">
                  <p className="text-sm">{notification.message}</p>
                  <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}