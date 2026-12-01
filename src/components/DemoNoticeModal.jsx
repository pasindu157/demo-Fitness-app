import { useState } from "react";
import {
  X,
  Code2,
  Mail,
  Phone,
  Globe,
  Sparkles,
  ArrowRight,
} from "lucide-react";

export default function DemoNoticeModal() {
  const [open, setOpen] = useState(true);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={() => setOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
    >
      <div
        className="relative w-full max-w-lg bg-[#141414] border border-[#2A2A2A] rounded-2xl p-6 sm:p-8 shadow-2xl shadow-black/80 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top accent bar */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#FF5722] via-[#FF7043] to-[#E64A19]" />

        {/* Close button */}
        <button
          onClick={() => setOpen(false)}
          aria-label="Close demo notice"
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#1F1F1F] border border-[#2A2A2A] flex items-center justify-center text-[#888888] hover:text-white hover:border-[#FF5722]/60 transition-colors"
        >
          <X size={18} />
        </button>

        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-[#FF5722]/10 border border-[#FF5722]/30 text-[#FF5722] text-xs font-semibold uppercase tracking-widest px-3.5 py-1.5 rounded-full mb-4">
          <Sparkles size={13} />
          Interactive Demo Preview
        </div>

        {/* Title */}
        <h2
          id="demo-modal-title"
          style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          className="text-4xl sm:text-5xl text-white leading-none tracking-wide mb-3"
        >
          WELCOME TO <span className="text-[#FF5722]">IRONPEAK</span> DEMO
        </h2>

        <p className="text-[#AAAAAA] text-sm leading-relaxed mb-5">
          This is a{" "}
          <span className="text-white font-medium">frontend-only showcase</span>{" "}
          built to demonstrate a modern fitness &amp; gym web experience. All
          bookings, plans, and forms run locally in your browser — no backend,
          database, or real payments are connected.
        </p>

        {/* Developer Contact Card */}
        <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl p-5 mb-6">
          <div className="flex items-center gap-2.5 mb-3">
            <div className="w-8 h-8 rounded-lg bg-[#FF5722]/15 flex items-center justify-center">
              <Code2 size={17} className="text-[#FF5722]" />
            </div>
            <div>
              <h3 className="text-white font-semibold text-sm">
                Want a Real App for Your Gym?
              </h3>
              <p className="text-[#888888] text-xs">
                Custom branding, online bookings, payments &amp; admin dashboard
              </p>
            </div>
          </div>

          <div className="space-y-2.5 pt-3 border-t border-[#2A2A2A] text-xs sm:text-sm">
            <a
              href="mailto:developer@ironpeak.lk"
              className="flex items-center gap-2.5 text-[#CCCCCC] hover:text-[#FF5722] transition-colors"
            >
              <Mail size={15} className="text-[#FF5722] shrink-0" />
              <span>nexoradigitalway@gmail.com</span>
            </a>
            <a
              href="tel:+94771234567"
              className="flex items-center gap-2.5 text-[#CCCCCC] hover:text-[#FF5722] transition-colors"
            >
              <Phone size={15} className="text-[#FF5722] shrink-0" />
              <span>+94 76 649 1927 (WhatsApp / Call)</span>
            </a>
            <div className="flex items-center gap-2.5 text-[#CCCCCC]">
              <Globe size={15} className="text-[#FF5722] shrink-0" />
              <span>
                Colombo, Sri Lanka · Full-Stack Web &amp; Desktop app
                development
              </span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={() => setOpen(false)}
            className="flex-1 inline-flex items-center justify-center gap-2 bg-[#FF5722] hover:bg-[#FF7043] text-white font-semibold text-sm px-6 py-3.5 rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-[#FF5722]/30"
          >
            Explore Demo
            <ArrowRight size={16} />
          </button>
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="inline-flex items-center justify-center border border-[#2A2A2A] hover:border-[#FF5722]/50 bg-[#1A1A1A] text-white font-semibold text-sm px-6 py-3.5 rounded-xl transition-colors"
          >
            Contact Us
          </a>
        </div>
      </div>
    </div>
  );
}
