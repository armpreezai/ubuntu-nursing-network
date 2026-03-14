import { motion } from "motion/react";
import { Hospital, Home as HomeIcon, UserRound, CheckCircle2 } from "lucide-react";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

export default function Services() {
  return (
    <div className="pt-40">
      {/* Header */}
      <section className="mx-auto max-w-4xl bg-primary rounded-[2rem] py-4 px-8 text-white shadow-2xl flex items-center justify-center text-center">
        <p className="text-lg md:text-xl font-bold leading-tight">
          Tailored nursing solutions for hospitals, facilities, and private homes.
        </p>
      </section>

      {/* Hospital & Clinical Staffing */}
      <section className="py-24 bg-white" id="hospital">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeIn}>
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-primary/10 p-3 rounded-xl">
                  <Hospital className="text-primary w-8 h-8" />
                </div>
                <h2 className="text-3xl font-bold">Hospital & Clinical Staffing</h2>
              </div>
              <p className="text-lg text-charcoal/70 mb-8">
                We provide highly qualified nursing professionals to support clinical environments during peak periods, emergencies, or long-term staffing gaps.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "Registered Nurses (RNs)",
                  "Enrolled Nurses (ENs)",
                  "Enrolled Nursing Auxiliaries (ENAs)",
                  "ICU & specialised support",
                  "Short-term & emergency cover",
                  "Peak & surge capacity staffing"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-charcoal/80">
                    <CheckCircle2 className="text-secondary w-5 h-5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div {...fadeIn} transition={{ delay: 0.2 }}>
              <img 
                src="/hospital-care.png" 
                alt="Hospital staffing" 
                className="rounded-3xl shadow-xl w-full h-auto object-cover aspect-video"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Home-Based Care Services */}
      <section className="py-24 bg-bg-light" id="home">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeIn} className="lg:order-2">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-secondary/10 p-3 rounded-xl">
                  <HomeIcon className="text-secondary w-8 h-8" />
                </div>
                <h2 className="text-3xl font-bold">Home-Based Care Services</h2>
              </div>
              <p className="text-lg text-charcoal/70 mb-8">
                Professional nursing care delivered in the comfort and privacy of your own home, ensuring continuity of care after hospital discharge.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "Post-operative recovery care",
                  "Chronic disease management",
                  "Palliative & end-of-life support",
                  "Day & night nursing supervision",
                  "Discharge-to-home support"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-charcoal/80">
                    <CheckCircle2 className="text-secondary w-5 h-5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div {...fadeIn} transition={{ delay: 0.2 }} className="lg:order-1">
              <img 
                src="/home-care.png" 
                alt="Home care" 
                className="rounded-3xl shadow-xl w-full h-auto object-cover aspect-video"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Frail Care & Elderly Support */}
      <section className="py-24 bg-white" id="frail">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeIn}>
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-accent/10 p-3 rounded-xl">
                  <UserRound className="text-accent w-8 h-8" />
                </div>
                <h2 className="text-3xl font-bold">Frail Care & Elderly Support</h2>
              </div>
              <p className="text-lg text-charcoal/70 mb-8">
                Specialized support for elderly patients in residential facilities or private settings, focusing on dignity and quality of life.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "Permanent & temporary placements",
                  "Leave & absenteeism relief",
                  "Dementia & geriatric care",
                  "Facility-based quality reinforcement"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-charcoal/80">
                    <CheckCircle2 className="text-secondary w-5 h-5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div {...fadeIn} transition={{ delay: 0.2 }}>
              <img 
                src="/elder-care.png" 
                alt="Elderly care" 
                className="rounded-3xl shadow-xl w-full h-auto object-cover aspect-video"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
