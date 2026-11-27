const InstagramIcon = ({ size = 15, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const TwitterIcon = ({ size = 15, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const trainers = [
  {
    name: 'Kasun Perera',
    role: 'Head Strength Coach',
    specialty: 'Powerlifting · Olympic Lifting',
    exp: '12 Years',
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600&q=80',
    social: { instagram: '#trainers', twitter: '#trainers' },
  },
  {
    name: 'Dilani Jayawardena',
    role: 'CrossFit & HIIT Coach',
    specialty: 'CrossFit · Functional Training',
    exp: '8 Years',
    image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=600&q=80',
    social: { instagram: '#trainers', twitter: '#trainers' },
  },
  {
    name: 'Rohan Silva',
    role: 'Combat Sports Specialist',
    specialty: 'Boxing · MMA · Muay Thai',
    exp: '10 Years',
    image: 'https://images.unsplash.com/photo-1480264104733-84fb0b925be3?w=600&q=80',
    social: { instagram: '#trainers', twitter: '#trainers' },
  },
  {
    name: 'Nadeesha Fernando',
    role: 'Yoga & Wellness Coach',
    specialty: 'Yoga · Pilates · Meditation',
    exp: '9 Years',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&q=80',
    social: { instagram: '#trainers', twitter: '#trainers' },
  },
];

export default function Trainers() {
  return (
    <section id="trainers" className="py-28 bg-[#0D0D0D]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-[#FF5722] text-sm font-semibold uppercase tracking-widest mb-3">The Best in the Business</p>
          <h2
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            className="text-5xl md:text-6xl text-white leading-none mb-4"
          >
            MEET YOUR TRAINERS
          </h2>
          <p className="text-[#888888] max-w-xl mx-auto">
            Certified, experienced, and passionate — our coaches are here to guide every step of your journey.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trainers.map((trainer) => (
            <div
              key={trainer.name}
              className="group relative bg-[#1A1A1A] border border-[#2A2A2A] rounded-2xl overflow-hidden hover:border-[#FF5722]/40 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-black/60"
            >
              {/* Image */}
              <div className="relative h-72 overflow-hidden">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-[#1A1A1A]/30 to-transparent" />

                {/* Social overlay */}
                <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <a href={trainer.social.instagram} aria-label={`${trainer.name} Instagram`} className="w-9 h-9 bg-[#FF5722] rounded-full flex items-center justify-center hover:scale-110 transition-transform">
                    <InstagramIcon size={15} className="text-white" />
                  </a>
                  <a href={trainer.social.twitter} aria-label={`${trainer.name} Twitter`} className="w-9 h-9 bg-[#FF5722] rounded-full flex items-center justify-center hover:scale-110 transition-transform">
                    <TwitterIcon size={15} className="text-white" />
                  </a>
                </div>
              </div>

              {/* Info */}
              <div className="p-5">
                <h3 className="text-white font-bold text-lg">{trainer.name}</h3>
                <p className="text-[#FF5722] text-sm font-semibold mb-1">{trainer.role}</p>
                <p className="text-[#888888] text-xs mb-3">{trainer.specialty}</p>
                <div className="flex items-center justify-between border-t border-[#2A2A2A] pt-3">
                  <span className="text-xs text-[#888888]">Experience</span>
                  <span className="text-xs font-semibold text-white">{trainer.exp}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
