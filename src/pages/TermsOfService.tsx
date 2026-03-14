import { motion } from "motion/react";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

export default function TermsOfService() {
  return (
    <div className="pt-40 pb-24">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div {...fadeIn} className="prose prose-slate max-w-none">
          <h1 className="text-4xl font-bold mb-8 text-primary">Terms of Service</h1>
          <p className="text-sm text-charcoal/50 mb-8">Effective Date: March 12, 2026</p>
          
          <div className="space-y-8 text-charcoal/80 leading-relaxed">
            <p>These Terms of Service govern the use of services provided by Ubuntu Nursing Network.</p>

            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">1. Services</h2>
              <p>
                Ubuntu Nursing Network provides healthcare staffing services by connecting qualified nursing professionals with healthcare facilities requiring temporary or contract-based staff.
              </p>
              <p className="mt-4">
                All professionals must maintain valid registration with the South African Nursing Council.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">2. Independent Contractors</h2>
              <p>Healthcare professionals placed by Ubuntu Nursing Network operate as independent contractors unless otherwise specified.</p>
              <p className="mt-4">Contractors are responsible for:</p>
              <ul className="list-disc pl-5 mt-2 space-y-1">
                <li>Maintaining valid professional registrations</li>
                <li>Maintaining professional indemnity where applicable</li>
                <li>Complying with healthcare facility policies</li>
                <li>Providing accurate credentials</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">3. Client Responsibilities</h2>
              <p>Healthcare facilities using Ubuntu Nursing Network services agree to:</p>
              <ul className="list-disc pl-5 mt-2 space-y-1">
                <li>Provide a safe working environment</li>
                <li>Clearly communicate staffing requirements</li>
                <li>Treat agency staff with professional respect</li>
                <li>Report performance concerns promptly</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">4. Verification and Compliance</h2>
              <p>Ubuntu Nursing Network verifies all healthcare professionals through:</p>
              <ul className="list-disc pl-5 mt-2 space-y-1">
                <li>Credential checks</li>
                <li>Verification with the South African Nursing Council</li>
                <li>Background and identity checks where required</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">5. Payment Terms</h2>
              <p>Payment terms will be outlined in the Service Level Agreement (SLA) between Ubuntu Nursing Network and the healthcare facility.</p>
              <p className="mt-2">Late payments may incur administrative or interest charges.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">6. Professional Conduct</h2>
              <p>All nurses and healthcare professionals must adhere to:</p>
              <ul className="list-disc pl-5 mt-2 space-y-1">
                <li>Ethical nursing practices</li>
                <li>Patient confidentiality laws</li>
                <li>Facility protocols</li>
                <li>Professional standards established by the South African Nursing Council</li>
              </ul>
              <p className="mt-4">Failure to comply may result in termination of contract.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">7. Liability</h2>
              <p>Ubuntu Nursing Network acts as a staffing intermediary and shall not be liable for:</p>
              <ul className="list-disc pl-5 mt-2 space-y-1">
                <li>Clinical decisions made by healthcare professionals</li>
                <li>Workplace conditions at client facilities</li>
                <li>Independent contractor negligence beyond our control</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">8. Termination</h2>
              <p>Either party may terminate service agreements in accordance with the notice period specified in the SLA.</p>
              <p className="mt-2">Ubuntu Nursing Network reserves the right to remove healthcare professionals or terminate services if professional standards are violated.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">9. Confidentiality</h2>
              <p>All parties must maintain strict confidentiality regarding:</p>
              <ul className="list-disc pl-5 mt-2 space-y-1">
                <li>Patient information</li>
                <li>Medical records</li>
                <li>Facility operations</li>
                <li>Business agreements</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">10. Governing Law</h2>
              <p>These Terms shall be governed by the laws of the South Africa.</p>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
