import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router-dom";
import { Download, Building2, Hospital, Home as HomeIcon, Users, CheckCircle2, FileText, X } from "lucide-react";
import React, { useState } from "react";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

export default function Partner() {
  const [showModal, setShowModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    qualified: "Yes",
    registrationNumber: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      
      const result = await response.json();
      
      if (response.ok && result.success) {
        if (result.googleSheetsSuccess) {
          setShowSuccess(true);
          setShowModal(false);
          setFormData({ fullName: "", email: "", phone: "", qualified: "Yes", registrationNumber: "" });
        } else {
          const debug = result.debugInfo ? `\nDebug Info: ${JSON.stringify(result.debugInfo)}` : "";
          alert(`Your registration was received, but there was an issue saving it to the Google Sheet. Error: ${result.errorMessage || "Unknown Error"}.${debug}\n\nPlease try again later.`);
        }
      }
    } catch (error) {
      console.error("Registration error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pt-40">
      {/* Registration Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/50 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-[2rem] p-8 md:p-10 max-w-lg w-full shadow-2xl relative overflow-y-auto max-h-[90vh]"
            >
              <button 
                onClick={() => setShowModal(false)}
                className="absolute top-6 right-6 text-charcoal/40 hover:text-charcoal transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
              <h3 className="text-2xl font-bold text-primary mb-6">Partner Registration</h3>
              <form className="space-y-4" onSubmit={handleSubmit}>
                <div className="space-y-1">
                  <label className="text-sm font-bold text-primary">Full Name</label>
                  <input 
                    required
                    type="text" 
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-bg-light border border-black/5 focus:outline-none focus:ring-2 focus:ring-secondary/50 transition-all"
                    placeholder="Your Name"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-bold text-primary">Email Address</label>
                  <input 
                    required
                    type="email" 
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-bg-light border border-black/5 focus:outline-none focus:ring-2 focus:ring-secondary/50 transition-all"
                    placeholder="email@example.com"
                  />
                </div>
                <div className="space-y-1">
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
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-sm font-bold text-primary">Qualified?</label>
                    <select 
                      value={formData.qualified}
                      onChange={(e) => setFormData({ ...formData, qualified: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-bg-light border border-black/5 focus:outline-none focus:ring-2 focus:ring-secondary/50 transition-all"
                    >
                      <option value="Yes">Yes</option>
                      <option value="No">No</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-bold text-primary">Registration No.</label>
                    <input 
                      required
                      type="text" 
                      value={formData.registrationNumber}
                      onChange={(e) => setFormData({ ...formData, registrationNumber: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-bg-light border border-black/5 focus:outline-none focus:ring-2 focus:ring-secondary/50 transition-all"
                      placeholder="SANC No."
                    />
                  </div>
                </div>
                <button 
                  disabled={isSubmitting}
                  className="btn-primary w-full mt-4 disabled:opacity-50"
                >
                  {isSubmitting ? "Registering..." : "Submit Registration"}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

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
              <h3 className="text-2xl font-bold text-primary mb-4">Registration Received!</h3>
              <p className="text-charcoal/70 leading-relaxed">
                Thank you for your interest in registering with Ubuntu Nursing Network. One of our friendly staff members will be in touch with you shortly.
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
          Join a network dedicated to excellence and compassion.
        </p>
      </section>

      {/* Ideal Partners */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold mb-4">Ideal Strategic Partners</h2>
            <p className="text-charcoal/60">We collaborate with a wide range of healthcare stakeholders to improve care delivery.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Private & Public Hospitals", icon: Hospital },
              { title: "Day Clinics & Specialist Centres", icon: Building2 },
              { title: "Old Age Homes & Frail Care", icon: HomeIcon },
              { title: "Case Managers & Planners", icon: Users },
              { title: "Families Requiring Home Care", icon: CheckCircle2 }
            ].map((partner, i) => (
              <motion.div 
                key={i}
                {...fadeIn}
                transition={{ delay: i * 0.1 }}
                className="card flex flex-col items-center text-center"
              >
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mb-6">
                  <partner.icon className="text-secondary w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-2">{partner.title}</h3>
                <p className="text-sm text-charcoal/60">Partnering to ensure clinical excellence and patient dignity.</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-bg-light">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-white rounded-3xl p-12 md:p-20 shadow-sm border border-black/5 text-center">
            <motion.div {...fadeIn}>
              <h2 className="text-3xl md:text-4xl font-bold mb-8">Register Ubuntu Nursing Network <br /> as a Preferred Supplier</h2>
              <p className="text-lg text-charcoal/70 mb-10 max-w-2xl mx-auto">
                Strengthen your facility's staffing resilience with our vetted, professional nursing network.
              </p>
              <div className="flex flex-wrap justify-center gap-6">
                <button 
                  onClick={() => setShowModal(true)}
                  className="btn-primary"
                >
                  Register as Partner
                </button>
                <div className="flex flex-col items-start gap-2">
                  <Link 
                    to="/capability-statement" 
                    className="flex items-center gap-2 text-primary font-bold hover:text-secondary transition-colors"
                  >
                    <FileText className="w-5 h-5" />
                    View Capability Statement
                  </Link>
                  <a 
                    href="/ubuntu_nursing_network_legal_pack.pdf" 
                    download="Ubuntu_Nursing_Network_Legal_Pack.pdf"
                    className="flex items-center gap-2 text-primary font-bold hover:text-secondary transition-colors"
                  >
                    <Download className="w-5 h-5" />
                    Legal & Compliance Pack
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
