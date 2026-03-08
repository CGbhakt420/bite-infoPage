import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const TestimonialMarquee = () => {
  const [totalWidth, setTotalWidth] = useState(0);
  
  const testimonials = [
    { quote: "WE TURNED 30% MORE TABLES THIS WEEK.", author: "THE INDIAN DINER" },
    { quote: "MY SERVERS ACTUALLY HAVE TIME TO TALK TO GUESTS.", author: "THE ALIBI" },
    { quote: "MENU PRINTING COSTS DROPPED TO ZERO.", author: "BISTRO 99" },
    { quote: "OUR KITCHEN STAFF IS HALF THE SIZE WITH BETTER OUTPUT.", author: "GOLDEN DRAGON" },
    { quote: "REVENUE PER TABLE WENT UP 22% IN MONTH ONE.", author: "URBAN TACO" },
  ];

  // Calculate total width on mount and resize
  useEffect(() => {
    const calculateWidth = () => {
      // Approximate width per testimonial item (quote + separator + author)
      // Average character width at text-2xl ~12px, at text-xl ~10px
      // Plus margins of mx-8 (32px each side = 64px total)
      const avgWidthPerItem = 800; // Conservative estimate in pixels
      const totalItemWidth = testimonials.length * avgWidthPerItem * 3; // 3 sets for seamless loop
      setTotalWidth(totalItemWidth);
    };

    calculateWidth();
    window.addEventListener('resize', calculateWidth);
    return () => window.removeEventListener('resize', calculateWidth);
  }, [testimonials.length]);

  return (
    <section className="border-y-4 border-black bg-white py-16 overflow-hidden">
      <motion.div
        className="flex items-center whitespace-nowrap"
        animate={{ x: [0, -(totalWidth || 3600)] }}
        transition={{
          duration: 140,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {[...testimonials, ...testimonials, ...testimonials].map((testimonial, index) => (
          <div key={index} className="flex items-center mx-8 shrink-0">
            <span className="text-2xl md:text-3xl font-bold uppercase tracking-wide">
              "{testimonial.quote}"
            </span>
            <span className="mx-4 text-2xl">■</span>
            <span className="text-xl md:text-2xl font-mono font-semibold text-gray-700">
              — {testimonial.author}
            </span>
          </div>
        ))}
      </motion.div>
    </section>
  );
};

export default TestimonialMarquee;
