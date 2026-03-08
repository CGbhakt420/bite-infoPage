import { Button } from "@/components/ui/button";
import QrCodeGraphic from "./QrCodeGraphic";
import { motion } from "framer-motion";

interface HeroSectionProps {
  onCtaClick: () => void;
}

const HeroSection = ({ onCtaClick }: HeroSectionProps) => {
  return (
    <section className="min-h-screen flex items-center py-32 px-6">
      <div className="max-w-7xl mx-auto w-full flex flex-col lg:flex-row items-center justify-between gap-16">
        <div className="flex-1 space-y-8">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-6xl md:text-8xl lg:text-9xl font-bold leading-[0.9] tracking-tighter"
          >
            Less Wait
            <br />
            more{" "}
            <span className="relative inline-block">
              Bite
              <span
                className="absolute inset-0 text-accent"
                style={{
                  textShadow: "3px 3px 0px hsl(var(--accent))",
                  WebkitTextStroke: "0px",
                  color: "transparent",
                }}
              >
                Bite
              </span>
            </span>
            <span className="text-accent">.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl font-mono text-muted-foreground max-w-2xl"
          >
            Transform every table into an autonomous point of sale. Bite lets guests scan, order, and pay directly from their phones. Zero hardware. Faster table turnover. More time for what actually matters.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Button
              variant="brutal"
              size="lg"
              onClick={onCtaClick}
              className="text-base px-10 py-6"
            >
              Book a Demo
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex-shrink-0"
        >
          <QrCodeGraphic />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
