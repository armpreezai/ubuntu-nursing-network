import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ShieldCheck, FileCheck, Search, Activity, Lock, Briefcase, Award, Download, FileText } from "lucide-react";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

export default function Compliance() {
  return (
    <div className="pt-40">
      {/* Header */}
      <section className="mx-auto max-w-4xl bg-primary rounded-[2rem] py-4 px-8 text-white shadow-2xl flex items-center justify-center text-center">
        <p className="text-lg md:text-xl font-bold leading-tight">
          Our rigorous compliance framework ensures the highest standards of safety.
        </p>
      </section>

      {/* Compliance Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "SANC Registration", icon: ShieldCheck, desc: "Mandatory verification of South African Nursing Council registration for all staff." },
              { title: "Qualification Authentication", icon: FileCheck, desc: "Rigorous vetting of all academic and professional certifications." },
              { title: "Credential Checks", icon: Search, desc: "Comprehensive background and reference checks for every professional in our network." },
              { title: "Performance Monitoring", icon: Activity, desc: "Ongoing evaluation and feedback loops to maintain clinical excellence." },
              { title: "POPIA Compliance", icon: Lock, desc: "Strict adherence to the Protection of Personal Information Act for all data handling." },
              { title: "Labour Law Alignment", icon: Briefcase, desc: "Full compliance with Department of Labour regulations and fair practice." },
              { title: "Professional Indemnity", icon: Award, desc: "Ensuring all placed professionals meet required indemnity insurance standards." }
            ].map((item, i) => (
              <motion.div 
                key={i}
                {...fadeIn}
                transition={{ delay: i * 0.1 }}
                className="card"
              >
                <div className="w-12 h-12 bg-primary/5 rounded-lg flex items-center justify-center mb-6">
                  <item.icon className="text-primary w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-charcoal/60 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Governance */}
      <section className="py-24 bg-bg-light">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-white rounded-3xl p-12 md:p-20 shadow-lg border-2 border-primary/30">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl font-bold mb-4">Trust & Governance</h2>
              <p className="text-charcoal/60">We operate with transparency and accountability at every level of our organization.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="border border-primary/20 rounded-3xl p-10 md:p-12 flex flex-col items-center justify-center text-center bg-bg-light/30">
                <div className="max-w-xs space-y-4">
                  <h4 className="font-bold text-xl text-primary">Clinical Governance</h4>
                  <p className="text-charcoal/70 text-sm leading-relaxed">
                    Our clinical governance framework ensures that we not only meet but exceed the regulatory requirements set by the Department of Health and SANC. We prioritize patient safety and clinical outcomes above all else.
                  </p>
                </div>
              </div>
              <div className="border border-primary/20 rounded-3xl p-10 md:p-12 flex flex-col items-center justify-center text-center bg-bg-light/30">
                <div className="max-w-xs space-y-4">
                  <h4 className="font-bold text-xl text-primary">Ethical Standards</h4>
                  <p className="text-charcoal/70 text-sm leading-relaxed">
                    Integrity is at the heart of Ubuntu Nursing Network. We maintain strict ethical standards in our recruitment, placement, and billing processes, ensuring fair treatment for both our staff and our clients.
                  </p>
                </div>
              </div>
            </div>

            {/* Download Pack */}
            <div className="mt-20 pt-12 border-t border-black/5 flex flex-col items-center text-center">
              <h3 className="text-2xl font-bold mb-4">Legal & Compliance Pack</h3>
              <p className="text-charcoal/60 mb-8 max-w-2xl">
                Download our comprehensive Legal & Compliance Pack or view our Capability Statement online.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a 
                  href="/ubuntu_nursing_network_legal_pack.pdf" 
                  download="Ubuntu_Nursing_Network_Legal_Pack.pdf"
                  className="btn-primary flex items-center gap-2"
                >
                  <Download className="w-5 h-5" />
                  Download Legal Pack
                </a>
                <Link 
                  to="/capability-statement" 
                  className="btn-primary bg-secondary hover:bg-secondary/90 flex items-center gap-2"
                >
                  <FileText className="w-5 h-5" />
                  View Capability Statement
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
