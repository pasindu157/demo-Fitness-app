import { useState, useEffect } from 'react';
import { Menu, X, Dumbbell } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Programs', href: '#programs' },
  { label: 'Trainers', href: '#trainers' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Schedule', href: '#schedule' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('#home');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNav = (href) => {
    setActive(href);
    setMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#0D0D0D]/95 backdrop-blur-md shadow-lg shadow-black/50' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-2 group" onClick={() => handleNav('#home')}>
          <div className="w-9 h-9 bg-[#FF5722] rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
            <Dumbbell size={20} className="text-white" />
          </div>
          <span style={{ fontFamily: "'Bebas Neue', sans-serif" }} className="text-2xl tracking-widest text-white">
            IRON<span className="text-[#FF5722]">PEAK</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <ul className="hidden lg:flex items-center gap-8">
          {navLinks.map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                onClick={() => handleNav(href)}
                className={`text-sm font-medium tracking-wide uppercase transition-colors hover:text-[#FF5722] ${
                  active === href ? 'text-[#FF5722]' : 'text-[#CCCCCC]'
                }`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href="#pricing"
          onClick={() => handleNav('#pricing')}
          className="hidden lg:inline-flex items-center gap-2 bg-[#FF5722] hover:bg-[#FF7043] text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-[#FF5722]/30"
        >
          Join Now
        </a>

        {/* Hamburger */}
        <button
          className="lg:hidden text-white p-2"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden transition-all duration-300 overflow-hidden ${
          menuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        } bg-[#111111] border-t border-[#2A2A2A]`}
      >
        <ul className="px-6 py-4 flex flex-col gap-4">
          {navLinks.map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                onClick={() => handleNav(href)}
                className={`text-sm font-medium tracking-wide uppercase transition-colors hover:text-[#FF5722] block ${
                  active === href ? 'text-[#FF5722]' : 'text-[#CCCCCC]'
                }`}
              >
                {label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#pricing"
              onClick={() => handleNav('#pricing')}
              className="inline-flex bg-[#FF5722] text-white text-sm font-semibold px-5 py-2.5 rounded-lg mt-2"
            >
              Join Now
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
