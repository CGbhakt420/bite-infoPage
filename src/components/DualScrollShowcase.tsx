import { motion } from "framer-motion";
import { ScanLine, ShoppingCart, Monitor, Bell, UtensilsCrossed } from "lucide-react";

const workflow = [
  {
    icon: ScanLine,
    step: "01",
    title: "Scan QR Code",
    description: "Guest scans the table QR code with their phone. No app download, instant digital menu.",
  },
  {
    icon: ShoppingCart,
    step: "02",
    title: "Place Order",
    description: "Browse, customize, and submit the order — all from the guest's device. Payment included.",
  },
  {
    icon: Monitor,
    step: "03",
    title: "Kitchen Screen",
    description: "Order appears instantly on the Kitchen Display System. Staff see mods, priority, and timing.",
  },
  {
    icon: Bell,
    step: "04",
    title: "Status & Alerts",
    description: "Real-time order status tracking. Guests and waiters get notified when food is ready.",
  },
  {
    icon: UtensilsCrossed,
    step: "05",
    title: "Food to Table",
    description: "Dishes land on the table faster. Higher turnover, happier guests, more revenue.",
  },
];

const DualScrollShowcase = () => {
  return (
    <section id="workflow" className="py-32 md:py-40 px-6 overflow-hidden scroll-mt-20">
      <div className="max-w-7xl mx-auto w-full">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-bold mb-6 tracking-tighter"
        >
          From scan to serve<span className="text-accent">.</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-muted-foreground font-mono text-sm mb-20 max-w-lg"
        >
          The complete workflow — no bottlenecks, no mistakes, no waiting.
        </motion.p>

        {/* Timeline */}
        <div className="relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-16 left-0 right-0 h-[2px] bg-foreground/10 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {workflow.map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.5 }}
                whileHover={{
                  y: -8,
                  transition: { duration: 0.2 },
                }}
                className="relative z-10 group cursor-pointer"
              >
                {/* Step circle */}
                <div className="w-12 h-12 border-2 border-foreground bg-card flex items-center justify-center mb-6 mx-auto md:mx-0 group-hover:bg-accent group-hover:border-accent transition-colors duration-200">
                  <item.icon
                    size={20}
                    strokeWidth={2}
                    className="transition-colors duration-200 group-hover:text-accent-foreground"
                  />
                </div>

                {/* Content */}
                <span className="block font-mono text-xs text-muted-foreground mb-2 text-center md:text-left group-hover:text-accent transition-colors duration-200">
                  {item.step}
                </span>
                <h3 className="text-base font-bold uppercase mb-2 tracking-wide text-center md:text-left group-hover:text-accent transition-colors duration-200">
                  {item.title}
                </h3>
                <p className="text-muted-foreground font-mono text-xs leading-relaxed text-center md:text-left">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DualScrollShowcase;
