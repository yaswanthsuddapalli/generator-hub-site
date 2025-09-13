import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, User, ArrowRight, Share2 } from "lucide-react";
import { Link } from "react-router-dom";
import blogImage from "@/assets/blog.jpeg";

const Blog = () => {
  const blogPosts = [
    {
      id: 1,
      title: "How to Choose the Right Generator for Your Event",
      excerpt: "Planning an outdoor event or wedding? Learn how to calculate your power requirements and select the perfect generator size for a successful event.",
      author: "PowerGen Pro Team",
      date: "March 15, 2024",
      category: "Event Planning",
      readTime: "5 min read",
      image: blogImage,
      tags: ["Events", "Generator Selection", "Planning"]
    },
    {
      id: 2,
      title: "Generator Maintenance Tips for Optimal Performance",
      excerpt: "Regular maintenance is crucial for generator reliability. Discover essential maintenance practices that extend equipment life and prevent costly breakdowns.",
      author: "Technical Team",
      date: "March 10, 2024",
      category: "Maintenance",
      readTime: "7 min read",
      image: "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?w=600&h=400&fit=crop",
      tags: ["Maintenance", "Best Practices", "Equipment Care"]
    },
    {
      id: 3,
      title: "Why Businesses Prefer Rental Generators",
      excerpt: "Explore the cost-effective advantages of generator rentals vs. purchasing. Learn why smart businesses choose rental solutions for their power needs.",
      author: "Business Solutions",
      date: "March 5, 2024",
      category: "Business Insights",
      readTime: "6 min read",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop",
      tags: ["Business", "Cost Analysis", "Rental Benefits"]
    },
    {
      id: 4,
      title: "Emergency Power Planning for Construction Sites",
      excerpt: "Construction projects require reliable power solutions. Learn how to plan for continuous power supply and avoid costly project delays.",
      author: "Construction Specialists",
      date: "February 28, 2024",
      category: "Construction",
      readTime: "8 min read",
      image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=600&h=400&fit=crop",
      tags: ["Construction", "Emergency Power", "Project Management"]
    },
    {
      id: 5,
      title: "Understanding Generator KVA Requirements",
      excerpt: "Confused about KVA ratings? This comprehensive guide explains how to calculate power requirements and choose the right generator capacity.",
      author: "Engineering Team",
      date: "February 20, 2024",
      category: "Technical Guide",
      readTime: "10 min read",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop",
      tags: ["Technical", "KVA", "Power Calculation"]
    },
    {
      id: 6,
      title: "Sustainable Power Solutions for Modern Events",
      excerpt: "Learn about eco-friendly generator options and sustainable power practices that reduce environmental impact while maintaining reliable power supply.",
      author: "Sustainability Team",
      date: "February 15, 2024",
      category: "Sustainability",
      readTime: "6 min read",
      image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600&h=400&fit=crop",
      tags: ["Sustainability", "Eco-friendly", "Green Energy"]
    }
  ];

  const categories = ["All", "Event Planning", "Maintenance", "Business Insights", "Construction", "Technical Guide", "Sustainability"];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-subtle py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="hero-text text-4xl md:text-5xl mb-6 text-foreground">
            PowerGen Pro Blog
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Expert insights, maintenance tips, and industry knowledge to help you make informed 
            decisions about your power requirements.
          </p>
        </div>
      </section>

      {/* Categories Filter */}
      <section className="py-8 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <Button 
                key={category} 
                variant={category === "All" ? "default" : "outline"} 
                size="sm"
                className="mb-2"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-semibold mb-8 text-foreground">Featured Article</h2>
          <Card className="overflow-hidden hover:shadow-elegant transition-all duration-300">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="relative h-64 lg:h-auto">
                <img 
                  src={blogPosts[0].image} 
                  alt={blogPosts[0].title}
                  className="w-full h-64 lg:h-80 object-cover rounded-l-lg"
                />

                <Badge className="absolute top-4 left-4 bg-primary">{blogPosts[0].category}</Badge>
              </div>
              <CardContent className="p-8 flex flex-col justify-center">
                <div className="space-y-4">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <User className="h-4 w-4" />
                      {blogPosts[0].author}
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {blogPosts[0].date}
                    </div>
                    <span>{blogPosts[0].readTime}</span>
                  </div>
                  <h3 className="text-2xl font-semibold text-foreground">{blogPosts[0].title}</h3>
                  <p className="text-muted-foreground">{blogPosts[0].excerpt}</p>
                  <div className="flex flex-wrap gap-2">
                    {blogPosts[0].tags.map((tag) => (
                      <Badge key={tag} variant="secondary">{tag}</Badge>
                    ))}
                  </div>
                  <div className="flex items-center gap-4 pt-4">
                    <Button variant="default" asChild>
                      <Link to={`/blog/${blogPosts[0].id}`}>
                        Read Article <ArrowRight className="h-4 w-4 ml-2" />
                      </Link>
                    </Button>
                    <Button variant="outline" size="icon">
                      <Share2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </div>
          </Card>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-semibold mb-8 text-foreground">Latest Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.slice(1).map((post) => (
              <Card key={post.id} className="overflow-hidden hover:shadow-elegant transition-all duration-300 group">
                <div className="relative overflow-hidden">
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <Badge className="absolute top-4 left-4 bg-primary">{post.category}</Badge>
                </div>
                <CardHeader className="pb-2">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {post.date}
                    </div>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-muted-foreground text-sm mb-4">{post.excerpt}</p>
                  <div className="flex flex-wrap gap-1 mb-4">
                    {post.tags.slice(0, 2).map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>
                    ))}
                  </div>
                  <div className="flex items-center justify-between">
                    <Button variant="ghost" size="sm" asChild>
                      <Link to={`/blog/${post.id}`}>
                        Read More <ArrowRight className="h-3 w-3 ml-1" />
                      </Link>
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Share2 className="h-3 w-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-gradient-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-semibold mb-4 text-primary-foreground">
            Stay Updated with Power Insights
          </h2>
          <p className="text-xl mb-8 text-primary-foreground/90">
            Subscribe to our newsletter for the latest articles, maintenance tips, and industry updates.
          </p>
          <div className="max-w-md mx-auto flex gap-4">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-1 px-4 py-2 rounded-lg border-0 bg-primary-foreground text-foreground placeholder:text-muted-foreground"
            />
            <Button variant="secondary">Subscribe</Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;