import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

const programs = [
  {
    title: 'Strength & Powerlifting',
    category: 'Strength',
    description: 'Build raw power with our structured powerlifting program, guided by world-class coaches.',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80',
    duration: '60 min',
    level: 'All Levels',
    color: '#FF5722',
  },
  {
    title: 'CrossFit & HIIT',
    category: 'Cardio',
    description: 'High-intensity intervals that torch calories and build functional athletic performance.',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80',
    duration: '45 min',
    level: 'Intermediate',
    color: '#FF5722',
  },
  {
    title: 'Yoga & Mindfulness',
    category: 'Flexibility',
    description: 'Restore balance, improve mobility and reduce stress with our expert-led yoga sessions.',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80',
    duration: '75 min',
    level: 'Beginner',
    color: '#FF5722',
  },
  {
    title: 'Boxing & MMA',
    category: 'Combat',
    description: 'Learn real combat techniques while getting the most intense full-body workout of your life.',
    image: 'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=800&q=80',
    duration: '60 min',
    level: 'All Levels',
    color: '#FF5722',
  },
  {
    title: 'Spin & Cycling',
    category: 'Cardio',
    description: 'High-energy group cycling sessions with motivating music and elite instructors.',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80',
    duration: '45 min',
    level: 'All Levels',
    color: '#FF5722',
  },
  {
    title: 'Body Transformation',
    category: 'Fat Loss',
    description: 'A comprehensive 12-week program combining nutrition coaching with targeted training.',
    image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=800&q=80',
    duration: '90 min',
    level: 'Intermediate',
    color: '#FF5722',
  },
];

const categories = ['All', 'Strength', 'Cardio', 'Flexibility', 'Combat', 'Fat Loss'];

export default function Programs() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All'
    ? programs
    : programs.filter(p => p.category === activeCategory);

  return (
    <section id="programs" className="py-28 bg-[#111111]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-[#FF5722] text-sm font-semibold uppercase tracking-widest mb-3">What We Offer</p>
          <h2
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            className="text-5xl md:text-6xl text-white leading-none mb-4"
          >
            OUR PROGRAMS
          </h2>
          <p className="text-[#888888] max-w-xl mx-auto">
            From heavy lifting to mindful movement — every program is designed by experts to get you real results.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-semibold uppercase tracking-wide transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-[#FF5722] text-white shadow-lg shadow-[#FF5722]/30'
                  : 'bg-[#1A1A1A] border border-[#2A2A2A] text-[#888888] hover:border-[#FF5722]/40 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((program) => (
            <div
              key={program.title}
              className="group bg-[#1A1A1A] border border-[#2A2A2A] rounded-2xl overflow-hidden hover:border-[#FF5722]/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/50"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={program.image}
                  alt={program.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-transparent to-transparent" />
                <span className="absolute top-4 left-4 bg-[#FF5722] text-white text-xs font-semibold uppercase tracking-wide px-3 py-1 rounded-full">
                  {program.category}
                </span>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-white font-bold text-lg mb-2">{program.title}</h3>
                <p className="text-[#888888] text-sm leading-relaxed mb-5">{program.description}</p>

                <div className="flex items-center justify-between">
                  <div className="flex gap-4 text-xs text-[#888888]">
                    <span>⏱ {program.duration}</span>
                    <span>📊 {program.level}</span>
                  </div>
                  <button className="flex items-center gap-1 text-[#FF5722] text-sm font-semibold hover:gap-2 transition-all">
                    Learn More <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
