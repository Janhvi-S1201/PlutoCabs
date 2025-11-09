import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const FAQ = () => {
  const faqs = [
    {
      question: "How do I book a ride?",
      answer: "Booking a ride is simple! Just click the 'Book a Ride' button, enter your pickup and dropoff locations, select your preferred car type, choose your date and time, and confirm your booking. You'll receive instant confirmation and driver details.",
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards (Visa, Mastercard, American Express), debit cards, and digital wallets like Apple Pay and Google Pay. Payment is processed securely through our platform.",
    },
    {
      question: "Can I cancel or modify my booking?",
      answer: "Yes! You can cancel or modify your booking for free up to 5 minutes after confirmation. After that, a $5 cancellation fee applies. To cancel, go to your account dashboard and select the ride you wish to modify.",
    },
    {
      question: "Are your drivers verified?",
      answer: "Absolutely! All our drivers undergo thorough background checks, verification of driving licenses, and vehicle inspections. We prioritize your safety and ensure only qualified drivers join our platform.",
    },
    {
      question: "How is the fare calculated?",
      answer: "Fares are calculated based on the base fare for your selected car type, plus the distance traveled (per mile rate) and time spent. There are no surge pricing surprises - you'll see the estimated fare before you book.",
    },
    {
      question: "Do you operate 24/7?",
      answer: "Yes! PlutoCabs operates 24 hours a day, 7 days a week. Whether you need an early morning airport ride or a late-night pickup, we've got you covered.",
    },
    {
      question: "What if I leave something in the cab?",
      answer: "Contact our support team immediately with your ride details. We'll connect you with your driver to arrange the return of your lost item. You can reach us at support@plutocabs.com or call +1 (555) 123-4567.",
    },
    {
      question: "Can I request a specific driver?",
      answer: "Currently, we don't offer driver selection, but we match you with the nearest available driver who meets your requirements. However, if you've had a great experience with a driver, you can leave them a 5-star rating!",
    },
    {
      question: "Is there a minimum fare?",
      answer: "Yes, there's a minimum fare of $10 for all rides to ensure service sustainability. This covers the base fare and initial distance. Longer rides are charged according to the distance and car type.",
    },
    {
      question: "How do I become a driver?",
      answer: "To become a PlutoCabs driver, visit our 'Drive with Us' page and fill out the application form. You'll need a valid driver's license, vehicle insurance, a car in good condition (2010 or newer), and to pass a background check. We'll guide you through the process!",
    },
    {
      question: "Can I book a ride for someone else?",
      answer: "Yes! When booking, you can enter a different phone number for the rider. Just make sure to provide accurate pickup details and communicate with the person you're booking for.",
    },
    {
      question: "What happens if my driver is late?",
      answer: "We strive for punctuality! However, if your driver is running late, you'll receive real-time updates via the app. If they're more than 15 minutes late, you can cancel without penalty. Contact support if you need immediate assistance.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 py-12">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Find answers to common questions about PlutoCabs services, booking, payments, and more.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <Card className="shadow-medium">
              <CardContent className="pt-6">
                <Accordion type="single" collapsible className="w-full">
                  {faqs.map((faq, index) => (
                    <AccordionItem key={index} value={`item-${index}`}>
                      <AccordionTrigger className="text-left font-semibold">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>

            <div className="mt-12 text-center">
              <p className="text-muted-foreground mb-4">
                Still have questions? Our support team is here to help!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="/contact" className="text-primary hover:underline font-medium">
                  Contact Support
                </a>
                <span className="hidden sm:block text-muted-foreground">•</span>
                <a href="mailto:support@plutocabs.com" className="text-primary hover:underline font-medium">
                  support@plutocabs.com
                </a>
                <span className="hidden sm:block text-muted-foreground">•</span>
                <a href="tel:+15551234567" className="text-primary hover:underline font-medium">
                  +1 (555) 123-4567
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default FAQ;
