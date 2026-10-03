"use client";

import Link from "next/link";
import { useState, useEffect, useRef, type ReactNode } from "react";

// ━━━ TYPES ━━━
type PolicyType = "privacy" | "terms" | "refund" | null;

interface PolicyContent {
  title: string;
  lastUpdated: string;
  content: ReactNode;
}

// ━━━ POLICY DATA ━━━
const policies: Record<NonNullable<PolicyType>, PolicyContent> = {
  refund: {
    title: "Refund Policy",
    lastUpdated: "October 2026",
    content: (
      <div className="space-y-6 text-slate-600 text-sm leading-relaxed">
        <p className="font-medium text-slate-900 text-base">Strict No-Refund Policy</p>
        <p>
          At NodeXstack Software Solutions (provider of the NexiaCore SaaS
          platform), we operate on a strict No Refund policy for all software
          subscriptions and lifetime licenses.
        </p>

        <h3 className="text-slate-900 font-semibold text-base pt-2">
          Pre-Purchase Transparency & Agreement
        </h3>
        <p>
          We are committed to complete transparency. Before any payment is
          processed, our team ensures that clients are provided with all
          necessary information, comprehensive system details, and clear
          demonstrations of the NexiaCore platform. We require all clients to
          review these details and sign a formal agreement.
        </p>
        <p>
          Because we ensure that clients have complete clarity and have granted
          their full approval prior to onboarding, all payments collected via
          PayHere—whether for the monthly Pro subscription or the one-time
          Enterprise lifetime license—are final and non-refundable.
        </p>

        <h3 className="text-slate-900 font-semibold text-base pt-2">
          Account Cancellation
        </h3>
        <p>
          For clients on the monthly Pro subscription, you may cancel your
          subscription at any time to prevent future billing. However, no
          prorated refunds will be issued for the remainder of the current
          billing cycle, and you will retain access to the system until the
          current 30-day cycle concludes.
        </p>
      </div>
    ),
  },
  privacy: {
    title: "Privacy Policy",
    lastUpdated: "October 2026",
    content: (
      <div className="space-y-6 text-slate-600 text-sm leading-relaxed">
        <h3 className="text-slate-900 font-semibold text-base">Information We Collect</h3>
        <p>
          At NodeXstack Software Solutions (https://www.nexiacore.shop), we
          collect specific personal and business information necessary to
          provision and maintain your B2B software services. This includes:
        </p>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong className="text-slate-900 font-medium">Business Identification:</strong>{" "}
            Owner name, registered business name, email address, and contact
            numbers provided during the NexiaCore registration process.
          </li>
          <li>
            <strong className="text-slate-900 font-medium">Billing Information:</strong>{" "}
            Payment details required to process subscriptions. Note: All secure
            payment data is handled directly by our trusted third-party payment
            processor, PayHere. We do not store your credit card or bank
            credentials on our servers.
          </li>
          <li>
            <strong className="text-slate-900 font-medium">System Usage Data:</strong>{" "}
            Diagnostic and usage metrics collected automatically to ensure the
            security, stability, and performance of your cloud-based POS and
            Inventory Management system.
          </li>
        </ul>

        <h3 className="text-slate-900 font-semibold text-base pt-2">Use of Information</h3>
        <p>We utilize your data exclusively to:</p>
        <ul className="list-disc pl-5 space-y-2">
          <li>Instantly provision and activate your NexiaCore Pro or Enterprise license upon payment verification.</li>
          <li>Provide technical support, system updates, and account management services.</li>
          <li>Maintain the security of your retail data and prevent unauthorized access.</li>
        </ul>

        <h3 className="text-slate-900 font-semibold text-base pt-2">Information Sharing & Security</h3>
        <p>
          We do not sell, trade, or transfer your business data to outside
          parties. We implement enterprise-grade security measures to protect
          your inventory and sales data. Information is only shared with trusted
          service providers (like PayHere) strictly for the purpose of
          facilitating your SaaS subscription.
        </p>
      </div>
    ),
  },
  terms: {
    title: "Terms and Conditions",
    lastUpdated: "October 2026",
    content: (
      <div className="space-y-6 text-slate-600 text-sm leading-relaxed">
        <h3 className="text-slate-900 font-semibold text-base">1. Enterprise & SaaS Usage Agreement</h3>
        <p>
          By registering for NexiaCore (https://www.nexiacore.shop) and
          submitting payment to NodeXstack Software Solutions, you agree to
          these terms. NexiaCore is a B2B cloud-based POS and Inventory
          Management SaaS platform designed for retail SMEs.
        </p>

        <h3 className="text-slate-900 font-semibold text-base pt-2">2. Services and Payment</h3>
        <ul className="list-disc pl-5 space-y-2">
          <li><strong className="text-slate-900 font-medium">Pro Plan:</strong> Billed as a recurring monthly subscription.</li>
          <li><strong className="text-slate-900 font-medium">Enterprise Plan:</strong> Billed as a one-time payment for a lifetime software license.</li>
        </ul>
        <p>
          All payments are securely processed via PayHere. Upon successful
          payment verification via webhook, your premium features are instantly
          activated. As detailed in our Refund Policy, all payments are final
          and non-refundable following the execution of the pre-purchase client
          agreement.
        </p>

        <h3 className="text-slate-900 font-semibold text-base pt-2">3. Account Security and Responsibilities</h3>
        <p>
          You are fully responsible for maintaining the confidentiality of your
          NexiaCore login credentials. NodeXstack Software Solutions is not
          liable for any data breaches or losses resulting from compromised
          client passwords or unauthorized access at the retail storefront level.
        </p>

        <h3 className="text-slate-900 font-semibold text-base pt-2">4. Intellectual Property</h3>
        <p>
          The NexiaCore platform, including its codebase, UI/UX design,
          architecture, and branding, remains the exclusive intellectual
          property of NodeXstack Software Solutions. Purchasing a Pro
          subscription or Enterprise license grants you the right to use the
          software for your business operations; it does not grant ownership of
          the software source code or the right to resell, distribute, or
          reverse-engineer the platform.
        </p>

        <h3 className="text-slate-900 font-semibold text-base pt-2">5. Service Availability and Limitation of Liability</h3>
        <p>
          While we strive for 99.9% uptime, NexiaCore is a cloud-hosted
          platform dependent on external web infrastructure. NodeXstack Software
          Solutions shall not be held liable for indirect, incidental, or
          consequential damages—including loss of profits or inventory data
          discrepancies—arising from temporary service interruptions or internet
          connectivity failures at your retail location.
        </p>
      </div>
    ),
  },
};

// ━━━ ICONS ━━━
const FacebookIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
);
const InstagramIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg>
);
const LinkedinIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></svg>
);
const GithubIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3-.3 6-1.5 6-6.5a5.5 5.5 0 0 0-1.5-3.8 5.5 5.5 0 0 0 0-3.8s-1.3-.4-4 1.5a13.2 13.2 0 0 0-7 0C4.3 1.6 3 2 3 2a5.5 5.5 0 0 0 0 3.8A5.5 5.5 0 0 0 1.5 10.5c0 5 3 6.2 6 6.5a4.8 4.8 0 0 0-1 3.2v4" /><path d="M9 18c-4.5 1.5-5-2.5-7-3" /></svg>
);
const CloseIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
);

export default function Footer() {
  const [activePolicy, setActivePolicy] = useState<PolicyType>(null);
  
  // Ref for the scrollable container inside the modal
  const scrollRef = useRef<HTMLDivElement>(null);

  // ━━━ CUSTOM SCROLL & KEYBOARD LOGIC ━━━
  useEffect(() => {
    if (!activePolicy) return;

  const html = document.documentElement;
  const body = document.body;
  const prevHtml = html.style.overflow;
  const prevBody = body.style.overflow;
  html.style.overflow = "hidden";
  body.style.overflow = "hidden";
    const scrollEl = scrollRef.current;

    // 1. Keyboard Hijack (Smooth Scrolling)
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActivePolicy(null);
        return;
      }

      if (!scrollEl) return;

      const scrollStep = 120; // Smooth pixel jump for arrows
      const pageStep = scrollEl.clientHeight * 0.8; // 80% of view height for Page keys

      switch (e.key) {
        case "ArrowDown":
          e.preventDefault();
          scrollEl.scrollBy({ top: scrollStep, behavior: "smooth" });
          break;
        case "ArrowUp":
          e.preventDefault();
          scrollEl.scrollBy({ top: -scrollStep, behavior: "smooth" });
          break;
        case "PageDown":
        case " ": // Spacebar
          e.preventDefault();
          scrollEl.scrollBy({ top: pageStep, behavior: "smooth" });
          break;
        case "PageUp":
          e.preventDefault();
          scrollEl.scrollBy({ top: -pageStep, behavior: "smooth" });
          break;
        case "Home":
          e.preventDefault();
          scrollEl.scrollTo({ top: 0, behavior: "smooth" });
          break;
        case "End":
          e.preventDefault();
          scrollEl.scrollTo({ top: scrollEl.scrollHeight, behavior: "smooth" });
          break;
      }
    };

    // 2. Mouse Wheel Hijack (Bypasses custom cursor pointer-events issue)
    const handleWheel = (e: WheelEvent) => {
      // Don't intercept if zooming (Ctrl + wheel)
      if (!scrollEl || e.ctrlKey) return; 
      
      e.preventDefault(); // Stop native behavior that might be hitting the cursor element
      e.stopPropagation();
      // We use exact deltaY direct assignment. This maps perfectly to both 
      // notched mouse wheels and smooth Mac trackpad gestures natively.
      scrollEl.scrollTop += e.deltaY;
    };

    // Attach globally with passive: false so we can successfully preventDefault
    window.addEventListener("keydown", handleKeyDown, { passive: false });
    window.addEventListener("wheel", handleWheel, { passive: false, capture: true });

    return () => {
    html.style.overflow = prevHtml;
    body.style.overflow = prevBody;
    window.removeEventListener("keydown", handleKeyDown);
    window.removeEventListener("wheel", handleWheel, { capture: true });
  };
}, [activePolicy]);

  return (
    <>
      <footer className="bg-slate-900 pt-20 pb-10 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-8 mb-16">
            
            {/* Brand Col */}
            <div className="col-span-2 md:col-span-1">
              <Link href="/" className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 rounded bg-blue-600 flex items-center justify-center">
                  <span className="text-white font-bold text-xs">N</span>
                </div>
                <span className="font-bold text-lg text-white">NexiaCore</span>
              </Link>
              <p className="text-sm text-slate-400 mb-6 max-w-xs">
                The high-performance POS and operations platform built specifically
                for modern Sri Lankan retail.
              </p>
              <div className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                Made with <span className="text-red-500">❤️</span> in Sri Lanka 🇱🇰
              </div>
            </div>

            {/* Product */}
            <div>
              <h4 className="font-bold text-white mb-4">Product</h4>
              <ul className="space-y-3 text-sm text-slate-400">
                <li><Link href="#features" className="hover:text-white transition-colors">Features</Link></li>
                <li><Link href="#pricing" className="hover:text-white transition-colors">Pricing</Link></li>
                <li><Link href="#solutions" className="hover:text-white transition-colors">Solutions</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Changelog</Link></li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="font-bold text-white mb-4">Company</h4>
              <ul className="space-y-3 text-sm text-slate-400">
                <li><Link href="#" className="hover:text-white transition-colors">About Us</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Blog</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Careers</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Contact</Link></li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="font-bold text-white mb-4">Legal</h4>
              <ul className="space-y-3 text-sm text-slate-400">
                <li>
                  <button onClick={() => setActivePolicy("privacy")} className="hover:text-white transition-colors text-left w-full">
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button onClick={() => setActivePolicy("terms")} className="hover:text-white transition-colors text-left w-full">
                    Terms & Conditions
                  </button>
                </li>
                <li>
                  <button onClick={() => setActivePolicy("refund")} className="hover:text-white transition-colors text-left w-full">
                    Refund Policy
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-slate-800 text-sm text-slate-500 gap-4">
            <p>© {new Date().getFullYear()} NexiaCore. All rights reserved.</p>
            <div className="flex gap-4">
              <Link href="#" className="hover:text-white transition-colors"><LinkedinIcon /></Link>
              <Link href="#" className="hover:text-white transition-colors"><FacebookIcon /></Link>
              <Link href="#" className="hover:text-white transition-colors"><InstagramIcon /></Link>
              <Link href="#" className="hover:text-white transition-colors"><GithubIcon /></Link>
            </div>
          </div>
        </div>
      </footer>

      {/* ━━━ PREMIUM POLICY MODAL ━━━ */}
      {activePolicy && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 sm:py-12">
          
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity duration-300"
            onClick={() => setActivePolicy(null)}
            aria-hidden="true"
          />
          
          {/* Modal Container */}
          <div 
            role="dialog" 
            aria-modal="true"
            className="relative w-full max-w-2xl max-h-full sm:max-h-[85vh] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200 ease-out"
          >
            {/* Header */}
            <header className="px-6 py-5 border-b border-slate-100 flex justify-between items-center bg-white/90 backdrop-blur z-10">
              <div>
                <h2 className="text-xl font-bold text-slate-900 tracking-tight">
                  {policies[activePolicy].title}
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Last updated: {policies[activePolicy].lastUpdated}
                </p>
              </div>
              <button
                onClick={() => setActivePolicy(null)}
                className="p-2 -mr-2 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-slate-900"
                aria-label="Close modal"
              >
                <CloseIcon />
              </button>
            </header>

            {/* 
                Scrollable Content Area 
                Added `scrollbar-width: none` logic to completely hide native scrollbars 
                for a minimalist look that plays nicely with your custom cursor.
            */}
            <div 
              ref={scrollRef}
              className="p-6 sm:p-8 overflow-y-auto overscroll-contain [&::-webkit-scrollbar]:hidden [scrollbar-width:none] [-ms-overflow-style:none]"
            >
              {policies[activePolicy].content}
            </div>
            
            {/* Footer Action */}
            <footer className="px-6 py-4 border-t border-slate-100 bg-slate-50 flex justify-end">
              <button 
                onClick={() => setActivePolicy(null)}
                className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-900"
              >
                I Understand
              </button>
            </footer>
          </div>
        </div>
      )}
    </>
  );
}