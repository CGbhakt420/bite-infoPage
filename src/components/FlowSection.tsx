import { motion } from "framer-motion";
import { ScanLine, ShoppingCart, UtensilsCrossed } from "lucide-react";

const steps = [
  {
    icon: ScanLine,
    title: "Scan",
    description: "Guest scans the QR code at the table. No app download. No friction.",
  },
  {
    icon: ShoppingCart,
    title: "Order",
    description: "Browse the digital menu, customize items, and pay — all from their phone.",
  },
  {
    icon: UtensilsCrossed,
    title: "Serve",
    description: "Kitchen gets the order instantly. Food hits the table faster. Everyone wins.",
  },
];

const FlowSection = () => {
  return (
    <section className="py-32 md:py-40 px-6">
      <div className="max-w-7xl mx-auto w-full">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-bold mb-20 tracking-tighter"
        >
          How it works<span className="text-accent">.</span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              whileHover={{
                y: -6,
                transition: { duration: 0.2, ease: "easeOut" },
              }}
              className="brutal-card p-8 md:p-10 group cursor-pointer hover:border-accent hover:shadow-brutal-accent transition-colors duration-200"
            >
              <div className="flex items-center gap-4 mb-6">
                <span className="text-5xl font-bold font-mono text-muted-foreground group-hover:text-accent transition-colors duration-200">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <step.icon size={32} strokeWidth={2} className="group-hover:text-accent transition-colors duration-200" />
              </div>
              <h3 className="text-2xl font-bold uppercase mb-3 group-hover:text-accent transition-colors duration-200">{step.title}</h3>
              <p className="text-muted-foreground font-mono text-sm leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FlowSection;
