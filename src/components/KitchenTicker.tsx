import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const KitchenTicker = () => {
  const [orders] = useState([
    { time: "14:02:45", order: "#1042", table: "04", amount: "₹323.50", type: "PAID" },
    { time: "14:03:12", order: "UPSELL", table: "09", detail: "ADD TRUFFLE FRIES", type: "ACCEPTED" },
    { time: "14:04:05", order: "#1043", table: "12", amount: "", type: "FIRED TO BAR" },
    { time: "14:05:23", order: "#1044", table: "07", amount: "₹192.80", type: "PAID" },
    { time: "14:06:01", order: "MODIFICATION", table: "04", detail: "NO ONIONS", type: "KITCHEN ALERT" },
    { time: "14:07:45", order: "#1045", table: "15", amount: "₹260.25", type: "PAID" },
  ]);

  return (
    <section className="py-32 bg-[#F9F8F6] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left Column - Sticky Text */}
          <div className="sticky top-32">
            <h2 className="text-5xl md:text-6xl font-bold uppercase tracking-tight leading-none mb-6">
              Real-Time
              <br />
              Kitchen Sync
            </h2>
            <p className="text-xl font-mono text-gray-600 max-w-md">
              Orders fire straight to the kitchen the second the guest taps pay. No delays. No lost tickets.
            </p>
          </div>

          {/* Right Column - The Ticker */}
          <div className="relative h-[600px] overflow-hidden border-2 border-black bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <motion.div
              className="absolute inset-0 p-6 space-y-4"
              initial={{ y: 0 }}
              animate={{ y: -1200 }}
              transition={{
                duration: 30,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              {[...orders, ...orders, ...orders].map((order, index) => (
                <div
                  key={`${order.order}-${index}`}
                  className="bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                >
                  <div className="font-mono text-xs space-y-2">
                    <div className="flex items-center justify-between border-b-2 border-black pb-2 mb-2">
                      <span className="font-bold">{order.time}</span>
                      <span
                        className={`px-2 py-0.5 text-xs font-bold ${
                          order.type === "PAID"
                            ? "bg-green-500 text-white"
                            : order.type.includes("ALERT")
                            ? "bg-red-500 text-white"
                            : "bg-black text-white"
                        }`}
                      >
                        {order.type}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>{order.order}</span>
                      <span>TABLE {order.table}</span>
                    </div>
                    {order.amount && <div className="text-right font-bold">{order.amount}</div>}
                    {order.detail && <div className="text-center italic">{order.detail}</div>}
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Gradient Overlay for Fade Effect */}
            <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white to-transparent pointer-events-none" />
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white to-transparent pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default KitchenTicker;
