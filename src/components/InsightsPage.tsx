import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Calendar, User, ArrowRight, TrendingUp } from 'lucide-react';

export function InsightsPage() {
  const featuredArticle = {
    id: 1,
    title: "South African Property Market Outlook 2024: What Investors Need to Know",
    excerpt: "Our comprehensive analysis of the South African property market reveals key trends and opportunities for co-investors in 2024. From Cape Town's resilient market to Johannesburg's emerging hotspots.",
    image: "https://images.unsplash.com/photo-1515263487990-61b07816b324?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcGFydG1lbnQlMjBidWlsZGluZ3xlbnwxfHx8fDE3NTYxNjUzMzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    author: "Sarah Chen",
    date: "January 15, 2024",
    readTime: "8 min read",
    category: "Market Analysis"
  };

  const articles = [
    {
      id: 2,
      title: "Why Co-Investment is Revolutionizing South African Real Estate",
      excerpt: "Discover how pooling resources with other investors is making premium properties accessible to everyday South Africans.",
      image: "https://images.unsplash.com/photo-1629818571588-65407f9dd1a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tZXJjaWFsJTIwb2ZmaWNlJTIwYnVpbGRpbmd8ZW58MXx8fHwxNzU2MjA0Mzc0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      author: "David Mthembu",
      date: "January 12, 2024",
      readTime: "5 min read",
      category: "Investment Strategy"
    },
    {
      id: 3,
      title: "Sandton vs. Cape Town CBD: Which Offers Better ROI?",
      excerpt: "A detailed comparison of investment returns between South Africa's two major business districts.",
      image: "https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjByZXNpZGVudGlhbCUyMHByb3BlcnR5fGVufDF8fHx8MTc1NjIzNTAxMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      author: "Nomsa Dlamini",
      date: "January 10, 2024",
      readTime: "6 min read",
      category: "Market Comparison"
    },
    {
      id: 4,
      title: "The Rise of Student Housing as an Investment Asset Class",
      excerpt: "Why university towns are becoming hotspots for property investors seeking consistent returns.",
      image: "https://images.unsplash.com/photo-1669003750682-93cf2c65b9ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwd2FyZWhvdXNlJTIwcHJvcGVydHl8ZW58MXx8fHwxNzU2MjM1MDExfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      author: "Michael van der Merwe",
      date: "January 8, 2024",
      readTime: "7 min read",
      category: "Property Types"
    },
    {
      id: 5,
      title: "Tax Benefits of Property Investment in South Africa",
      excerpt: "Understanding the tax implications and benefits of property investment for South African taxpayers.",
      image: "https://images.unsplash.com/photo-1515263487990-61b07816b324?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcGFydG1lbnQlMjBidWlsZGluZ3xlbnwxfHx8fDE3NTYxNjUzMzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      author: "Lisa Patel",
      date: "January 5, 2024",
      readTime: "9 min read",
      category: "Tax & Legal"
    },
    {
      id: 6,
      title: "How to Build a Diversified Property Portfolio",
      excerpt: "Expert strategies for spreading risk across different property types and geographic locations.",
      image: "https://images.unsplash.com/photo-1629818571588-65407f9dd1a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tZXJjaWFsJTIwb2ZmaWNlJTIwYnVpbGRpbmd8ZW58MXx8fHwxNzU2MjA0Mzc0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      author: "James Oosthuizen",
      date: "January 3, 2024",
      readTime: "6 min read",
      category: "Portfolio Management"
    },
    {
      id: 7,
      title: "PropStock Year in Review: 2023 Performance Report",
      excerpt: "A comprehensive look at our platform's performance, investor returns, and market achievements in 2023.",
      image: "https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjByZXNpZGVudGlhbCUyMHByb3BlcnR5fGVufDF8fHx8MTc1NjIzNTAxMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      author: "PropStock Team",
      date: "December 31, 2023",
      readTime: "12 min read",
      category: "Company News"
    }
  ];

  const categories = [
    "All Articles",
    "Market Analysis",
    "Investment Strategy", 
    "Market Comparison",
    "Property Types",
    "Tax & Legal",
    "Portfolio Management",
    "Company News"
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-white py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Market Insights & Analysis
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Stay informed with expert analysis, market trends, and investment strategies 
            from our team of property investment specialists.
          </p>
        </div>
      </section>

      {/* Featured Article */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <Badge className="bg-primary text-white mb-4">Featured Article</Badge>
          </div>
          
          <Card className="overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="grid lg:grid-cols-2 gap-0">
              <div className="aspect-video lg:aspect-square relative">
                <ImageWithFallback
                  src={featuredArticle.image}
                  alt={featuredArticle.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <Badge variant="outline" className="w-fit mb-4">{featuredArticle.category}</Badge>
                <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
                  {featuredArticle.title}
                </h2>
                <p className="text-gray-600 mb-6 text-lg">
                  {featuredArticle.excerpt}
                </p>
                <div className="flex items-center text-sm text-gray-500 mb-6">
                  <User className="w-4 h-4 mr-2" />
                  <span className="mr-4">{featuredArticle.author}</span>
                  <Calendar className="w-4 h-4 mr-2" />
                  <span className="mr-4">{featuredArticle.date}</span>
                  <span>{featuredArticle.readTime}</span>
                </div>
                <Button className="w-fit bg-primary hover:bg-primary/90">
                  Read Full Article
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Categories Filter */}
      <section className="py-8 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-2">
            {categories.map((category, index) => (
              <Button
                key={index}
                variant={index === 0 ? "default" : "outline"}
                size="sm"
                className={index === 0 ? "bg-primary hover:bg-primary/90" : "hover:bg-primary hover:text-white"}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article) => (
              <Card key={article.id} className="overflow-hidden rounded-xl hover:shadow-lg transition-shadow bg-white">
                <div className="aspect-video relative">
                  <ImageWithFallback
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <Badge variant="outline" className="mb-3">{article.category}</Badge>
                  <h3 className="font-semibold text-lg mb-3 line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-gray-600 mb-4 text-sm line-clamp-3">
                    {article.excerpt}
                  </p>
                  <div className="flex items-center text-xs text-gray-500 mb-4">
                    <User className="w-3 h-3 mr-1" />
                    <span className="mr-3">{article.author}</span>
                    <Calendar className="w-3 h-3 mr-1" />
                    <span className="mr-3">{article.date}</span>
                    <span>{article.readTime}</span>
                  </div>
                  <Button variant="ghost" className="w-full justify-between p-0 hover:bg-transparent hover:text-primary">
                    Read More
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="bg-primary py-16 px-4">
        <div className="max-w-4xl mx-auto text-center text-white">
          <TrendingUp className="w-16 h-16 mx-auto mb-6 text-blue-200" />
          <h2 className="text-3xl font-bold mb-4">
            Stay Ahead of Market Trends
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Get weekly market insights and investment opportunities delivered to your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900 placeholder-gray-500"
            />
            <Button className="bg-secondary hover:bg-secondary/90 text-white px-6">
              Subscribe
            </Button>
          </div>
          <p className="text-sm text-blue-200 mt-4">
            We respect your privacy. Unsubscribe at any time.
          </p>
        </div>
      </section>

      {/* Load More */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <Button variant="outline" size="lg" className="border-primary text-primary hover:bg-primary hover:text-white">
            Load More Articles
          </Button>
        </div>
      </section>
    </div>
  );
}