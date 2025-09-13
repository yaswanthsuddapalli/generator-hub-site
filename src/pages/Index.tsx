import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Zap, Clock, Shield, Users, Star, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import heroGenerator from "@/assets/hero-generator.jpg";

const Index = () => {
  const { t } = useLanguage();

  const benefits = [
    {
      icon: Clock,
      title: t('benefits.support'),
      description: t('benefits.supportDesc')
    },
    {
      icon: Shield,
      title: t('benefits.flexible'),
      description: t('benefits.flexibleDesc')
    },
    {
      icon: Zap,
      title: t('benefits.range'),
      description: t('benefits.rangeDesc')
    },
    {
      icon: Users,
      title: t('benefits.expert'),
      description: t('benefits.expertDesc')
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section 
        className="relative min-h-[80vh] flex items-center justify-center bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.3)), url(${heroGenerator})`
        }}
      >
        <div className="container mx-auto px-4 text-center text-white">
          <h1 className="hero-text text-5xl md:text-6xl lg:text-7xl mb-6 leading-tight">
            {t('hero.title')}
            <br />
            <span className="text-accent">{t('hero.subtitle')}</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90">
            {t('hero.description')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="default" asChild className="text-lg px-8 py-4">
              <Link to="/contact">
                {t('hero.getQuote')} <ArrowRight className="h-5 w-5 ml-2" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-foreground">
              <Link to="/services">
                {t('hero.viewServices')}
              </Link>
            </Button>
          </div>
          <div className="flex items-center justify-center gap-8 mt-12 text-sm opacity-80">
            <div className="flex items-center gap-2">
              <Star className="h-4 w-4 text-accent" />
              <span>{t('hero.customers')}</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-accent" />
              <span>{t('company.experience')}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-accent" />
              <span>{t('hero.support')}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Service Summary */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-semibold mb-4 text-foreground">
            {t('services.title')}
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-12">
            {t('services.description')}
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="bg-primary/10 rounded-full p-6 w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                <Zap className="h-10 w-10 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">{t('services.rentals')}</h3>
              <p className="text-muted-foreground">
                {t('services.range')}
              </p>
            </div>
            <div className="text-center">
              <div className="bg-primary/10 rounded-full p-6 w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                <Shield className="h-10 w-10 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">{t('services.supply')}</h3>
              <p className="text-muted-foreground">
                Complete generator supply solutions with professional maintenance and repair services.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-primary/10 rounded-full p-6 w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                <Users className="h-10 w-10 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">{t('services.consultation')}</h3>
              <p className="text-muted-foreground">
                Professional consultation on power requirements and optimal generator selection.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-semibold mb-4 text-foreground">
              Why Choose {t('company.name')}?
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Over two decades of experience delivering reliable power solutions with unmatched 
              service quality and customer satisfaction.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="text-center hover:shadow-elegant transition-all duration-300">
                <CardContent className="p-6">
                  <div className="bg-primary/10 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                    <benefit.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-foreground">{benefit.title}</h3>
                  <p className="text-muted-foreground">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-16 bg-gradient-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">25+</div>
              <div className="text-primary-foreground/80">Years Experience</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">125+</div>
              <div className="text-primary-foreground/80">Generators in Fleet</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">5000+</div>
              <div className="text-primary-foreground/80">Happy Customers</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">24/7</div>
              <div className="text-primary-foreground/80">Support Available</div>
            </div>
          </div>
        </div>
      </section>

      {/* Generator Categories Preview */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-semibold mb-4 text-foreground">
              Generator Categories
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Choose from our comprehensive range of generators designed for different 
              applications and power requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { kva: "5-15 KVA", title: "Small Events", price: "₹1,500/day" },
              { kva: "20-50 KVA", title: "Medium Commercial", price: "₹3,000/day" },
              { kva: "75-100 KVA", title: "Large Commercial", price: "₹5,500/day" },
              { kva: "125 KVA", title: "Industrial", price: "₹8,000/day" }
            ].map((category, index) => (
              <Card key={index} className="hover:shadow-elegant transition-all duration-300 group">
                <CardContent className="p-6 text-center">
                  <div className="bg-accent/20 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center group-hover:bg-accent/30 transition-colors">
                    <Zap className="h-8 w-8 text-accent-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-foreground">{category.kva}</h3>
                  <p className="text-muted-foreground mb-3">{category.title}</p>
                  <Badge variant="secondary" className="mb-4">{category.price}</Badge>
                  <Button variant="outline" size="sm" className="w-full" asChild>
                    <Link to="/services">View Details</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button size="lg" variant="default" asChild>
              <Link to="/services">
                View All Services <ArrowRight className="h-5 w-5 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-subtle">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-semibold mb-4 text-foreground">
            Ready to Power Your Project?
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Get a customized quote for your power requirements. Our experts are ready 
            to help you find the perfect generator solution.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="default" asChild>
              <Link to="/contact">
                Get Free Quote <ArrowRight className="h-5 w-5 ml-2" />
              </Link>
            </Button>
            <Button size="lg" variant="outline">
              <Phone className="h-5 w-5 mr-2" />
              Call: {t('company.phone')}
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
