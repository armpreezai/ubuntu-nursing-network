import { motion } from "motion/react";
import { Target, Eye, Heart, Award, Shield, Users, CheckCircle2 } from "lucide-react";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

export default function About() {
  return (
    <div className="pt-40">
      {/* Executive Summary */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeIn}>
              <h2 className="text-3xl font-bold mb-8">Executive Summary</h2>
              <div className="space-y-6 text-lg text-charcoal/80">
                <p>
                  Ubuntu Nursing Network exists to strengthen healthcare systems through qualified nursing professionals who uphold dignity, clinical excellence, and continuity of care.
                </p>
                <p>
                  Strengthening healthcare systems through qualified nursing professionals who uphold dignity, excellence, and continuity of care.
                </p>
                <p>
                  We support hospitals, clinics, frail care facilities, and private families with flexible, rapid-response staffing and home-based nursing solutions.
                </p>
                <p>
                  Our network is built on trust, compliance, and a deep understanding of the South African healthcare landscape, specifically in the Western Cape and Gauteng regions.
                </p>
              </div>
            </motion.div>
            <motion.div {...fadeIn} transition={{ delay: 0.2 }}>
              <img 
                src="/ubuntu-team.png" 
                alt="Ubuntu Nursing Network Team" 
                className="rounded-3xl shadow-xl w-full h-auto object-cover aspect-video"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-bg-light">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12">
          <motion.div {...fadeIn} className="card">
            <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-6">
              <Target className="text-secondary w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
            <p className="text-charcoal/70 leading-relaxed">
              To provide reliable, high-quality nursing staffing solutions that empower healthcare facilities and families, ensuring every patient receives compassionate and professional care.
            </p>
          </motion.div>
          <motion.div {...fadeIn} transition={{ delay: 0.1 }} className="card">
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-6">
              <Eye className="text-accent w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
            <p className="text-charcoal/70 leading-relaxed">
              To be the leading nursing agency in South Africa, recognized for our commitment to the Ubuntu philosophy and our contribution to a more resilient and human-centered healthcare system.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Our Core Values</h2>
            <p className="text-charcoal/60">The pillars that guide our daily operations and care delivery.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {[
              { name: "Dignity", icon: Heart, desc: "Respecting the inherent worth of every individual." },
              { name: "Excellence", icon: Award, desc: "Striving for the highest clinical standards." },
              { name: "Integrity", icon: Shield, desc: "Operating with honesty and transparency." },
              { name: "Accountability", icon: CheckCircle2, desc: "Taking responsibility for our placements." },
              { name: "Compassion", icon: Users, desc: "Caring for others with empathy and kindness." }
            ].map((value, i) => (
              <motion.div 
                key={i}
                {...fadeIn}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-bg-light rounded-full flex items-center justify-center mx-auto mb-6">
                  <value.icon className="text-primary w-8 h-8" />
                </div>
                <h4 className="font-bold text-xl mb-2">{value.name}</h4>
                <p className="text-sm text-charcoal/60">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
