import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What types of equipment can I store at Paddock Parking?",
    answer: "We accommodate a wide variety of equipment including heavy machinery (excavators, bulldozers, cranes), commercial vehicles (semi-trucks, box trucks, vans), trailers, shipping containers, RVs, construction equipment, and more. If you have specific storage needs, contact us to discuss your requirements.",
  },
  {
    question: "What security measures do you have in place?",
    answer: "Our facilities feature comprehensive security including 24/7 video surveillance with live camera access, automated gate entry with personal access codes, commercial-grade barbwire fencing around the entire perimeter, bright security lighting, and regular security patrols.",
  },
  {
    question: "What are your access hours?",
    answer: "We provide 24/7 access to all tenants. Your personal access code allows you to enter and exit the facility at any time, day or night. This is perfect for businesses that operate outside of regular business hours.",
  },
  {
    question: "What are your lease terms and pricing?",
    answer: "We offer flexible lease terms including month-to-month and long-term options. Pricing varies based on the size of space needed and lease duration. Contact us for a personalized quote based on your specific storage requirements.",
  },
  {
    question: "Do you have multiple locations?",
    answer: "Yes! We have three convenient locations across the Phoenix Valley: 6060 W Washington St, 325 S 31st Ave, and 2005 E Elwood St. All locations offer the same high level of security and amenities.",
  },
  {
    question: "Can I access my equipment at any time?",
    answer: "Absolutely! All tenants receive a personal access code for the automated gate system, allowing 24/7 access to your stored equipment. You can also view your space remotely through our live camera system.",
  },
  {
    question: "Is there an on-site manager or contact person?",
    answer: "Yes, we have a dedicated management team available during business hours and a 24/7 support line for emergencies. You can reach us anytime at 602-922-3737 or email info@paddockparking.com.",
  },
  {
    question: "What if I need to change my space size?",
    answer: "We understand that business needs change. If you need more or less space, contact us and we'll work with you to find a solution that fits your current requirements. Our flexible lease terms make adjustments easy.",
  },
];

const FAQ = () => {
  return (
    <section className="section-padding bg-secondary">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-medium mb-4">
              FAQ
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
              Frequently Asked <span className="text-accent">Questions</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Get answers to common questions about our storage facilities and services.
            </p>
          </div>

          {/* FAQ Accordion */}
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-border">
                <AccordionTrigger className="text-left text-foreground hover:text-accent font-heading font-semibold py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-6 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
