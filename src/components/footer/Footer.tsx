import Link from "next/link";
import { BUSINESS } from "@/constants/business";
import { refundPolicy, terms } from "@/constants/policyData";

export default function Footer() {
  return (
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
              The high-performance POS and operations platform built specifically for modern Sri Lankan retail.
            </p>
            <div className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
              Made with <span className="text-red-500">❤️</span> in Sri Lanka 🇱🇰
            </div>
          </div>

          {/* Product */}
          <div>
            <h4 className="font-bold text-white mb-4">Product</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><Link href="/#features" className="hover:text-white transition-colors">Features</Link></li>
              <li><Link href="/#pricing" className="hover:text-white transition-colors">Pricing</Link></li>
              <li><Link href="/#solutions" className="hover:text-white transition-colors">Solutions</Link></li>
              <li><a href="https://app.nexiacore.shop/downloads/NexiaCore-POS.apk" className="hover:text-white transition-colors">Android App</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-bold text-white mb-4">Company</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><Link href="/#about" className="hover:text-white transition-colors">About</Link></li>
              <li><a href="https://wa.me/94773205206?text=Hello%20NexiaCore%2C%20I%20have%20a%20question." target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-bold text-white mb-4">Legal</h4>
            <ul className="space-y-3 text-sm text-slate-400 flex flex-col items-start">
              <li>
                {/* One privacy notice for the website and the system, kept up to date in the POS project */}
                <a href="https://app.nexiacore.shop/privacy" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li><Link href={terms.path} className="hover:text-white transition-colors">Terms and Conditions</Link></li>
              <li><Link href={refundPolicy.path} className="hover:text-white transition-colors">Refund Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between pt-8 border-t border-slate-800 text-sm text-slate-400 gap-6">
          <address className="space-y-1 not-italic">
            <p className="font-bold text-white">{BUSINESS.name}</p>
            <p>{BUSINESS.address}</p>
            <p><a href={BUSINESS.phoneLink} className="hover:text-white transition-colors">{BUSINESS.phone}</a></p>
            <p><a href={`mailto:${BUSINESS.email}`} className="hover:text-white transition-colors break-all">{BUSINESS.email}</a></p>
          </address>
          <p>© {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.</p>
        </div>

      </div>
    </footer>
  );
}
