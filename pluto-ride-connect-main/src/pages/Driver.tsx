import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { DollarSign, Calendar, Shield, TrendingUp } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Driver = () => {
  const { toast } = useToast();

  const benefits = [
    {
      icon: DollarSign,
      title: "Earn Great Money",
      description: "Competitive rates with weekly payouts. Drivers earn an average of $25-35/hour.",
    },
    {
      icon: Calendar,
      title: "Flexible Schedule",
      description: "Work when you want. Set your own hours and be your own boss.",
    },
    {
      icon: Shield,
      title: "Safety & Insurance",
      description: "Comprehensive insurance coverage and 24/7 driver support.",
    },
    {
      icon: TrendingUp,
      title: "Growth Opportunities",
      description: "Bonus programs, incentives, and opportunities to earn more.",
    },
  ];

  const requirements = [
    "Valid driver's license",
    "At least 21 years old",
    "Clean driving record",
    "Vehicle in good condition (2010 or newer)",
    "Valid vehicle insurance",
    "Background check clearance",
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Application Submitted!",
      description: "Thank you for your interest! We'll review your application and get back to you within 24-48 hours.",
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-hero py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
              Drive with PlutoCabs
            </h1>
            <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
              Join thousands of drivers earning great money on their own schedule. Start driving today!
            </p>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">Why Drive with Us?</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {benefits.map((benefit, index) => (
                <Card key={index} className="shadow-soft hover:shadow-medium transition-all">
                  <CardContent className="pt-6 text-center space-y-4">
                    <div className="mx-auto w-12 h-12 rounded-full bg-gradient-hero flex items-center justify-center">
                      <benefit.icon className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <h3 className="font-semibold text-lg">{benefit.title}</h3>
                    <p className="text-sm text-muted-foreground">{benefit.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Requirements & Application */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
              {/* Requirements */}
              <Card className="shadow-medium">
                <CardContent className="pt-6">
                  <h3 className="text-2xl font-bold mb-6">Driver Requirements</h3>
                  <ul className="space-y-3">
                    {requirements.map((req, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="text-xs font-bold text-primary">{index + 1}</span>
                        </div>
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 p-4 bg-accent/20 rounded-lg">
                    <p className="text-sm">
                      <strong>Note:</strong> All requirements must be met before you can start driving. 
                      We'll guide you through the process step by step.
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Application Form */}
              <Card className="shadow-medium">
                <CardContent className="pt-6">
                  <h3 className="text-2xl font-bold mb-6">Apply to Drive</h3>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="fullName">Full Name</Label>
                      <Input id="fullName" placeholder="John Doe" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input id="email" type="email" placeholder="john@example.com" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input id="phone" type="tel" placeholder="+1 (555) 123-4567" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="city">City</Label>
                      <Input id="city" placeholder="Enter your city" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="vehicleModel">Vehicle Make & Model</Label>
                      <Input id="vehicleModel" placeholder="e.g., Toyota Camry 2020" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="licenseNumber">Driver's License Number</Label>
                      <Input id="licenseNumber" placeholder="Enter license number" required />
                    </div>
                    <Button type="submit" className="w-full bg-gradient-hero shadow-medium hover:shadow-large transition-all">
                      Submit Application
                    </Button>
                    <p className="text-xs text-center text-muted-foreground">
                      By applying, you agree to our Terms of Service and Privacy Policy
                    </p>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold bg-gradient-hero bg-clip-text text-transparent">
                  50K+
                </div>
                <div className="text-sm text-muted-foreground mt-2">Active Drivers</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold bg-gradient-hero bg-clip-text text-transparent">
                  $30/hr
                </div>
                <div className="text-sm text-muted-foreground mt-2">Average Earnings</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold bg-gradient-hero bg-clip-text text-transparent">
                  24/7
                </div>
                <div className="text-sm text-muted-foreground mt-2">Driver Support</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold bg-gradient-hero bg-clip-text text-transparent">
                  4.9★
                </div>
                <div className="text-sm text-muted-foreground mt-2">Driver Rating</div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Driver;
