import { motion, AnimatePresence } from "motion/react";
import { Phone, Mail, MapPin, Send, CheckCircle2, X } from "lucide-react";
import React, { useState } from "react";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    organisation: "",
    email: "",
    phone: "",
    message: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      
      const result = await response.json();
      
      if (response.ok && result.success) {
        if (result.googleSheetsSuccess) {
          setShowSuccess(true);
          setFormData({ fullName: "", organisation: "", email: "", phone: "", message: "" });
        } else {
          const debug = result.debugInfo ? `\nDebug Info: ${JSON.stringify(result.debugInfo)}` : "";
          alert(`Your inquiry was received, but there was an issue saving it to the Google Sheet. Error: ${result.errorMessage || "Unknown Error"}.${debug}\n\nPlease try again or contact us directly.`);
        }
      }
    } catch (error) {
      console.error("Submission error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pt-40">
      {/* Success Modal */}
      <AnimatePresence>
        {showSuccess && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/50 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-[2rem] p-8 md:p-12 max-w-lg w-full text-center shadow-2xl relative"
            >
              <button 
                onClick={() => setShowSuccess(false)}
                className="absolute top-6 right-6 text-charcoal/40 hover:text-charcoal transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
              <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10 text-emerald-600" />
              </div>
              <h3 className="text-2xl font-bold text-primary mb-4">Inquiry Sent!</h3>
              <p className="text-charcoal/70 leading-relaxed">
                Thank you for sending your Business Inquiry through to Ubuntu Nursing Network. We will review this and get back to you soon.
              </p>
              <button 
                onClick={() => setShowSuccess(false)}
                className="btn-primary mt-8 w-full"
              >
                Close
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Header */}
      <section className="mx-auto max-w-4xl bg-primary rounded-[2rem] py-4 px-8 text-white shadow-2xl flex items-center justify-center text-center">
        <p className="text-lg md:text-xl font-bold leading-tight">
          We're here to support your staffing and care needs.
        </p>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <motion.div {...fadeIn}>
              <h2 className="text-3xl font-bold mb-8">Get In Touch</h2>
              
              <div className="flex flex-col md:flex-row gap-12 items-start">
                <div className="space-y-8 flex-1">
                  <div className="flex items-start gap-6">
                    <div className="bg-secondary/10 p-4 rounded-xl">
                      <Phone className="text-secondary w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">Phone</h4>
                      <p className="text-charcoal/70">063 136 4717</p>
                      <p className="text-sm text-charcoal/50">Mon - Fri, 8am - 5pm</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-6">
                    <div className="bg-secondary/10 p-4 rounded-xl">
                      <Mail className="text-secondary w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">Email</h4>
                      <p className="text-charcoal/70">info@ubuntunursing.co.za</p>
                      <p className="text-sm text-charcoal/50">For all general inquiries</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-6">
                    <div className="bg-secondary/10 p-4 rounded-xl">
                      <MapPin className="text-secondary w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-3">Coverage Areas</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 text-charcoal/70 text-sm">
                        {[
                          "Western Cape", "Gauteng", "Eastern Cape", 
                          "KwaZulu-Natal", "Northern Cape", "Free State", 
                          "Mpumalanga", "Limpopo", "North West"
                        ].map((province) => (
                          <div key={province} className="flex items-start gap-2 py-0.5">
                            <div className="w-1.5 h-1.5 bg-secondary rounded-full shrink-0 mt-1.5" />
                            <span className="leading-tight">{province}</span>
                          </div>
                        ))}
                      </div>
                      <div className="mt-4 pt-4 border-t border-black/5">
                        <p className="text-[10px] font-bold text-secondary uppercase tracking-[0.2em]">National Coverage • South Africa</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex-1 w-full">
                  <img 
                    src="/ubuntu-south-africa.png" 
                    alt="Ubuntu South Africa" 
                    className="w-full h-auto rounded-3xl shadow-lg border border-black/5"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div 
              {...fadeIn}
              transition={{ delay: 0.2 }}
              className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-black/5 self-start"
            >
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-primary">Full Name</label>
                    <input 
                      required
                      type="text" 
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-bg-light border border-black/5 focus:outline-none focus:ring-2 focus:ring-secondary/50 transition-all"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-primary">Organisation</label>
                    <input 
                      required
                      type="text" 
                      value={formData.organisation}
                      onChange={(e) => setFormData({ ...formData, organisation: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-bg-light border border-black/5 focus:outline-none focus:ring-2 focus:ring-secondary/50 transition-all"
                      placeholder="Hospital or Clinic Name"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-primary">Email Address</label>
                    <input 
                      required
                      type="email" 
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-bg-light border border-black/5 focus:outline-none focus:ring-2 focus:ring-secondary/50 transition-all"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-primary">Phone Number</label>
                    <input 
                      required
                      type="tel" 
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-bg-light border border-black/5 focus:outline-none focus:ring-2 focus:ring-secondary/50 transition-all"
                      placeholder="xxxxxxxxxx"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-primary">Message</label>
                  <textarea 
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-bg-light border border-black/5 focus:outline-none focus:ring-2 focus:ring-secondary/50 transition-all resize-none"
                    placeholder="How can we help you?"
                  />
                </div>
                <button 
                  disabled={isSubmitting}
                  className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Sending..." : "Send Message"} <Send className="w-4 h-4" />
                </button>
              </form>
            </motion.div>
          </div>

          <motion.div 
            {...fadeIn}
            transition={{ delay: 0.3 }}
            className="mt-16 p-6 md:p-8 bg-bg-light rounded-3xl border border-black/5 text-center max-w-2xl mx-auto"
          >
            <h4 className="font-bold text-lg mb-2 text-primary">Business Inquiries</h4>
            <p className="text-charcoal/70 text-sm leading-relaxed">
              Interested in registering Ubuntu Nursing Network as a preferred supplier? Our team is ready to discuss flexible commercial models tailored to your facility.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
