import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Car, Shield, Clock, DollarSign, MapPin, Star } from "lucide-react";

const Home = () => {
  const features = [
    {
      icon: Clock,
      title: "24/7 Availability",
      description: "Book a ride anytime, anywhere. We're always here for you.",
    },
    {
      icon: Shield,
      title: "Safe & Secure",
      description: "Verified drivers, GPS tracking, and in-app safety features.",
    },
    {
      icon: DollarSign,
      title: "Affordable Rates",
      description: "Transparent pricing with no hidden fees. Know before you go.",
    },
    {
      icon: MapPin,
      title: "Wide Coverage",
      description: "Serving multiple cities with expanding coverage areas.",
    },
  ];

  const stats = [
    { value: "1M+", label: "Happy Riders" },
    { value: "50K+", label: "Verified Drivers" },
    { value: "100+", label: "Cities Covered" },
    { value: "4.8★", label: "Average Rating" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-hero opacity-10"></div>
          <div className="container mx-auto px-4 py-20 md:py-32">
            <div className="max-w-3xl mx-auto text-center space-y-8">
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
                Your Trusted Ride,
                <span className="block bg-gradient-hero bg-clip-text text-transparent">
                  Anytime, Anywhere
                </span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground">
                Experience safe, reliable, and affordable cab services. Book your ride in seconds and travel with confidence.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/book">
                  <Button size="lg" className="bg-gradient-hero shadow-medium hover:shadow-large transition-all text-base">
                    <Car className="mr-2 h-5 w-5" />
                    Book a Ride Now
                  </Button>
                </Link>
                <Link to="/driver">
                  <Button size="lg" variant="outline" className="text-base">
                    Become a Driver
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="bg-muted/50 py-12">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold bg-gradient-hero bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground mt-2">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose PlutoCabs?</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                We're committed to providing the best ride experience with top-notch service and reliability.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, index) => (
                <Card key={index} className="border-2 hover:border-primary/50 transition-colors shadow-soft hover:shadow-medium">
                  <CardContent className="pt-6 text-center space-y-4">
                    <div className="mx-auto w-12 h-12 rounded-full bg-gradient-hero flex items-center justify-center">
                      <feature.icon className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <h3 className="font-semibold text-lg">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-hero">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-primary-foreground/90 text-lg mb-8 max-w-2xl mx-auto">
              Join millions of satisfied riders. Book your first ride today and experience the difference.
            </p>
            <Link to="/book">
              <Button size="lg" variant="secondary" className="text-base shadow-large">
                Book Your First Ride
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Home;
