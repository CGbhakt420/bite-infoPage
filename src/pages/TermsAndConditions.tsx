import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const TermsAndConditions = () => {
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Terms and Conditions | Bite - Digital QR Ordering</title>
        <meta name="description" content="Terms and Conditions for Bite - Digital QR Ordering platform by Dequeue Retail Technologies Pvt Ltd. Read our terms of service." />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://info.bite.dequeue.co.in/terms-and-conditions" />
      </Helmet>

      <Navbar onCtaClick={() => {}} />

      <main className="container mx-auto px-6 py-16 max-w-4xl">
        <h1 className="text-4xl font-bold mb-8 text-center">Terms and Conditions</h1>

        <div className="prose prose-lg max-w-none">
          <p className="text-sm text-muted-foreground mb-8">
            Last updated: March 10, 2026
          </p>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">1. Acceptance of Terms</h2>
            <p className="mb-4">
              Welcome to Bite, a digital QR ordering platform operated by Dequeue Retail Technologies Pvt Ltd ("Company," "we," "our," or "us"). These Terms and Conditions ("Terms") govern your use of our website, mobile application, and services (collectively, the "Services"). By accessing or using our Services, you agree to be bound by these Terms.
            </p>
            <p className="mb-4">
              If you do not agree to these Terms, please do not use our Services.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">2. Description of Services</h2>
            <p className="mb-4">
              Bite provides a digital QR ordering platform that enables restaurants to offer contactless ordering solutions to their customers. Our Services include:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>QR code generation and management</li>
              <li>Digital menu creation and customization</li>
              <li>Order processing and management</li>
              <li>Payment processing integration</li>
              <li>Analytics and reporting tools</li>
              <li>Customer support services</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">3. User Accounts</h2>
            <h3 className="text-xl font-medium mb-2">3.1 Account Registration</h3>
            <p className="mb-4">
              To access certain features of our Services, you may need to create an account. You agree to provide accurate, current, and complete information during the registration process and to update such information to keep it accurate, current, and complete.
            </p>

            <h3 className="text-xl font-medium mb-2">3.2 Account Security</h3>
            <p className="mb-4">
              You are responsible for safeguarding your account credentials and for all activities that occur under your account. You must immediately notify us of any unauthorized use of your account.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">4. Acceptable Use Policy</h2>
            <p className="mb-4">You agree not to use our Services:</p>
            <ul className="list-disc pl-6 mb-4">
              <li>For any unlawful purpose or to solicit others to perform unlawful acts</li>
              <li>To violate any international, federal, provincial, or state regulations, rules, laws, or local ordinances</li>
              <li>To infringe upon or violate our intellectual property rights or the intellectual property rights of others</li>
              <li>To harass, abuse, insult, harm, defame, slander, disparage, intimidate, or discriminate</li>
              <li>To submit false or misleading information</li>
              <li>To interfere with or circumvent the security features of the Services</li>
              <li>To use any automated system to access our Services without permission</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">5. Intellectual Property Rights</h2>
            <p className="mb-4">
              The Services and their original content, features, and functionality are and will remain the exclusive property of Dequeue Retail Technologies Pvt Ltd and its licensors. The Services are protected by copyright, trademark, and other laws.
            </p>
            <p className="mb-4">
              Our trademarks and trade dress may not be used in connection with any product or service without our prior written consent.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">6. Payment Terms</h2>
            <h3 className="text-xl font-medium mb-2">6.1 Fees</h3>
            <p className="mb-4">
              Some aspects of our Services may be provided for a fee. You agree to pay all applicable fees as described on our website or in communications with you.
            </p>

            <h3 className="text-xl font-medium mb-2">6.2 Payment Processing</h3>
            <p className="mb-4">
              Payment processing services may be provided by third-party payment processors. We are not responsible for the actions or omissions of these third parties.
            </p>

            <h3 className="text-xl font-medium mb-2">6.3 Refunds</h3>
            <p className="mb-4">
              Refund policies will be communicated at the time of purchase or as otherwise specified in our agreements with you.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">7. Termination</h2>
            <p className="mb-4">
              We may terminate or suspend your account and access to our Services immediately, without prior notice or liability, for any reason, including breach of these Terms.
            </p>
            <p className="mb-4">
              Upon termination, your right to use the Services will cease immediately.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">8. Disclaimer of Warranties</h2>
            <p className="mb-4">
              Our Services are provided on an "AS IS" and "AS AVAILABLE" basis. We make no representations or warranties of any kind, express or implied, as to the operation of our Services or the information, content, or materials included therein.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">9. Limitation of Liability</h2>
            <p className="mb-4">
              In no event shall Dequeue Retail Technologies Pvt Ltd, its directors, employees, or agents be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or related to your use of the Services.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">10. Indemnification</h2>
            <p className="mb-4">
              You agree to defend, indemnify, and hold harmless Dequeue Retail Technologies Pvt Ltd and its licensee and licensors, and their employees, contractors, agents, officers and directors, from and against any and all claims, damages, obligations, losses, liabilities, costs or debt, and expenses.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">11. Governing Law</h2>
            <p className="mb-4">
              These Terms shall be interpreted and governed by the laws of India, without regard to its conflict of law provisions.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">12. Changes to Terms</h2>
            <p className="mb-4">
              We reserve the right to modify or replace these Terms at any time. If a revision is material, we will try to provide at least 30 days notice prior to any new terms taking effect.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">13. Contact Information</h2>
            <p className="mb-4">
              If you have any questions about these Terms and Conditions, please contact us:
            </p>
            <div className="bg-muted p-4 rounded-lg">
              <p><strong>Dequeue Retail Technologies Pvt Ltd</strong></p>
              <p>Email: legal@bite.com</p>
              <p>Phone: [Your contact number]</p>
              <p>Address: [Your business address]</p>
            </div>
          </section>
        </div>
      </main>

      <Footer onCtaClick={() => {}} />
    </div>
  );
};

export default TermsAndConditions;