import { motion } from "motion/react";
import { ArrowRight, ShieldCheck, Zap, ClipboardCheck, Users, HeartHandshake, Hospital, Home as HomeIcon, UserRound } from "lucide-react";
import { Link } from "react-router-dom";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-40">
        <div className="absolute inset-0 z-0">
          <img 
            src="/ubuntu-team.png" 
            alt="South African healthcare professionals" 
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-bg-light via-bg-light/80 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="inline-block py-1 px-3 rounded-full bg-secondary/10 text-secondary text-sm font-bold mb-6">
              SANC Registered Professionals
            </span>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Professional Nursing <br />
              <span className="text-secondary">Staffing & Care</span> Solutions
            </h1>
            <p className="text-lg text-charcoal/80 mb-10 leading-relaxed">
              Reliable, SANC-registered nursing professionals across South Africa. 
              Rooted in the philosophy of Ubuntu — "I am because we are."
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/contact" className="btn-primary flex items-center gap-2">
                Request Staffing Support <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/partner" className="btn-outline">
                Partner With Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeIn}>
              <h2 className="text-3xl md:text-4xl font-bold mb-8">Who We Are</h2>
              <p className="text-lg leading-relaxed mb-6">
                Ubuntu Nursing Network is a South African nursing agency delivering reliable, clinically compliant, and compassionate staffing solutions across the entire South Africa.
              </p>
              <p className="text-lg leading-relaxed text-charcoal/70">
                Rooted in Ubuntu — “I am because we are” — we strengthen healthcare systems through qualified nursing professionals who uphold dignity, excellence, and continuity of care.
              </p>
            </motion.div>
            <motion.div 
              {...fadeIn}
              transition={{ delay: 0.2 }}
              className="relative"
            >
              <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="/who-are-we.png" 
                  alt="Compassionate nursing care" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-accent p-8 rounded-2xl shadow-xl hidden md:block">
                <p className="text-white font-bold text-2xl">100%</p>
                <p className="text-white/80 text-sm">Clinical Compliance</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 bg-bg-light">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Core Services</h2>
            <p className="text-charcoal/60">Comprehensive staffing and care solutions tailored to your specific needs.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Hospital & Clinical Staffing",
                desc: "Qualified RNs, ENs, and specialized support for clinical environments.",
                icon: Hospital,
                link: "/services"
              },
              {
                title: "Home-Based Care Services",
                desc: "Compassionate recovery and chronic disease management in the comfort of home.",
                icon: HomeIcon,
                link: "/services"
              },
              {
                title: "Frail Care & Elderly Support",
                desc: "Dignified support for elderly patients and frail care facilities.",
                icon: UserRound,
                link: "/services"
              }
            ].map((service, i) => (
              <motion.div 
                key={i}
                {...fadeIn}
                transition={{ delay: i * 0.1 }}
                className="card group"
              >
                <div className="w-14 h-14 bg-primary/5 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-all">
                  <service.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                <p className="text-charcoal/60 mb-6">{service.desc}</p>
                <Link to={service.link} className="text-primary font-bold flex items-center gap-2 hover:gap-3 transition-all">
                  Learn More <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Us</h2>
            <p className="text-charcoal/60">We pride ourselves on excellence and reliability in every placement.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
            {[
              { title: "Clinically Vetted Professionals", icon: ShieldCheck },
              { title: "Rapid Deployment Model", icon: Zap },
              { title: "Compliance-Focused Operations", icon: ClipboardCheck },
              { title: "Patient-Centred Culture", icon: HeartHandshake },
              { title: "Flexible Commercial Models", icon: Users },
              { title: "Ubuntu Philosophy", icon: HeartHandshake }
            ].map((item, i) => (
              <motion.div 
                key={i}
                {...fadeIn}
                transition={{ delay: i * 0.05 }}
                className="flex items-start gap-4"
              >
                <div className="mt-1 bg-secondary/10 p-2 rounded-lg">
                  <item.icon className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">{item.title}</h4>
                  <p className="text-sm text-charcoal/60">Ensuring quality and continuity of care through professional excellence.</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-primary rounded-3xl pt-10 pb-12 md:pt-14 md:pb-16 px-6 md:px-10 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full -mr-32 -mt-32" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/10 rounded-full -ml-32 -mb-32" />
            
            <motion.div {...fadeIn}>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                Ready to strengthen your <br className="hidden md:block" /> healthcare team?
              </h2>
              <div className="flex flex-wrap justify-center gap-4">
                <Link to="/contact" className="btn-secondary">
                  Request Staffing Support
                </Link>
                <Link to="/partner" className="bg-white text-primary px-6 py-3 rounded-lg font-semibold hover:bg-white/90 transition-all">
                  Partner With Us
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
