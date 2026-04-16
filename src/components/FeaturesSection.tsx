import { BookOpen, ShieldCheck, TrendingUp, Bot } from "lucide-react";

const features = [
  {
    icon: BookOpen,
    title: "Centralized Material Repository",
    description:
      "Ditch the scattered WhatsApp groups. Browse and read your departmental courses and lecture notes organized strictly by course codes without needing to download anything.",
  },
  {
    icon: ShieldCheck,
    title: "Smart Duplicate Prevention",
    description:
      "Upload a material once, and our system hashes it to prevent multiple students from uploading the same PDF. Moderators ensure high-quality, verified content across the faculty.",
  },
  {
    icon: TrendingUp,
    title: "Lightweight Progress LMS",
    description:
      "Mark materials as completed, track your study streaks, and see visual progress bars to motivate you to keep reviewing your semester's lectures daily.",
  },
  {
    icon: Bot,
    title: "Buhari - The AI Study Assistant",
    description:
      "Interact with Buhari, our integrated AI tutor. Generate 3-paragraph summaries, create flashcards for quick revision, and answer 10-question quizzes based strictly on your PDF.",
  },
];

const FeaturesSection = () => {
  return (
    <section id="overview" className="py-24 px-6">
      <h2 className="text-3xl md:text-5xl font-bold text-center tracking-tight mb-16">
        Built for Academic Success
      </h2>

      <div className="container max-w-6xl space-y-16">
        {features.map((feature, i) => (
          <div
            key={feature.title}
            className={`grid grid-cols-1 lg:grid-cols-2 gap-10 items-center ${
              i % 2 === 1 ? "lg:direction-rtl" : ""
            }`}
          >
            <div className={`space-y-4 ${i % 2 === 1 ? "lg:order-2" : ""}`}>
              <feature.icon
                className="w-7 h-7 text-foreground"
                strokeWidth={1.5}
              />
              <h3 className="text-xl font-semibold">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed text-[15px]">
                {feature.description}
              </p>
            </div>
            <div className={`rounded-2xl bg-foreground aspect-[4/3] flex items-center justify-center overflow-hidden ${i % 2 === 1 ? "lg:order-1" : ""}`}>
              <div className="text-center text-background/60 space-y-2 p-8">
                <feature.icon className="w-10 h-10 text-background/40 mx-auto" strokeWidth={1.5} />
                <p className="text-background/50 font-medium text-sm">{feature.title}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturesSection;
