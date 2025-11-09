import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { User, MapPin, Clock, Star, CreditCard } from "lucide-react";

const Account = () => {
  // Mock data - in a real app, this would come from your backend
  const user = {
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "+1 (555) 123-4567",
    memberSince: "Jan 2024",
    totalRides: 47,
    rating: 4.9,
  };

  const recentRides = [
    {
      id: "1",
      from: "123 Main St, Downtown",
      to: "456 Oak Ave, Uptown",
      date: "Nov 6, 2025",
      time: "2:30 PM",
      fare: "$24.50",
      status: "completed",
    },
    {
      id: "2",
      from: "789 Pine Rd, Westside",
      to: "321 Elm St, Eastside",
      date: "Nov 5, 2025",
      time: "9:15 AM",
      fare: "$18.75",
      status: "completed",
    },
    {
      id: "3",
      from: "555 Broadway, Central",
      to: "888 Park Ave, North",
      date: "Nov 4, 2025",
      time: "6:45 PM",
      fare: "$32.00",
      status: "completed",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold mb-8">My Account</h1>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Profile Section */}
            <div className="lg:col-span-1 space-y-6">
              <Card className="shadow-medium">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-full bg-gradient-hero flex items-center justify-center">
                      <User className="h-8 w-8 text-primary-foreground" />
                    </div>
                    <div>
                      <CardTitle>{user.name}</CardTitle>
                      <CardDescription>Member since {user.memberSince}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="font-medium">{user.email}</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">Phone</p>
                    <p className="font-medium">{user.phone}</p>
                  </div>
                  <Button variant="outline" className="w-full">
                    Edit Profile
                  </Button>
                </CardContent>
              </Card>

              <Card className="shadow-soft">
                <CardContent className="pt-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary">{user.totalRides}</div>
                      <div className="text-xs text-muted-foreground">Total Rides</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary flex items-center justify-center gap-1">
                        {user.rating}
                        <Star className="h-4 w-4 fill-primary" />
                      </div>
                      <div className="text-xs text-muted-foreground">Your Rating</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Rides History */}
            <div className="lg:col-span-2">
              <Card className="shadow-medium">
                <CardHeader>
                  <CardTitle>Recent Rides</CardTitle>
                  <CardDescription>Your booking history and ride details</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentRides.map((ride) => (
                      <Card key={ride.id} className="border-2">
                        <CardContent className="pt-6">
                          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                            <div className="space-y-2 flex-1">
                              <div className="flex items-start gap-2">
                                <MapPin className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                                <div>
                                  <p className="font-medium">From: {ride.from}</p>
                                  <p className="font-medium">To: {ride.to}</p>
                                </div>
                              </div>
                              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                <span className="flex items-center gap-1">
                                  <Clock className="h-4 w-4" />
                                  {ride.date} at {ride.time}
                                </span>
                              </div>
                            </div>
                            <div className="flex md:flex-col items-center md:items-end gap-2">
                              <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                                {ride.status}
                              </Badge>
                              <div className="text-2xl font-bold text-primary">{ride.fare}</div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                  <Button variant="outline" className="w-full mt-4">
                    View All Rides
                  </Button>
                </CardContent>
              </Card>

              {/* Payment Methods */}
              <Card className="shadow-soft mt-6">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CreditCard className="h-5 w-5" />
                    Payment Methods
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-hero rounded flex items-center justify-center">
                          <CreditCard className="h-5 w-5 text-primary-foreground" />
                        </div>
                        <div>
                          <p className="font-medium">•••• •••• •••• 4242</p>
                          <p className="text-sm text-muted-foreground">Expires 12/25</p>
                        </div>
                      </div>
                      <Badge>Default</Badge>
                    </div>
                    <Button variant="outline" className="w-full">
                      Add Payment Method
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Account;
