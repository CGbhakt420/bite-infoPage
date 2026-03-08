import { motion } from "framer-motion";

const ComparisonTable = () => {
  const rows = [
    {
      feature: "Hardware Costs",
      legacy: "₹5,000+ per terminal",
      dequeue: "₹0 (Guests use their phones)",
    },
    {
      feature: "Menu Updates",
      legacy: "Call support, wait 48 hrs",
      dequeue: "Instant, real-time sync",
    },
    {
      feature: "Staffing Needs",
      legacy: "1 server per 4 tables",
      dequeue: "1 server per 10 tables",
    },
    {
      feature: "Order Accuracy",
      legacy: "Prone to human error",
      dequeue: "100% accurate (Guest input)",
    },
  ];

  return (
    <section className="py-32 bg-[#F9F8F6]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse table-fixed">
            <thead>
              <tr>
                <th className="border-2 border-black bg-black text-white px-6 py-5 text-left font-bold uppercase tracking-wide text-lg min-w-[200px]">
                  FEATURE
                </th>
                <th className="border-2 border-black bg-gray-200 px-6 py-5 text-center font-bold uppercase tracking-wide text-lg line-through text-gray-500 min-w-[300px]">
                  LEGACY POS
                </th>
                <th className="border-2 border-black bg-white px-6 py-5 text-center font-bold uppercase tracking-wide text-xl min-w-[300px]" style={{ color: "#E04D36" }}>
                  DEQUEUE-BITE
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, index) => (
                <motion.tr
                  key={row.feature}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="group hover:bg-gray-50 transition-colors"
                >
                  <td className="border-2 border-black px-6 py-5 font-mono font-medium text-sm">
                    {row.feature}
                  </td>
                  <td className="border-2 border-black px-6 py-5 font-mono text-sm text-gray-500 line-through text-center">
                    {row.legacy}
                  </td>
                  <td className="border-2 border-black px-6 py-5 font-mono text-sm text-center font-semibold">
                    {row.dequeue}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default ComparisonTable;
