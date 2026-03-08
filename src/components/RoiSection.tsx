import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

const metrics = [
  { value: 22, prefix: "+", suffix: "%", label: "FASTER TABLE TURNOVER", red: true },
  { value: 100, prefix: "-", suffix: "%", label: "MENU PRINTING COSTS", red: false },
  { value: 15, prefix: "+", suffix: "%", label: "HIGHER AVERAGE TICKET SIZE", red: true },
  { value: 40, prefix: "+", suffix: "%", label: "AUTOMATED UPSELL CONVERSION", red: false },
  { value: 30, prefix: "-", suffix: "%", label: "FRONT-OF-HOUSE LABOR COSTS", red: true },
  { value: 95, prefix: "-", suffix: "%", label: "ORDER ERRORS & REMAKES", red: false },
];

const CountUp = ({ target, prefix, suffix, isInView }: { target: number; prefix: string; suffix: string; isInView: boolean }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    setCount(0);
    const duration = 800;
    const steps = 30;
    const increment = target / steps;
    let current = 0;
    const interval = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(interval);
      } else {
        setCount(Math.round(current));
      }
    }, duration / steps);
    return () => clearInterval(interval);
  }, [isInView, target]);

  return <>{prefix}{count}{suffix}</>;
};

const RoiSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section id="roi" className="py-32 md:py-40 px-6 scroll-mt-20" ref={ref}>
      <div className="max-w-7xl mx-auto w-full">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-bold mb-20 tracking-tighter"
        >
          The ROI speaks for itself<span className="text-accent">.</span>
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {metrics.map((metric, i) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, scale: 0.85, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{
                y: -6,
                transition: { duration: 0.2, ease: "easeOut" },
              }}
              className="brutal-card p-8 md:p-10 group cursor-pointer hover:border-accent hover:shadow-brutal-accent transition-colors duration-200"
            >
              <span
                className={`block text-5xl md:text-7xl font-bold font-mono tracking-tighter mb-4 ${
                  metric.red ? "text-accent" : "text-foreground"
                }`}
              >
                <CountUp target={metric.value} prefix={metric.prefix} suffix={metric.suffix} isInView={isInView} />
              </span>
              <span className="text-sm md:text-base font-bold uppercase tracking-wide text-foreground">
                {metric.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RoiSection;
