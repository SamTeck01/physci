const Footer = () => {
  return (
    <footer className="relative">
      {/* Gradient wave */}
      <div className="h-24 w-full bg-gradient-to-r from-transparent via-[#008080] to-transparent opacity-20" />
      
      <div className="py-8 px-6">
        <div className="container flex flex-col items-center justify-center gap-4 text-center">
          <p className="text-sm font-medium text-foreground">
            Built for the Faculty of Physical Sciences. An initiative by Buhari.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
