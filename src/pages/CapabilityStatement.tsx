import { motion } from "motion/react";
import { Building2, ShieldCheck, Target, MapPin, Phone, Mail, Globe, FileText } from "lucide-react";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

export default function CapabilityStatement() {
  return (
    <div className="pt-40 pb-24">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div {...fadeIn} className="prose prose-slate max-w-none">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-primary">Capability Statement</h1>
            <p className="text-xl text-secondary font-medium italic">Compassion. Care. Community.</p>
            <div className="h-1 w-24 bg-secondary mx-auto mt-6"></div>
          </div>

          <div className="space-y-12 text-charcoal/80 leading-relaxed">
            <section>
              <h2 className="text-2xl font-bold text-primary mb-4 flex items-center gap-3">
                <Building2 className="w-6 h-6 text-secondary" />
                Company Overview
              </h2>
              <p>
                Ubuntu Nursing Network is a professional healthcare staffing agency based in South Africa. We provide qualified nursing professionals to hospitals, healthcare facilities, home-based patients, and frail care centres. Our mission is to deliver compassionate, reliable, and compliant healthcare staffing solutions that improve patient care and support healthcare providers.
              </p>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-bg-light p-8 rounded-3xl border border-black/5">
                <h2 className="text-2xl font-bold text-primary mb-4">Core Services</h2>
                <ul className="list-disc pl-5 space-y-2">
                  <li>Hospital Staffing (Registered Nurses, Enrolled Nurses, Enrolled Nursing Assistants)</li>
                  <li>Home-Based Patient Care Services</li>
                  <li>Frail Care Facility Support</li>
                  <li>Temporary & Contract Nursing Staff</li>
                  <li>Shift-Based and Long-Term Placements</li>
                </ul>
              </div>
              <div className="bg-primary text-white p-8 rounded-3xl shadow-xl">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-3">
                  <MapPin className="w-6 h-6 text-secondary" />
                  Service Coverage
                </h2>
                <p className="mb-4">Ubuntu Nursing Network currently provides healthcare staffing services in the following provinces:</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 font-bold text-sm">
                  {[
                    "Western Cape", "Gauteng", "Free State", "KwaZulu-Natal",
                    "Eastern Cape", "Northern Cape", "Limpopo", "Mpumalanga", "North West"
                  ].map((province) => (
                    <div key={province} className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-secondary rounded-full shrink-0 mt-1.5"></div>
                      <span className="leading-tight">{province}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h2 className="text-2xl font-bold text-primary mb-4 flex items-center gap-3">
                  <Target className="w-6 h-6 text-secondary" />
                  Mission & Vision
                </h2>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-bold text-secondary">Mission</h4>
                    <p>To deliver compassionate, professional healthcare staffing solutions that support patients, hospitals, and care facilities through qualified nursing professionals.</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-secondary">Vision</h4>
                    <p>To become one of South Africa’s most trusted nursing staffing partners, known for quality care, reliability, and ethical healthcare practices.</p>
                  </div>
                </div>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-primary mb-4 flex items-center gap-3">
                  <ShieldCheck className="w-6 h-6 text-secondary" />
                  Compliance & Standards
                </h2>
                <p>
                  All nursing professionals placed through Ubuntu Nursing Network must maintain active registration with the South African Nursing Council (SANC). Nurses are required to provide proof of valid council registration, up-to-date council receipts, and undergo background and criminal record verification.
                </p>
              </div>
            </section>

            <section className="bg-bg-light p-8 rounded-3xl border border-black/5">
              <h2 className="text-2xl font-bold text-primary mb-4">POPIA Compliance Statement</h2>
              <p>
                Ubuntu Nursing Network complies with the Protection of Personal Information Act (POPIA). We are committed to protecting the personal and sensitive information of our clients, healthcare partners, and nursing professionals. All personal information collected during onboarding and operational processes is securely stored, processed only for legitimate business purposes, and never shared with unauthorised third parties.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">Terms & Conditions</h2>
              <ol className="list-decimal pl-5 space-y-3">
                <li>Ubuntu Nursing Network provides independent contractor nursing professionals to healthcare facilities and private clients.</li>
                <li>All nurses placed through the agency maintain independent contractor status and remain responsible for maintaining valid SANC registration and professional indemnity where required.</li>
                <li>Healthcare facilities are responsible for providing a safe working environment and ensuring adequate supervision and orientation where necessary.</li>
                <li>Client facilities agree to notify Ubuntu Nursing Network of any incidents, complaints, or performance concerns regarding placed staff.</li>
                <li>Payment terms and placement agreements will be defined in the service level agreement between Ubuntu Nursing Network and the client organisation.</li>
                <li>Ubuntu Nursing Network reserves the right to replace nursing personnel where required to maintain service quality and patient care standards.</li>
              </ol>
            </section>

            <section className="bg-primary text-white pt-6 pb-8 px-6 rounded-3xl shadow-2xl max-w-2xl mx-auto">
              <h2 className="text-xl font-bold mb-4 text-center">Contact Information</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Building2 className="w-5 h-5 text-secondary shrink-0" />
                    <div>
                      <p className="text-[10px] text-white/50 uppercase tracking-wider">Agency Name</p>
                      <p className="font-bold text-sm">Ubuntu Nursing Network</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-secondary shrink-0" />
                    <div>
                      <p className="text-[10px] text-white/50 uppercase tracking-wider">Service Areas</p>
                      <p className="font-bold text-sm">All 9 Provinces of South Africa</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-secondary shrink-0" />
                    <div>
                      <p className="text-[10px] text-white/50 uppercase tracking-wider">Email</p>
                      <p className="font-bold text-sm">info@ubuntunursing.co.za</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-secondary shrink-0" />
                    <div>
                      <p className="text-[10px] text-white/50 uppercase tracking-wider">Phone</p>
                      <p className="font-bold text-sm">+27 63 136 4717</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-6 pt-6 border-t border-white/10 flex justify-center">
                <div className="flex items-center gap-3">
                  <Globe className="w-5 h-5 text-secondary shrink-0" />
                  <p className="font-bold text-sm">www.ubuntunursing.co.za</p>
                </div>
              </div>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
