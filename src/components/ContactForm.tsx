import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";

const contactSchema = z.object({
  restaurantName: z.string().trim().min(1, "Restaurant name is required").max(100),
  yourName: z.string().trim().min(1, "Your name is required").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  phone: z.string().trim().min(1, "Phone number is required").regex(/^[+]?[\d\s\-().]{7,20}$/, "Please enter a valid phone number"),
  message: z.string().trim().min(1, "Message is required").max(1000),
});

type ContactData = z.infer<typeof contactSchema>;

interface ContactFormProps {
  isOpen: boolean;
  onClose: () => void;
}

const ContactForm = ({ isOpen, onClose }: ContactFormProps) => {
  const [formData, setFormData] = useState<ContactData>({
    restaurantName: "",
    yourName: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = contactSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: Partial<Record<keyof ContactData, string>> = {};
      result.error.errors.forEach((err) => {
        const field = err.path[0] as keyof ContactData;
        if (!fieldErrors[field]) fieldErrors[field] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    setIsSubmitting(true);

    try {
      // Send email using FormSubmit
      const response = await fetch("https://formsubmit.co/ajax/sumitshekhar@dequeue.co.in", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          restaurant_name: formData.restaurantName,
          your_name: formData.yourName,
          email: formData.email,
          phone: formData.phone,
          message: formData.message,
          _subject: `New Demo Request - ${formData.restaurantName}`,
          _template: "table",
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to submit request");
      }

      toast.success(
        <div className="flex flex-col">
          <span className="font-bold uppercase text-black tracking-wide">Request Submitted</span>
          <span className="text-gray-800 font-medium mt-1">Your demo request has been sent successfully. We'll contact you shortly.</span>
        </div>,
        {
          className: "bg-white border-2 border-black rounded-none shadow-[4px_4px_0px_0px_rgba(227,73,46,0.3)] p-4",
          duration: 4000,
        }
      );

      // Reset form
      setFormData({
        restaurantName: "",
        yourName: "",
        email: "",
        phone: "",
        message: "",
      });
      onClose();
    } catch (error) {
      toast.error(
        <div className="flex flex-col">
          <span className="font-bold uppercase text-white tracking-wide">Submission Failed</span>
          <span className="text-white font-medium mt-1">Failed to submit request. Please try again.</span>
        </div>,
        {
          className: "bg-[#E04D36] text-white border-2 border-black rounded-none shadow-[4px_4px_0px_0px_rgba(227,73,46,0.5)] p-4",
          duration: 4000,
        }
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const updateField = (field: keyof ContactData, value: string) => {
    setFormData({ ...formData, [field]: value });
    if (errors[field]) setErrors({ ...errors, [field]: undefined });
  };

  const fields: { key: keyof ContactData; label: string; type: string; placeholder: string; isTextarea?: boolean }[] = [
    { key: "restaurantName", label: "Restaurant Name", type: "text", placeholder: "e.g. Chez Laurent" },
    { key: "yourName", label: "Your Name", type: "text", placeholder: "e.g. Jean Dupont" },
    { key: "email", label: "Email", type: "email", placeholder: "you@restaurant.com" },
    { key: "phone", label: "Phone Number", type: "tel", placeholder: "+91 9876543210" },
    { key: "message", label: "Message", type: "text", placeholder: "Tell us about your restaurant...", isTextarea: true },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className="overflow-hidden"
        >
          <div className="max-w-7xl mx-auto w-full px-6 pb-16 flex justify-center">
            <div className="brutal-card p-8 md:p-12 w-full max-w-2xl relative">
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-2 hover:bg-accent hover:text-accent-foreground transition-colors"
                aria-label="Close form"
              >
                <X size={24} strokeWidth={2} />
              </button>

              <h3 className="text-2xl font-bold uppercase mb-8 text-center">
                Request a Demo
              </h3>

              <form onSubmit={handleSubmit} className="space-y-5">
                {fields.map(({ key, label, type, placeholder, isTextarea }) => (
                  <div key={key}>
                    <label className="block text-sm font-bold uppercase mb-2 font-mono">
                      {label} <span className="text-accent">*</span>
                    </label>
                    {isTextarea ? (
                      <textarea
                        required
                        className={`brutal-input min-h-[100px] resize-y ${errors[key] ? "border-accent" : ""}`}
                        placeholder={placeholder}
                        value={formData[key]}
                        onChange={(e) => updateField(key, e.target.value)}
                      />
                    ) : (
                      <input
                        type={type}
                        required
                        className={`brutal-input ${errors[key] ? "border-accent" : ""}`}
                        placeholder={placeholder}
                        value={formData[key]}
                        onChange={(e) => updateField(key, e.target.value)}
                      />
                    )}
                    {errors[key] && (
                      <p className="text-accent text-xs font-mono mt-1">{errors[key]}</p>
                    )}
                  </div>
                ))}
                <Button 
                  variant="brutal" 
                  type="submit" 
                  className="w-full py-6 text-base"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Submitting..." : "Submit Request"}
                </Button>
              </form>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ContactForm;
