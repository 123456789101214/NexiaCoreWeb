import React from "react";

export const policyData = {
  refund: {
    title: "Refund Policy",
    lastUpdated: "October 2026",
    content: (
      <div className="space-y-6 text-slate-300 text-sm leading-relaxed">
        <section>
          <h4 className="text-white font-semibold text-base mb-2">Strict No-Refund Policy</h4>
          <p>
            At NodeXstack Software Solutions (provider of the NexiaCore SaaS platform), we operate on a strict 
            <span className="text-white font-medium"> No Refund policy</span> for all software subscriptions and lifetime licenses.
          </p>
        </section>
        
        <section>
          <h4 className="text-white font-semibold text-base mb-2">Pre-Purchase Transparency & Agreement</h4>
          <p>
            We are committed to complete transparency. Before any payment is processed, our team ensures that clients are provided with all necessary information, comprehensive system details, and clear demonstrations of the NexiaCore platform. We require all clients to review these details and sign a formal agreement.
          </p>
          <p className="mt-2">
            Because we ensure that clients have complete clarity and have granted their full approval prior to onboarding, all payments collected via PayHere—whether for the monthly Pro subscription or the one-time Enterprise lifetime license—are final and non-refundable.
          </p>
        </section>

        <section>
          <h4 className="text-white font-semibold text-base mb-2">Account Cancellation</h4>
          <p>
            For clients on the monthly Pro subscription, you may cancel your subscription at any time to prevent future billing. However, no prorated refunds will be issued for the remainder of the current billing cycle, and you will retain access to the system until the current 30-day cycle concludes.
          </p>
        </section>
      </div>
    ),
  },
  privacy: {
    title: "Privacy Policy",
    lastUpdated: "October 2026",
    content: (
      <div className="space-y-6 text-slate-300 text-sm leading-relaxed">
        <section>
          <h4 className="text-white font-semibold text-base mb-2">Information We Collect</h4>
          <p className="mb-2">
            At NodeXstack Software Solutions (https://www.nexiacore.shop), we collect specific personal and business information necessary to provision and maintain your B2B software services. This includes:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong className="text-white font-medium">Business Identification:</strong> Owner name, registered business name, email address, and contact numbers provided during the NexiaCore registration process.</li>
            <li><strong className="text-white font-medium">Billing Information:</strong> Payment details required to process subscriptions. Note: All secure payment data is handled directly by our trusted third-party payment processor, PayHere. We do not store your credit card or bank credentials on our servers.</li>
            <li><strong className="text-white font-medium">System Usage Data:</strong> Diagnostic and usage metrics collected automatically to ensure the security, stability, and performance of your cloud-based POS and Inventory Management system.</li>
          </ul>
        </section>

        <section>
          <h4 className="text-white font-semibold text-base mb-2">Use of Information</h4>
          <p className="mb-2">We utilize your data exclusively to:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Instantly provision and activate your NexiaCore Pro or Enterprise license upon payment verification.</li>
            <li>Provide technical support, system updates, and account management services.</li>
            <li>Maintain the security of your retail data and prevent unauthorized access.</li>
          </ul>
        </section>

        <section>
          <h4 className="text-white font-semibold text-base mb-2">Information Sharing & Security</h4>
          <p>
            We do not sell, trade, or transfer your business data to outside parties. We implement enterprise-grade security measures to protect your inventory and sales data. Information is only shared with trusted service providers (like PayHere) strictly for the purpose of facilitating your SaaS subscription.
          </p>
        </section>
      </div>
    ),
  },
  terms: {
    title: "Terms and Conditions",
    lastUpdated: "October 2026",
    content: (
      <div className="space-y-6 text-slate-300 text-sm leading-relaxed">
        <section>
          <h4 className="text-white font-semibold text-base mb-2">1. Enterprise & SaaS Usage Agreement</h4>
          <p>
            By registering for NexiaCore (https://www.nexiacore.shop) and submitting payment to NodeXstack Software Solutions, you agree to these terms. NexiaCore is a B2B cloud-based POS and Inventory Management SaaS platform designed for retail SMEs.
          </p>
        </section>

        <section>
          <h4 className="text-white font-semibold text-base mb-2">2. Services and Payment</h4>
          <ul className="list-disc pl-5 space-y-2 mb-2">
            <li><strong className="text-white font-medium">Pro Plan:</strong> Billed as a recurring monthly subscription.</li>
            <li><strong className="text-white font-medium">Enterprise Plan:</strong> Billed as a one-time payment for a lifetime software license.</li>
          </ul>
          <p>
            All payments are securely processed via PayHere. Upon successful payment verification via webhook, your premium features are instantly activated. As detailed in our Refund Policy, all payments are final and non-refundable following the execution of the pre-purchase client agreement.
          </p>
        </section>

        <section>
          <h4 className="text-white font-semibold text-base mb-2">3. Account Security and Responsibilities</h4>
          <p>
            You are fully responsible for maintaining the confidentiality of your NexiaCore login credentials. NodeXstack Software Solutions is not liable for any data breaches or losses resulting from compromised client passwords or unauthorized access at the retail storefront level.
          </p>
        </section>

        <section>
          <h4 className="text-white font-semibold text-base mb-2">4. Intellectual Property</h4>
          <p>
            The NexiaCore platform, including its codebase, UI/UX design, architecture, and branding, remains the exclusive intellectual property of NodeXstack Software Solutions. Purchasing a Pro subscription or Enterprise license grants you the right to use the software for your business operations; it does not grant ownership of the software source code or the right to resell, distribute, or reverse-engineer the platform.
          </p>
        </section>

        <section>
          <h4 className="text-white font-semibold text-base mb-2">5. Service Availability and Limitation of Liability</h4>
          <p>
            While we work to keep the service available, NexiaCore is a cloud-hosted platform dependent on external web infrastructure. NodeXstack Software Solutions shall not be held liable for indirect, incidental, or consequential damages—including loss of profits or inventory data discrepancies—arising from temporary service interruptions or internet connectivity failures at your retail location.
          </p>
        </section>
      </div>
    ),
  },
};