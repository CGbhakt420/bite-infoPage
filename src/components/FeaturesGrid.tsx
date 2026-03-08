import { motion } from "framer-motion";
import { Zap, BookOpen, Mic, Monitor, BarChart3, Package } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Instant Setup",
    description: "Go live in under 10 minutes. Upload your menu, print your QR codes, done.",
  },
  {
    icon: BookOpen,
    title: "Ingredient Info",
    description: "Full allergen tags, calorie counts, and ingredient breakdowns on every menu item.",
  },
  {
    icon: Mic,
    title: "Voice Orders",
    description: "Lightning-fast waiter UI with voice input. Take orders hands-free, zero mistakes.",
  },
  {
    icon: Monitor,
    title: "Kitchen Display",
    description: "Real-time order status tracking. Kitchen staff see priority, timing, and mods instantly.",
  },
  {
    icon: BarChart3,
    title: "Live Analytics",
    description: "Real-time dashboard. Know your best sellers and peak hours instantly.",
  },
  {
    icon: Package,
    title: "Inventory System",
    description: "Track stock levels in real time. Auto-alerts on low inventory, zero waste.",
  },
];

const FeaturesGrid = () => {
  return (
    <section id="features" className="py-32 md:py-40 px-6 scroll-mt-20">
      <div className="max-w-7xl mx-auto w-full">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-bold mb-20 tracking-tighter"
        >
          Everything you need
          <br />
          to run faster<span className="text-accent">.</span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{
                y: -6,
                transition: { duration: 0.2, ease: "easeOut" },
              }}
              className="brutal-card p-8 md:p-10 group cursor-pointer hover:border-accent hover:shadow-brutal-accent transition-colors duration-200"
            >
              <feature.icon
                size={28}
                strokeWidth={2}
                className="mb-6 transition-colors duration-200 group-hover:text-accent"
              />
              <h3 className="text-lg font-bold uppercase mb-3 tracking-wide transition-colors duration-200 group-hover:text-accent">
                {feature.title}
              </h3>
              <p className="text-muted-foreground font-mono text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesGrid;
