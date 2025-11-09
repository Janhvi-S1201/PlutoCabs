import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Check, Car } from "lucide-react";
import { Link } from "react-router-dom";

const Pricing = () => {
  const plans = [
    {
      name: "Economy",
      description: "Perfect for budget-conscious travelers",
      basePrice: "$10",
      perMile: "$1.50",
      features: [
        "Standard sedan",
        "4 passengers",
        "Air conditioning",
        "GPS tracking",
        "24/7 support",
      ],
    },
    {
      name: "Comfort",
      description: "Extra space and comfort for your journey",
      basePrice: "$15",
      perMile: "$2.00",
      features: [
        "Premium sedan",
        "4 passengers",
        "Leather seats",
        "Premium sound system",
        "Complimentary water",
        "GPS tracking",
        "Priority support",
      ],
      popular: true,
    },
    {
      name: "Premium",
      description: "Luxury ride for special occasions",
      basePrice: "$25",
      perMile: "$3.00",
      features: [
        "Luxury vehicle",
        "4 passengers",
        "Executive comfort",
        "Premium amenities",
        "Complimentary beverages",
        "Wi-Fi available",
        "VIP support",
      ],
    },
    {
      name: "XL",
      description: "More space for groups and luggage",
      basePrice: "$20",
      perMile: "$2.50",
      features: [
        "SUV or minivan",
        "6 passengers",
        "Extra luggage space",
        "Air conditioning",
        "GPS tracking",
        "24/7 support",
      ],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 py-12">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">Transparent Pricing</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              No hidden fees. No surge pricing surprises. Know exactly what you'll pay before you book.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {plans.map((plan, index) => (
              <Card
                key={index}
                className={`relative ${
                  plan.popular
                    ? "border-2 border-primary shadow-large"
                    : "shadow-soft hover:shadow-medium"
                } transition-all`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-accent text-accent-foreground text-xs font-bold px-3 py-1 rounded-full">
                      MOST POPULAR
                    </span>
                  </div>
                )}
                <CardHeader>
                  <div className="w-12 h-12 rounded-full bg-gradient-hero flex items-center justify-center mb-4">
                    <Car className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <CardTitle>{plan.name}</CardTitle>
                  <CardDescription>{plan.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="text-3xl font-bold">{plan.basePrice}</div>
                    <div className="text-sm text-muted-foreground">Base fare + {plan.perMile}/mile</div>
                  </div>
                  <ul className="space-y-2">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link to="/book" className="block">
                    <Button
                      className={`w-full ${
                        plan.popular ? "bg-gradient-hero" : ""
                      }`}
                      variant={plan.popular ? "default" : "outline"}
                    >
                      Select {plan.name}
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Additional Pricing Info */}
          <Card className="shadow-medium">
            <CardHeader>
              <CardTitle>Additional Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold mb-2">Booking Fee</h3>
                  <p className="text-sm text-muted-foreground">
                    A small $2.99 booking fee applies to all rides to cover platform costs and payment processing.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Cancellation Policy</h3>
                  <p className="text-sm text-muted-foreground">
                    Free cancellation up to 5 minutes after booking. $5 fee applies for later cancellations.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Wait Time</h3>
                  <p className="text-sm text-muted-foreground">
                    First 5 minutes free. Additional wait time charged at $0.50 per minute.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Airport Pickup</h3>
                  <p className="text-sm text-muted-foreground">
                    Additional $5 airport fee applies for pickups from airport terminals.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Pricing;
