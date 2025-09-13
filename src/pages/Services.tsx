import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Zap, Calendar, Wrench, Truck, Clock, Shield } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import generatorsCollection from "@/assets/generators-collection.jpg";

const Services = () => {
  const { t } = useLanguage();

  const generatorCategories = [
  {
    kva: "5–20 KVA",
    title: "Small Events & Offices",
    description: "Best for small events, offices, homes, and aqua culture needs.",
    features: ["Silent & open DG options", "Compact & portable", "Fuel efficient", "Easy transport"],
    rentalRates: { daily: "₹1,500", weekly: "₹4,000", monthly: "₹16,000" }
  },
  {
    kva: "25–40 KVA",
    title: "Medium Events & Retail",
    description: "Reliable for medium-sized events, retail stores, and small businesses.",
    features: ["Weather resistant", "Quick setup", "Remote monitoring", "Stable output"],
    rentalRates: { daily: "₹2,000", weekly: "₹4,500", monthly: "₹18,000" }
  },
  {
    kva: "50–100 KVA",
    title: "Large Commercial",
    description: "Great for factories, commercial complexes, and big gatherings.",
    features: ["High capacity", "Auto-start capability", "Load management", "Durable build"],
    rentalRates: { daily: "₹2,300", weekly: "₹5,000", monthly: "₹20,000" }
  },
  {
    kva: "75–125 KVA",
    title: "Industrial Operations",
    description: "Heavy-duty DGs for industrial facilities, construction, and major events.",
    features: ["Maximum power output", "Continuous operation", "Silent & open options", "Custom solutions"],
    rentalRates: { daily: "₹3,000", weekly: "₹7,000", monthly: "₹25,000" }
  }
];


  const whyRentBenefits = [
    "No large upfront investment required",
    "Professional maintenance included",
    "Latest technology and efficiency",
    "Flexible rental periods",
    "24/7 technical support",
    "Quick delivery and setup"
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-subtle py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="hero-text text-4xl md:text-5xl mb-6 text-foreground">
            Generator Rental Services
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Comprehensive power solutions with flexible rental plans. From 5 KVA to 125 KVA, 
            we have the right generator for your specific needs.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Badge variant="secondary" className="px-4 py-2 text-sm">Daily Rentals</Badge>
            <Badge variant="secondary" className="px-4 py-2 text-sm">Weekly Plans</Badge>
            <Badge variant="secondary" className="px-4 py-2 text-sm">Monthly Contracts</Badge>
            <Badge variant="secondary" className="px-4 py-2 text-sm">24/7 Support</Badge>
          </div>
        </div>
      </section>

      {/* Generator Categories */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-semibold text-center mb-12 text-foreground">Our Generator Fleet</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {generatorCategories.map((category, index) => (
              <Card key={index} className="hover:shadow-elegant transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-2xl text-foreground">{category.kva}</CardTitle>
                    <div className="bg-accent/20 rounded-full p-3">
                      <Zap className="h-6 w-6 text-accent-foreground" />
                    </div>
                  </div>
                  <h3 className="text-lg font-medium text-primary">{category.title}</h3>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">{category.description}</p>
                  
                  <div>
                    <h4 className="font-medium mb-2 text-foreground">Key Features:</h4>
                    <ul className="grid grid-cols-2 gap-1 text-sm text-muted-foreground">
                      {category.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start">
                          <span className="text-primary mr-2">•</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-muted rounded-lg p-4">
                    <h4 className="font-medium mb-2 text-foreground">Rental Rates:</h4>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <div className="font-medium text-foreground">Daily</div>
                        <div className="text-primary">{category.rentalRates.daily}</div>
                      </div>
                      <div>
                        <div className="font-medium text-foreground">Weekly</div>
                        <div className="text-primary">{category.rentalRates.weekly}</div>
                      </div>
                      <div>
                        <div className="font-medium text-foreground">Monthly</div>
                        <div className="text-primary">{category.rentalRates.monthly}</div>
                      </div>
                    </div>
                  </div>

                  <Button variant="default" className="w-full">
                    Get Quote for {category.kva}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Service Image */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <div className="rounded-xl overflow-hidden shadow-card max-w-4xl mx-auto">
            <img 
              src={generatorsCollection} 
              alt="Professional generator collection showing various KVA capacities"
              className="w-full h-64 md:h-96 object-cover"
            />
          </div>
        </div>
      </section>

      {/* Why Rent Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-semibold mb-6 text-foreground">Why Rent Instead of Buy?</h2>
              <p className="text-muted-foreground mb-6">
                Generator rental offers numerous advantages over purchasing, especially for temporary 
                power needs, events, and businesses looking for cost-effective solutions.
              </p>
              <ul className="space-y-3">
                {whyRentBenefits.map((benefit, index) => (
                  <li key={index} className="flex items-start">
                    <div className="bg-primary/20 rounded-full p-1 mr-3 mt-1">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                    </div>
                    <span className="text-muted-foreground">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <Calendar className="h-6 w-6 text-primary mr-3" />
                    <h3 className="text-lg font-semibold text-foreground">Flexible Terms</h3>
                  </div>
                  <p className="text-muted-foreground">Choose from daily, weekly, or monthly rental plans that fit your project timeline and budget.</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <Wrench className="h-6 w-6 text-primary mr-3" />
                    <h3 className="text-lg font-semibold text-foreground">Maintenance Included</h3>
                  </div>
                  <p className="text-muted-foreground">All maintenance, repairs, and technical support are included in your rental agreement.</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <Truck className="h-6 w-6 text-primary mr-3" />
                    <h3 className="text-lg font-semibold text-foreground">Delivery & Setup</h3>
                  </div>
                  <p className="text-muted-foreground">Professional delivery, installation, and pickup services are part of every rental.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-16 bg-gradient-subtle">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-semibold text-center mb-12 text-foreground">Additional Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-primary/10 rounded-full p-6 w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                <Clock className="h-10 w-10 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-foreground">Emergency Response</h3>
              <p className="text-muted-foreground">
                24/7 emergency generator deployment for urgent power requirements and outages.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-primary/10 rounded-full p-6 w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                <Wrench className="h-10 w-10 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-foreground">Maintenance Services</h3>
              <p className="text-muted-foreground">
                Comprehensive maintenance and repair services for all generator brands and models.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-primary/10 rounded-full p-6 w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                <Shield className="h-10 w-10 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-foreground">Power Consultancy</h3>
              <p className="text-muted-foreground">
                Expert consultation on power requirements, load analysis, and optimal generator selection.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-semibold mb-4 text-primary-foreground">
            Need a Custom Solution?
          </h2>
          <p className="text-xl mb-8 text-primary-foreground/90">
            Our experts will help you find the perfect generator for your specific requirements.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="secondary" size="lg">
              Get Custom Quote
            </Button>
            <Button variant="outline" size="lg" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
              Call Now: {t('company.phone')}
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;