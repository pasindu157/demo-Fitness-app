import { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Tharindu Wickramasinghe',
    role: 'Pro Member · 2 Years',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80',
    rating: 5,
    text: "IronPeak completely changed my life. I lost 18 kg in 6 months and built strength I never thought was possible. The trainers here in Colombo genuinely care about your progress. Best investment I've ever made.",
  },
  {
    name: 'Kavindi Rajapaksa',
    role: 'Elite Member · 3 Years',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
    rating: 5,
    text: "The community at IronPeak is unlike any other gym in Sri Lanka. Everyone motivates each other and the coaches are world-class. I competed in my first national powerlifting meet thanks to Kasun and his team!",
  },
  {
    name: 'Ashan De Silva',
    role: 'Starter Member · 8 Months',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
    rating: 5,
    text: "I was a complete beginner — intimidated by gyms my whole life. IronPeak welcomed me with open arms. The environment is clean, modern, and the staff makes you feel at home from day one.",
  },
  {
    name: 'Malini Senanayake',
    role: 'Pro Member · 1.5 Years',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=80',
    rating: 5,
    text: "The yoga and wellness programs here are exceptional. Nadeesha's classes are transformative — not just physically but mentally. I've never felt this balanced and strong in my entire life.",
  },
  {
    name: 'Dinesh Wijesinghe',
    role: 'Elite Member · 4 Years',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80',
    rating: 5,
    text: "Four years in and still going strong. The equipment is always in top shape, the Colombo 07 facility is spotless 24/7, and they keep adding new programs. No reason to ever switch gyms.",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

  const visible = [
    testimonials[(current) % testimonials.length],
    testimonials[(current + 1) % testimonials.length],
    testimonials[(current + 2) % testimonials.length],
  ];

  return (
    <section className="py-28 bg-[#0D0D0D]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <p className="text-[#FF5722] text-sm font-semibold uppercase tracking-widest mb-3">Real Results</p>
            <h2
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              className="text-5xl md:text-6xl text-white leading-none"
            >
              WHAT OUR MEMBERS SAY
            </h2>
          </div>
          <div className="flex gap-3">
            <button
              onClick={prev}
              className="w-12 h-12 rounded-full bg-[#1A1A1A] border border-[#2A2A2A] flex items-center justify-center hover:border-[#FF5722]/60 hover:bg-[#FF5722]/10 transition-all group"
            >
              <ChevronLeft size={20} className="text-[#888888] group-hover:text-[#FF5722]" />
            </button>
            <button
              onClick={next}
              className="w-12 h-12 rounded-full bg-[#FF5722] flex items-center justify-center hover:bg-[#FF7043] transition-colors shadow-lg shadow-[#FF5722]/30"
            >
              <ChevronRight size={20} className="text-white" />
            </button>
          </div>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {visible.map((t, i) => (
            <div
              key={t.name + i}
              className={`bg-[#1A1A1A] border rounded-2xl p-7 transition-all duration-300 ${
                i === 0
                  ? 'border-[#FF5722]/50 shadow-lg shadow-[#FF5722]/10'
                  : 'border-[#2A2A2A]'
              }`}
            >
              <Quote size={32} className="text-[#FF5722]/30 mb-4" />
              <p className="text-[#CCCCCC] text-sm leading-relaxed mb-6">"{t.text}"</p>

              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {[...Array(t.rating)].map((_, si) => (
                  <Star key={si} size={14} className="fill-[#FF5722] text-[#FF5722]" />
                ))}
              </div>

              {/* Author */}
              <div className="flex items-center gap-3 border-t border-[#2A2A2A] pt-5">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-11 h-11 rounded-full object-cover border-2 border-[#FF5722]/30"
                />
                <div>
                  <p className="text-white font-semibold text-sm">{t.name}</p>
                  <p className="text-[#888888] text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === current ? 'w-8 bg-[#FF5722]' : 'w-1.5 bg-[#2A2A2A]'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
