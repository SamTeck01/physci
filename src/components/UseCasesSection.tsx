import { GraduationCap, FileCheck, MessageSquare } from "lucide-react";

const useCases = [
  {
    icon: GraduationCap,
    title: "Master Your Major",
    description:
      "Whether you're in Chemistry, Physics, or Computer Science, your dashboard adapts to your classes. Access only the materials relevant to your exact level and department.",
    cta: "Laser-focused study.",
  },
  {
    icon: FileCheck,
    title: "Test Your Knowledge",
    description:
      "Use the Buhari AI Tutor to automatically generate custom quizzes and interactive flashcards from any uploaded lecture note. Learn from empathetic explanations when you make mistakes.",
    cta: "Boost your retention.",
  },
  {
    icon: MessageSquare,
    title: "Ask Contextual Questions",
    description:
      "Need a complex science formula explained simpler? Chat with Buhari directly on the PDF reader. The AI answers using only the provided text to avoid hallucinations.",
    cta: "A tutor that's always on.",
  },
];

const UseCasesSection = () => {
  return (
    <section className="py-20 px-6">
      <h2 className="text-3xl md:text-4xl font-bold text-center tracking-tight mb-16">
        How students excel with PhySci Hub
      </h2>

      <div className="container grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl">
        {useCases.map((uc) => (
          <div key={uc.title} className="text-center md:text-left">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-foreground/5 mb-5">
              <uc.icon className="w-6 h-6 text-foreground" strokeWidth={1.5} />
            </div>
            <h3 className="text-xl font-semibold mb-3">{uc.title}</h3>
            <p className="text-muted-foreground leading-relaxed text-[15px] mb-3">
              {uc.description}
            </p>
            <p className="text-sm font-medium italic text-muted-foreground">{uc.cta}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default UseCasesSection;
