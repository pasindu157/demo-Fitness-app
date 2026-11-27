import { Award, Users, Clock, Zap } from 'lucide-react';

const highlights = [
  { icon: Award, title: 'Award Winning', desc: 'Recognized as the best fitness center for 5 consecutive years.' },
  { icon: Users, title: 'Elite Community', desc: 'Join 5,000+ motivated members who transform their lives daily.' },
  { icon: Clock, title: 'Open 24/7', desc: 'Train on your schedule — we\'re always open, every day of the year.' },
  { icon: Zap, title: 'Proven Results', desc: 'Science-backed programs engineered for maximum performance gains.' },
];

export default function About() {
  return (
    <section id="about" className="py-28 bg-[#0D0D0D]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Image Collage */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden h-56">
                  <img
                    src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&q=80"
                    alt="Gym training"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden h-40">
                  <img
                    src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600&q=80"
                    alt="Weights"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
              <div className="space-y-4 mt-8">
                <div className="rounded-2xl overflow-hidden h-40">
                  <img
                    src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80"
                    alt="Cardio"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden h-56">
                  <img
                    src="https://images.unsplash.com/photo-1534367507873-d2d7e24c797f?w=600&q=80"
                    alt="Gym interior"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-6 -left-6 bg-[#FF5722] rounded-2xl p-5 shadow-2xl shadow-[#FF5722]/30">
              <p style={{ fontFamily: "'Bebas Neue', sans-serif" }} className="text-5xl text-white leading-none">15+</p>
              <p className="text-white/80 text-xs uppercase tracking-widest mt-1">Years of Excellence</p>
            </div>
          </div>

          {/* Right: Content */}
          <div>
            <p className="text-[#FF5722] text-sm font-semibold uppercase tracking-widest mb-3">About IronPeak</p>
            <h2
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              className="text-5xl md:text-6xl text-white leading-none mb-6"
            >
              WHERE CHAMPIONS
              <span className="block text-[#FF5722]">ARE BUILT</span>
            </h2>
            <p className="text-[#AAAAAA] leading-relaxed mb-5">
              IronPeak was founded in Colombo in 2009 with one mission — to create a space where every Sri Lankan, regardless of their fitness level, can discover their potential and surpass it.
            </p>
            <p className="text-[#AAAAAA] leading-relaxed mb-10">
              Our 25,000 sq ft flagship facility in Colombo 07 is packed with cutting-edge equipment, dedicated studios for every discipline, and an expert team of certified coaches ready to guide your transformation.
            </p>

            {/* Highlights Grid */}
            <div className="grid grid-cols-2 gap-5">
              {highlights.map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl p-5 hover:border-[#FF5722]/40 transition-colors group"
                >
                  <div className="w-10 h-10 bg-[#FF5722]/10 rounded-lg flex items-center justify-center mb-3 group-hover:bg-[#FF5722]/20 transition-colors">
                    <Icon size={20} className="text-[#FF5722]" />
                  </div>
                  <h4 className="text-white font-semibold text-sm mb-1">{title}</h4>
                  <p className="text-[#888888] text-xs leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
