import { Card, CardContent } from "@/components/ui/card";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Privacy = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl md:text-4xl font-bold mb-8">Privacy Policy</h1>
            
            <Card className="shadow-medium">
              <CardContent className="pt-6 prose prose-sm max-w-none">
                <p className="text-muted-foreground mb-6">
                  Last updated: November 8, 2025
                </p>

                <section className="mb-8">
                  <h2 className="text-2xl font-semibold mb-4">1. Introduction</h2>
                  <p className="text-muted-foreground">
                    PlutoCabs ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our ride-sharing platform and services.
                  </p>
                </section>

                <section className="mb-8">
                  <h2 className="text-2xl font-semibold mb-4">2. Information We Collect</h2>
                  
                  <h3 className="text-xl font-semibold mb-3 mt-6">Personal Information</h3>
                  <p className="text-muted-foreground mb-4">
                    We collect information that you provide directly to us:
                  </p>
                  <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                    <li>Name, email address, and phone number</li>
                    <li>Payment information and billing address</li>
                    <li>Profile photo (optional)</li>
                    <li>Driver's license and vehicle information (for drivers)</li>
                    <li>Communication preferences</li>
                  </ul>

                  <h3 className="text-xl font-semibold mb-3 mt-6">Location Information</h3>
                  <p className="text-muted-foreground">
                    We collect precise location data when you use our services to enable ride booking, matching with drivers, navigation, and safety features. You can control location permissions through your device settings.
                  </p>

                  <h3 className="text-xl font-semibold mb-3 mt-6">Usage Information</h3>
                  <p className="text-muted-foreground mb-4">
                    We automatically collect information about your interactions with our platform:
                  </p>
                  <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                    <li>Ride history and trip details</li>
                    <li>Device information and IP address</li>
                    <li>Browser type and operating system</li>
                    <li>App usage patterns and preferences</li>
                  </ul>
                </section>

                <section className="mb-8">
                  <h2 className="text-2xl font-semibold mb-4">3. How We Use Your Information</h2>
                  <p className="text-muted-foreground mb-4">
                    We use collected information for various purposes:
                  </p>
                  <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                    <li>Providing and improving our ride-sharing services</li>
                    <li>Processing payments and transactions</li>
                    <li>Matching riders with drivers</li>
                    <li>Customer support and communication</li>
                    <li>Safety and security features</li>
                    <li>Fraud detection and prevention</li>
                    <li>Compliance with legal obligations</li>
                    <li>Marketing and promotional communications (with consent)</li>
                    <li>Analytics and service improvement</li>
                  </ul>
                </section>

                <section className="mb-8">
                  <h2 className="text-2xl font-semibold mb-4">4. Information Sharing</h2>
                  <p className="text-muted-foreground mb-4">
                    We may share your information in the following situations:
                  </p>

                  <h3 className="text-xl font-semibold mb-3 mt-6">With Drivers</h3>
                  <p className="text-muted-foreground">
                    Riders' names, phone numbers, pickup/dropoff locations, and ratings are shared with drivers to facilitate rides.
                  </p>

                  <h3 className="text-xl font-semibold mb-3 mt-6">Service Providers</h3>
                  <p className="text-muted-foreground">
                    We share information with third-party service providers who perform services on our behalf, such as payment processing, data analytics, customer support, and marketing.
                  </p>

                  <h3 className="text-xl font-semibold mb-3 mt-6">Legal Compliance</h3>
                  <p className="text-muted-foreground">
                    We may disclose information when required by law, to protect our rights, or to comply with legal processes.
                  </p>

                  <h3 className="text-xl font-semibold mb-3 mt-6">Business Transfers</h3>
                  <p className="text-muted-foreground">
                    In the event of a merger, acquisition, or sale of assets, your information may be transferred to the acquiring entity.
                  </p>
                </section>

                <section className="mb-8">
                  <h2 className="text-2xl font-semibold mb-4">5. Data Security</h2>
                  <p className="text-muted-foreground">
                    We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.
                  </p>
                </section>

                <section className="mb-8">
                  <h2 className="text-2xl font-semibold mb-4">6. Data Retention</h2>
                  <p className="text-muted-foreground">
                    We retain your personal information for as long as necessary to provide our services, comply with legal obligations, resolve disputes, and enforce our agreements. Ride history is typically retained for 7 years for tax and regulatory compliance.
                  </p>
                </section>

                <section className="mb-8">
                  <h2 className="text-2xl font-semibold mb-4">7. Your Rights and Choices</h2>
                  <p className="text-muted-foreground mb-4">
                    You have the following rights regarding your personal information:
                  </p>
                  <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                    <li><strong>Access:</strong> Request copies of your personal information</li>
                    <li><strong>Correction:</strong> Update or correct inaccurate information</li>
                    <li><strong>Deletion:</strong> Request deletion of your personal information</li>
                    <li><strong>Opt-out:</strong> Unsubscribe from marketing communications</li>
                    <li><strong>Data Portability:</strong> Receive your data in a structured format</li>
                  </ul>
                  <p className="text-muted-foreground mt-4">
                    To exercise these rights, contact us at privacy@plutocabs.com.
                  </p>
                </section>

                <section className="mb-8">
                  <h2 className="text-2xl font-semibold mb-4">8. Cookies and Tracking</h2>
                  <p className="text-muted-foreground">
                    We use cookies and similar tracking technologies to improve user experience, analyze usage patterns, and deliver personalized content. You can control cookie preferences through your browser settings.
                  </p>
                </section>

                <section className="mb-8">
                  <h2 className="text-2xl font-semibold mb-4">9. Children's Privacy</h2>
                  <p className="text-muted-foreground">
                    Our services are not intended for individuals under 18 years of age. We do not knowingly collect personal information from children. If you believe we have collected information from a child, please contact us immediately.
                  </p>
                </section>

                <section className="mb-8">
                  <h2 className="text-2xl font-semibold mb-4">10. International Data Transfers</h2>
                  <p className="text-muted-foreground">
                    Your information may be transferred to and processed in countries other than your country of residence. We ensure appropriate safeguards are in place to protect your information in accordance with this Privacy Policy.
                  </p>
                </section>

                <section className="mb-8">
                  <h2 className="text-2xl font-semibold mb-4">11. Changes to This Policy</h2>
                  <p className="text-muted-foreground">
                    We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the "Last updated" date. Continued use of our services after changes constitutes acceptance of the updated policy.
                  </p>
                </section>

                <section className="mb-8">
                  <h2 className="text-2xl font-semibold mb-4">12. Contact Us</h2>
                  <p className="text-muted-foreground">
                    If you have questions or concerns about this Privacy Policy or our data practices, please contact us:
                  </p>
                  <div className="mt-4 text-muted-foreground">
                    <p>Email: privacy@plutocabs.com</p>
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

export default Privacy;
