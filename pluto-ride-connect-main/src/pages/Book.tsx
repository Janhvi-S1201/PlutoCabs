import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { MapPin, Calendar, Clock, Car, Users } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Book = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    pickup: "",
    dropoff: "",
    date: "",
    time: "",
    passengers: "1",
    carType: "",
  });

  const carTypes = [
    { id: "economy", name: "Economy", price: "$10-15", seats: "4 seats" },
    { id: "comfort", name: "Comfort", price: "$15-20", seats: "4 seats" },
    { id: "premium", name: "Premium", price: "$25-35", seats: "4 seats" },
    { id: "xl", name: "XL", price: "$20-30", seats: "6 seats" },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Booking Submitted!",
      description: "We're finding the best driver for you. You'll receive a confirmation shortly.",
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <h1 className="text-3xl md:text-4xl font-bold mb-4">Book Your Ride</h1>
              <p className="text-muted-foreground">
                Enter your details below and we'll connect you with a nearby driver.
              </p>
            </div>

            <Card className="shadow-medium">
              <CardHeader>
                <CardTitle>Ride Details</CardTitle>
                <CardDescription>Tell us where you're going and when</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Location Fields */}
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="pickup" className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-primary" />
                        Pickup Location
                      </Label>
                      <Input
                        id="pickup"
                        placeholder="Enter pickup address"
                        value={formData.pickup}
                        onChange={(e) => setFormData({ ...formData, pickup: e.target.value })}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="dropoff" className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-accent" />
                        Dropoff Location
                      </Label>
                      <Input
                        id="dropoff"
                        placeholder="Enter destination address"
                        value={formData.dropoff}
                        onChange={(e) => setFormData({ ...formData, dropoff: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  {/* Date and Time */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="date" className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        Date
                      </Label>
                      <Input
                        id="date"
                        type="date"
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="time" className="flex items-center gap-2">
                        <Clock className="h-4 w-4" />
                        Time
                      </Label>
                      <Input
                        id="time"
                        type="time"
                        value={formData.time}
                        onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  {/* Passengers and Car Type */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="passengers" className="flex items-center gap-2">
                        <Users className="h-4 w-4" />
                        Number of Passengers
                      </Label>
                      <Select
                        value={formData.passengers}
                        onValueChange={(value) => setFormData({ ...formData, passengers: value })}
                      >
                        <SelectTrigger id="passengers">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {[1, 2, 3, 4, 5, 6].map((num) => (
                            <SelectItem key={num} value={num.toString()}>
                              {num} {num === 1 ? "passenger" : "passengers"}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="carType" className="flex items-center gap-2">
                        <Car className="h-4 w-4" />
                        Car Type
                      </Label>
                      <Select
                        value={formData.carType}
                        onValueChange={(value) => setFormData({ ...formData, carType: value })}
                        required
                      >
                        <SelectTrigger id="carType">
                          <SelectValue placeholder="Select car type" />
                        </SelectTrigger>
                        <SelectContent>
                          {carTypes.map((type) => (
                            <SelectItem key={type.id} value={type.id}>
                              {type.name} - {type.price} ({type.seats})
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Car Types Display */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
                    {carTypes.map((type) => (
                      <Card
                        key={type.id}
                        className={`cursor-pointer transition-all ${
                          formData.carType === type.id
                            ? "border-2 border-primary shadow-medium"
                            : "border hover:border-primary/50"
                        }`}
                        onClick={() => setFormData({ ...formData, carType: type.id })}
                      >
                        <CardContent className="pt-6 text-center space-y-2">
                          <Car className="h-8 w-8 mx-auto text-primary" />
                          <div className="font-semibold">{type.name}</div>
                          <div className="text-sm text-muted-foreground">{type.price}</div>
                          <div className="text-xs text-muted-foreground">{type.seats}</div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  <Button type="submit" className="w-full bg-gradient-hero shadow-medium hover:shadow-large transition-all">
                    Confirm Booking
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Book;
