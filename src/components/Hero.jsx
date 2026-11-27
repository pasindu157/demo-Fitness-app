import { ChevronDown, Play } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=80')`,
        }}
      />
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0D0D0D] via-[#0D0D0D]/80 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-transparent to-transparent" />

      {/* Orange accent line */}
      <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-transparent via-[#FF5722] to-transparent opacity-60" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-16">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-[#FF5722]/10 border border-[#FF5722]/30 text-[#FF5722] text-xs font-semibold uppercase tracking-widest px-4 py-2 rounded-full mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF5722] animate-pulse" />
            #1 Premium Gym in Sri Lanka
          </div>

          {/* Headline */}
          <h1
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            className="text-7xl md:text-9xl leading-none tracking-wide text-white mb-6"
          >
            FORGE YOUR
            <span className="block text-[#FF5722]">LIMITS.</span>
          </h1>

          <p className="text-[#AAAAAA] text-lg md:text-xl leading-relaxed max-w-xl mb-10 font-light">
            Train with elite coaches, world-class equipment, and a community that pushes you beyond what you thought possible.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4 mb-16">
            <a
              href="#pricing"
              className="inline-flex items-center gap-2 bg-[#FF5722] hover:bg-[#FF7043] text-white font-semibold px-8 py-4 rounded-xl text-base transition-all duration-200 hover:scale-105 hover:shadow-2xl hover:shadow-[#FF5722]/40"
            >
              Start Free Trial
            </a>
            <a
              href="#programs"
              className="inline-flex items-center gap-2 border border-white/20 hover:border-[#FF5722]/60 bg-white/5 hover:bg-[#FF5722]/10 text-white font-semibold px-8 py-4 rounded-xl text-base transition-all duration-200 group"
            >
              <Play size={16} className="text-[#FF5722] group-hover:scale-110 transition-transform" />
              Explore Programs
            </a>
          </div>

          {/* Stats Row */}
          <div className="flex flex-wrap gap-10">
            {[
              { value: '5,000+', label: 'Active Members' },
              { value: '50+', label: 'Expert Trainers' },
              { value: '15+', label: 'Years of Excellence' },
              { value: '30+', label: 'Program Classes' },
            ].map(({ value, label }) => (
              <div key={label}>
                <p
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                  className="text-4xl text-[#FF5722] leading-none"
                >
                  {value}
                </p>
                <p className="text-[#888888] text-xs uppercase tracking-widest mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#888888] hover:text-[#FF5722] transition-colors group"
      >
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <ChevronDown size={20} className="animate-bounce group-hover:text-[#FF5722]" />
      </a>
    </section>
  );
}
