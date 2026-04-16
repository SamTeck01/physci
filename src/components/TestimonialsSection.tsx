const testimonials = [
  {
    quote: "PhySci Hub changed how I study. No more scrolling wildly through WhatsApp to find old CHM 101 notes.",
    source: "100L Chemistry Student",
    color: "bg-[#0A4D9C]",
    initial: "C",
  },
  {
    quote: "Buhari AI's flashcards are a lifesaver. I passed PHY 201 just by reviewing the AI-generated questions.",
    source: "200L Physics Student",
    color: "bg-[#008080]",
    initial: "P",
  },
  {
    quote: "The progress tracker actually forces me to read daily. It's built exactly for us.",
    source: "300L Mathematics Student",
    color: "bg-[#1E88E5]",
    initial: "M",
  },
  {
    quote: "Finally, a central system where we know the materials are verified and duplicate-free.",
    source: "Faculty Moderator",
    color: "bg-[#0D47A1]",
    initial: "F",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="py-20 overflow-hidden">
      <h2 className="text-3xl md:text-4xl font-bold text-center tracking-tight mb-12">
        What students are saying
      </h2>

      <div className="relative px-6">
        <div className="flex gap-6 animate-scroll-left w-max">
          {[...testimonials, ...testimonials].map((t, i) => (
            <div
              key={i}
              className="flex-shrink-0 w-[340px] min-h-[280px] p-8 rounded-3xl bg-muted/40 flex flex-col justify-between"
            >
              <p className="text-[15px] leading-relaxed font-medium text-foreground">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3 mt-6">
                <div className={`w-10 h-10 rounded-full ${t.color} flex items-center justify-center text-white font-bold text-sm`}>
                  {t.initial}
                </div>
                <span className="text-sm text-muted-foreground font-medium">{t.source}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
