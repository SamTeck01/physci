import { Lock, FileText, AudioLines, Users } from "lucide-react";

const PrivacySection = () => {
  return (
    <section className="py-24 px-6 bg-muted/40">
      <div className="container max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-6 leading-tight">
          We value academic integrity and ensure a spam-free environment
        </h2>
        <p className="text-muted-foreground leading-relaxed text-base max-w-2xl mx-auto">
          Every material uploaded to PhySci Hub goes through our Smart Duplicate Prevention system and moderator review queue to ensure high quality. Your study data and interactions with Buhari AI remain private to you.
        </p>

        {/* Privacy illustration */}
        <div className="mt-16 relative w-64 h-64 mx-auto">
          {/* Decorative circles */}
          <div className="absolute inset-0 rounded-full border-2 border-dashed border-muted-foreground/15 animate-spin" style={{ animationDuration: '30s' }} />
          <div className="absolute inset-6 rounded-full border border-muted-foreground/10" />
          
          {/* Center lock */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
              <Lock className="w-7 h-7 text-muted-foreground" strokeWidth={1.5} />
            </div>
          </div>
          
          {/* Orbiting icons */}
          <div className="absolute top-2 right-8">
            <FileText className="w-5 h-5 text-muted-foreground/60" strokeWidth={1.5} />
          </div>
          <div className="absolute bottom-12 left-4">
            <AudioLines className="w-5 h-5 text-muted-foreground/60" strokeWidth={1.5} />
          </div>
          <div className="absolute bottom-8 right-12">
            <Users className="w-5 h-5 text-muted-foreground/60" strokeWidth={1.5} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default PrivacySection;
