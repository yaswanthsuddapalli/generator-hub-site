import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Award, Clock, Shield } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const About = () => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-subtle py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="hero-text text-4xl md:text-5xl mb-6 text-foreground">
            About {t('company.name')}
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A trusted family-owned business with over 25 years of experience in providing reliable power solutions 
            to businesses, events, and industries across Andhra Pradesh.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-semibold mb-6 text-foreground">Our Story</h2>
              <p className="text-muted-foreground mb-4">
                Founded in 1999, {t('company.name')} began as a small family business with a simple mission: 
                to provide reliable power solutions when you need them most. Over more than two decades, 
                we've grown from a local startup to a trusted regional leader in generator rentals and services.
              </p>
              <p className="text-muted-foreground mb-4">
                What started with just two generators and a pickup truck has evolved into a comprehensive 
                fleet of over 125 units, ranging from compact 5KVA units for small events to powerful 
                125KVA generators for major industrial operations.
              </p>
              <p className="text-muted-foreground">
                Today, we're proud to serve thousands of satisfied customers across Nellore and surrounding areas, 
                maintaining the same family values and personal service that founded our company.
              </p>
            </div>
            <div className="bg-card rounded-xl p-8 shadow-card">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary">25+</div>
                    <div className="text-sm text-muted-foreground">Years of Experience</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary">125+</div>
                    <div className="text-sm text-muted-foreground">Generators in Fleet</div>
                  </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">5000+</div>
                  <div className="text-sm text-muted-foreground">Happy Customers</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">24/7</div>
                  <div className="text-sm text-muted-foreground">Support Available</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card>
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold mb-4 text-foreground">Our Mission</h3>
                <p className="text-muted-foreground">
                  To provide reliable, efficient, and cost-effective power solutions that keep our 
                  customers' operations running smoothly. We are committed to delivering exceptional 
                  service, maintaining the highest safety standards, and building long-lasting 
                  relationships with our clients.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold mb-4 text-foreground">Our Vision</h3>
                <p className="text-muted-foreground">
                  To be the leading power rental company in the region, recognized for our innovation, 
                  reliability, and customer-first approach. We envision a future where power outages 
                  and energy challenges never disrupt our customers' success.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-semibold text-center mb-12 text-foreground">Why Choose Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-primary/10 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">Family Owned</h3>
              <p className="text-muted-foreground">
                Personal service and care that only a family business can provide.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-primary/10 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Award className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">Industry Leader</h3>
              <p className="text-muted-foreground">
                Nearly 30 years of experience and industry recognition.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-primary/10 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Clock className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">24/7 Support</h3>
              <p className="text-muted-foreground">
                Round-the-clock technical support and emergency services.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-primary/10 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">Reliable & Safe</h3>
              <p className="text-muted-foreground">
                Highest safety standards and well-maintained equipment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-semibold mb-4 text-primary-foreground">
            Ready to Experience the PowerGen Pro Difference?
          </h2>
          <p className="text-xl mb-8 text-primary-foreground/90">
            Join thousands of satisfied customers who trust us for their power needs.
          </p>
          <Button variant="secondary" size="lg">
            Get Your Quote Today
          </Button>
        </div>
      </section>
    </div>
  );
};

export default About;