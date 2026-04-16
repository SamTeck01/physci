import { Button } from "@/components/ui/button";

const HeroSection = () => {
  return (
    <section className="pt-36 pb-24 px-6 text-center">
      <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] font-bold tracking-tight leading-[1.1]">
        Master Your Courses <br />
        <span className="gradient-text text-5xl md:text-7xl lg:text-[5.5rem]">with PhySci Hub</span>
      </h1>
      <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
        The centralized learning platform for the Faculty of Physical Sciences. Access lecture materials, track your progress, and study smarter with Buhari, your AI tutor.
      </p>
      <div className="mt-10 flex flex-col items-center gap-4">
        <Button size="lg" className="rounded-full px-10 py-6 text-base font-medium bg-foreground text-background hover:bg-foreground/90">
          Start Learning
        </Button>
        <a href="#overview" className="text-sm text-muted-foreground hover:text-foreground underline underline-offset-4 transition-colors">
          Explore Features
        </a>
      </div>
    </section>
  );
};

export default HeroSection;
