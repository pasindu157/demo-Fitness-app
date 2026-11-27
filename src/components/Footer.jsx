import { Dumbbell, ArrowUp } from 'lucide-react';

const InstagramIcon = ({ size = 16, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const TwitterIcon = ({ size = 16, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const FacebookIcon = ({ size = 16, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const YoutubeIcon = ({ size = 16, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
    <path d="m10 15 5-3-5-3v6Z" />
  </svg>
);

const footerLinks = {
  'Programs': ['Strength Training', 'CrossFit & HIIT', 'Yoga & Wellness', 'Boxing & MMA', 'Spin Class', 'Body Transformation'],
  'Company': ['About Us', 'Our Trainers', 'Careers', 'Press & Media', 'Blog', 'Partners'],
  'Members': ['Member Portal', 'Class Schedule', 'Pricing Plans', 'Free Trial', 'Gift Cards', 'Corporate Plans'],
  'Support': ['FAQ', 'Contact Us', 'Privacy Policy', 'Terms of Service', 'Refund Policy', 'Accessibility'],
};

const socials = [
  { icon: InstagramIcon, href: '#home', label: 'Instagram' },
  { icon: TwitterIcon, href: '#home', label: 'Twitter' },
  { icon: FacebookIcon, href: '#home', label: 'Facebook' },
  { icon: YoutubeIcon, href: '#home', label: 'YouTube' },
];

export default function Footer() {
  return (
    <footer className="bg-[#0D0D0D] border-t border-[#1A1A1A]">
      {/* CTA Banner */}
      <div className="bg-gradient-to-r from-[#FF5722] to-[#E64A19] py-16 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              className="text-4xl md:text-5xl text-white leading-none"
            >
              START YOUR TRANSFORMATION TODAY
            </h2>
            <p className="text-white/80 mt-2">7-day free trial. No credit card required.</p>
          </div>
          <a
            href="#pricing"
            className="inline-flex items-center gap-2 bg-white text-[#FF5722] font-bold px-8 py-4 rounded-xl hover:scale-105 transition-transform shadow-xl shrink-0"
          >
            Get Free Trial
          </a>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-10">
          {/* Brand */}
          <div className="col-span-2">
            <a href="#home" className="flex items-center gap-2 mb-5">
              <div className="w-9 h-9 bg-[#FF5722] rounded-lg flex items-center justify-center">
                <Dumbbell size={18} className="text-white" />
              </div>
              <span style={{ fontFamily: "'Bebas Neue', sans-serif" }} className="text-2xl tracking-widest text-white">
                IRON<span className="text-[#FF5722]">PEAK</span>
              </span>
            </a>
            <p className="text-[#888888] text-sm leading-relaxed mb-6 max-w-xs">
              Sri Lanka's premier fitness destination. Forging champions in Colombo since 2009 with world-class facilities, elite coaches, and an unstoppable community.
            </p>
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-10 h-10 bg-[#1A1A1A] border border-[#2A2A2A] rounded-lg flex items-center justify-center hover:border-[#FF5722]/60 hover:bg-[#FF5722]/10 transition-all group"
                >
                  <Icon size={16} className="text-[#888888] group-hover:text-[#FF5722]" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-5">{title}</h4>
              <ul className="space-y-3">
                {links.map(link => (
                  <li key={link}>
                    <a href="#programs" className="text-[#888888] text-sm hover:text-[#FF5722] transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#1A1A1A] py-6 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[#555555] text-sm">
            © 2026 IronPeak Gym Sri Lanka. All rights reserved. Demo app — no real transactions.
          </p>
          <a
            href="#home"
            className="flex items-center gap-2 text-sm text-[#888888] hover:text-[#FF5722] transition-colors group"
          >
            Back to top
            <ArrowUp size={14} className="group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>
      </div>
    </footer>
  );
}
