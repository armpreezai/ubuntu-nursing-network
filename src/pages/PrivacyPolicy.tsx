import { motion } from "motion/react";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

export default function PrivacyPolicy() {
  return (
    <div className="pt-40 pb-24">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div {...fadeIn} className="prose prose-slate max-w-none">
          <h1 className="text-4xl font-bold mb-8 text-primary">Privacy Policy</h1>
          <p className="text-sm text-charcoal/50 mb-8">Effective Date: March 12, 2026</p>
          
          <div className="space-y-8 text-charcoal/80 leading-relaxed">
            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">1. Introduction</h2>
              <p>
                Ubuntu Nursing Network ("we", "our", or "us") respects your privacy and is committed to protecting your personal information in accordance with the Protection of Personal Information Act.
              </p>
              <p className="mt-4">
                This Privacy Policy explains how we collect, use, store, and protect personal information from healthcare professionals, clients, and website visitors.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">2. Information We Collect</h2>
              <p>We may collect and process the following personal information:</p>
              
              <div className="mt-4 space-y-4">
                <div>
                  <h3 className="font-bold text-secondary">Healthcare Professionals</h3>
                  <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li>Full name</li>
                    <li>ID or passport number</li>
                    <li>Contact details</li>
                    <li>Professional qualifications</li>
                    <li>SANC registration number</li>
                    <li>Employment history</li>
                    <li>Banking details for payment</li>
                    <li>Background check information</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-bold text-secondary">Clients / Healthcare Facilities</h3>
                  <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li>Facility name</li>
                    <li>Contact person</li>
                    <li>Business contact details</li>
                    <li>Staffing requirements</li>
                    <li>Contractual agreements</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-bold text-secondary">Website Visitors</h3>
                  <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li>Name and email address</li>
                    <li>Phone number</li>
                    <li>Website usage information</li>
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">3. How We Use Your Information</h2>
              <p>We use personal information for the following purposes:</p>
              <ul className="list-disc pl-5 mt-2 space-y-1">
                <li>Verifying professional credentials with the South African Nursing Council</li>
                <li>Processing employment or contractor applications</li>
                <li>Matching nurses with healthcare facilities</li>
                <li>Managing contracts and service delivery</li>
                <li>Payroll and contractor payments</li>
                <li>Compliance with healthcare regulations</li>
                <li>Communication with clients and healthcare professionals</li>
                <li>Improving our services and website functionality</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">4. Sharing of Information</h2>
              <p>We may share personal information with:</p>
              <ul className="list-disc pl-5 mt-2 space-y-1">
                <li>Healthcare facilities requesting staff placements</li>
                <li>Regulatory authorities such as the South African Nursing Council</li>
                <li>Background screening providers</li>
                <li>Payroll and financial service providers</li>
                <li>Legal or regulatory authorities when required by law</li>
              </ul>
              <p className="mt-4 font-bold">We will never sell personal information to third parties.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">5. Data Security</h2>
              <p>Ubuntu Nursing Network takes appropriate technical and organisational measures to protect personal information, including:</p>
              <ul className="list-disc pl-5 mt-2 space-y-1">
                <li>Secure data storage systems</li>
                <li>Access controls</li>
                <li>Encrypted communications where possible</li>
                <li>Limited staff access to personal data</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">6. Data Retention</h2>
              <p>We retain personal information only for as long as necessary to:</p>
              <ul className="list-disc pl-5 mt-2 space-y-1">
                <li>Fulfil contractual obligations</li>
                <li>Comply with regulatory requirements</li>
                <li>Resolve disputes</li>
                <li>Maintain employment records</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">7. Your Rights</h2>
              <p>Under the Protection of Personal Information Act, you have the right to:</p>
              <ul className="list-disc pl-5 mt-2 space-y-1">
                <li>Access your personal information</li>
                <li>Request correction of inaccurate data</li>
                <li>Request deletion of your personal information</li>
                <li>Withdraw consent for processing where applicable</li>
              </ul>
              <p className="mt-4">Requests can be submitted to Ubuntu Nursing Network using the contact information below.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">8. Cookies and Website Tracking</h2>
              <p>Our website may use cookies to improve user experience, track website performance, and analyse visitor behaviour.</p>
              <p className="mt-2">Users may disable cookies through their browser settings.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">9. Contact Information</h2>
              <p>For privacy-related inquiries, please contact:</p>
              <div className="mt-4 p-6 bg-bg-light rounded-2xl border border-black/5">
                <p className="font-bold">Ubuntu Nursing Network</p>
                <p>Email: info@ubuntunursing.co.za</p>
                <p>Phone: 063 136 4717</p>
                <p>Location: South Africa</p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">10. Policy Updates</h2>
              <p>Ubuntu Nursing Network reserves the right to update this Privacy Policy when required by law or operational changes.</p>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
