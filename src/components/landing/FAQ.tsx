import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  { q: "How does Khetlink ensure produce is fresh?", a: "Every batch is harvested within 24 hours of dispatch and inspected by our verification team. You'll see the harvest timestamp and a freshness rating on each listing." },
  { q: "Do I need a smartphone to be a farmer on Khetlink?", a: "A basic smartphone with WhatsApp is enough. Our field officers help with onboarding and listings in your local language." },
  { q: "How do neighborhood WhatsApp groups work?", a: "We create a group for your apartment or locality. You'll get the daily produce list, place orders by replying, and receive dispatch and delivery updates in real time." },
  { q: "What are the delivery charges?", a: "Bulk group orders above ₹500 ship free. Individual orders have a small ₹29 logistics fee that goes directly to our delivery partners." },
  { q: "How quickly are farmers paid?", a: "Payments are released to the farmer's bank account on the same evening of successful delivery — no waiting cycles." },
];

export const FAQ = () => (
  <section id="faq" className="py-24 md:py-32">
    <div className="container max-w-3xl">
      <div className="mb-12 text-center">
        <span className="text-sm font-semibold text-primary uppercase tracking-widest">FAQ</span>
        <h2 className="mt-3 text-4xl md:text-5xl font-bold leading-tight">
          Questions, answered honestly.
        </h2>
      </div>

      <Accordion type="single" collapsible className="space-y-3">
        {faqs.map((f, i) => (
          <AccordionItem
            key={f.q}
            value={`item-${i}`}
            className="rounded-2xl border border-border bg-card px-6 shadow-card"
          >
            <AccordionTrigger className="text-left font-semibold text-base hover:no-underline py-5">
              {f.q}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
              {f.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </section>
);
