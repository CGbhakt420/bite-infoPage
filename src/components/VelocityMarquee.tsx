const VelocityMarquee = () => {
  const text = "DIGITAL DINING REIMAGINED • FASTER TURNOVER • HIGHER TIPS • FATTER MARGINS • ";
  const repeated = text.repeat(6);

  return (
    <section className="bg-foreground py-6 overflow-hidden select-none">
      <div className="flex animate-marquee whitespace-nowrap">
        <span className="text-primary-foreground text-2xl md:text-4xl font-bold uppercase tracking-widest font-mono">
          {repeated}
        </span>
        <span className="text-primary-foreground text-2xl md:text-4xl font-bold uppercase tracking-widest font-mono">
          {repeated}
        </span>
      </div>
    </section>
  );
};

export default VelocityMarquee;
