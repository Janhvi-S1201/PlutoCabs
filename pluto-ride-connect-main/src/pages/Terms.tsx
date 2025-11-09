import { Card, CardContent } from "@/components/ui/card";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Terms = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl md:text-4xl font-bold mb-8">Terms of Service</h1>
            
            <Card className="shadow-medium">
              <CardContent className="pt-6 prose prose-sm max-w-none">
                <p className="text-muted-foreground mb-6">
                  Last updated: November 8, 2025
                </p>

                <section className="mb-8">
                  <h2 className="text-2xl font-semibold mb-4">1. Agreement to Terms</h2>
                  <p className="text-muted-foreground">
                    By accessing and using PlutoCabs services, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing our services.
                  </p>
                </section>

                <section className="mb-8">
                  <h2 className="text-2xl font-semibold mb-4">2. Service Description</h2>
                  <p className="text-muted-foreground mb-4">
                    PlutoCabs provides a technology platform connecting riders with independent drivers for transportation services. We do not provide transportation services directly but facilitate connections between users and drivers.
                  </p>
                  <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                    <li>Ride booking and scheduling</li>
                    <li>Payment processing</li>
                    <li>Customer support</li>
                    <li>Driver verification and screening</li>
                  </ul>
                </section>

                <section className="mb-8">
                  <h2 className="text-2xl font-semibold mb-4">3. User Accounts</h2>
                  <p className="text-muted-foreground mb-4">
                    To use our services, you must create an account. You agree to:
                  </p>
                  <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                    <li>Provide accurate and complete information</li>
                    <li>Maintain the security of your account credentials</li>
                    <li>Accept responsibility for all activities under your account</li>
                    <li>Notify us immediately of any unauthorized access</li>
                  </ul>
                </section>

                <section className="mb-8">
                  <h2 className="text-2xl font-semibold mb-4">4. Booking and Payments</h2>
                  <p className="text-muted-foreground mb-4">
                    When you book a ride through PlutoCabs:
                  </p>
                  <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                    <li>You agree to pay all applicable fares, fees, and charges</li>
                    <li>Fares are calculated based on distance, time, and car type</li>
                    <li>A booking fee of $2.99 applies to all rides</li>
                    <li>Payment is processed automatically through your selected payment method</li>
                    <li>You may be charged additional fees for wait time, cancellations, or special requests</li>
                  </ul>
                </section>

                <section className="mb-8">
                  <h2 className="text-2xl font-semibold mb-4">5. Cancellation Policy</h2>
                  <p className="text-muted-foreground">
                    Free cancellation is available up to 5 minutes after booking confirmation. Cancellations made after this period will incur a $5 cancellation fee. Drivers may also cancel rides in certain circumstances.
                  </p>
                </section>

                <section className="mb-8">
                  <h2 className="text-2xl font-semibold mb-4">6. User Conduct</h2>
                  <p className="text-muted-foreground mb-4">
                    Users agree not to:
                  </p>
                  <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                    <li>Harass, threaten, or harm drivers or other users</li>
                    <li>Damage vehicles or property</li>
                    <li>Use the service for illegal activities</li>
                    <li>Provide false information or impersonate others</li>
                    <li>Interfere with the proper functioning of the platform</li>
                  </ul>
                </section>

                <section className="mb-8">
                  <h2 className="text-2xl font-semibold mb-4">7. Driver Terms</h2>
                  <p className="text-muted-foreground mb-4">
                    Drivers using the PlutoCabs platform agree to:
                  </p>
                  <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                    <li>Maintain valid licenses, insurance, and vehicle registration</li>
                    <li>Pass background checks and vehicle inspections</li>
                    <li>Provide professional and courteous service</li>
                    <li>Comply with all applicable traffic laws and regulations</li>
                    <li>Maintain their vehicles in safe operating condition</li>
                  </ul>
                </section>

                <section className="mb-8">
                  <h2 className="text-2xl font-semibold mb-4">8. Limitation of Liability</h2>
                  <p className="text-muted-foreground">
                    PlutoCabs is not liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of the service. Our total liability shall not exceed the amount paid by you for the specific ride giving rise to the claim.
                  </p>
                </section>

                <section className="mb-8">
                  <h2 className="text-2xl font-semibold mb-4">9. Dispute Resolution</h2>
                  <p className="text-muted-foreground">
                    Any disputes arising from these terms will be resolved through binding arbitration in accordance with the rules of the American Arbitration Association. You waive any right to participate in class action lawsuits.
                  </p>
                </section>

                <section className="mb-8">
                  <h2 className="text-2xl font-semibold mb-4">10. Modifications to Terms</h2>
                  <p className="text-muted-foreground">
                    We reserve the right to modify these terms at any time. Continued use of the service after changes constitutes acceptance of the modified terms. We will notify users of significant changes via email or in-app notifications.
                  </p>
                </section>

                <section className="mb-8">
                  <h2 className="text-2xl font-semibold mb-4">11. Termination</h2>
                  <p className="text-muted-foreground">
                    We may suspend or terminate your account at any time for violation of these terms, fraudulent activity, or any conduct we deem harmful to the platform or other users.
                  </p>
                </section>

                <section className="mb-8">
                  <h2 className="text-2xl font-semibold mb-4">12. Contact Information</h2>
                  <p className="text-muted-foreground">
                    For questions about these Terms of Service, please contact us at:
                  </p>
                  <div className="mt-4 text-muted-foreground">
                    <p>Email: legal@plutocabs.com</p>
                    <p>Phone: +1 (555) 123-4567</p>
                    <p>Address: 123 Business Ave, Suite 100, San Francisco, CA 94105</p>
                  </div>
                </section>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Terms;
