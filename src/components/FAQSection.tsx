import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "What makes PhySci Hub different from WhatsApp groups?",
    a: "PhySci Hub provides a centralized, deduplicated repository for your exact department and level, complete with built-in AI study tools. No more scrolling through endless chat messages to find files.",
  },
  {
    q: "Who is Buhari?",
    a: "Buhari is your inbuilt AI Study Assistant. It can read your lecture notes and automatically generate summaries, flashcards, and quizzes to help you learn faster and test your knowledge.",
  },
  {
    q: "How does the duplicate-prevention system work?",
    a: "When a student uploads a new material, our backend hashes the file. If that exact file exists in the faculty's database, the upload is rejected. If it's new, it goes to moderators for approval.",
  },
  {
    q: "Can I download the materials to read offline?",
    a: "Yes! While we offer an enhanced reading experience directly on the website with AI integrations, you can also download the PDFs for offline study.",
  },
  {
    q: "Is PhySci Hub free to use?",
    a: "Yes, this platform is built entirely for the Faculty of Physical Sciences students to ensure everyone has access to quality educational tools.",
  },
];

const FAQSection = () => {
  return (
    <section className="py-20 px-6" id="faq">
      <div className="container max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-2 text-left">
          Got questions?
        </h2>
        <p className="text-muted-foreground mb-10 text-left">Here are some answers regarding PhySci Hub.</p>
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, i) => (
            <AccordionItem key={i} value={`faq-${i}`} className="border-border/50">
              <AccordionTrigger className="text-left text-[15px] font-medium hover:no-underline py-5 text-[#0A4D9C]">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed text-[15px] pb-5">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FAQSection;
