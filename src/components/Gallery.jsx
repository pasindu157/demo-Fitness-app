import { useState } from 'react';

const galleryItems = [
  { src: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80', alt: 'Gym Floor', span: 'col-span-2 row-span-2' },
  { src: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80', alt: 'Weight Training' },
  { src: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80', alt: 'Yoga Class' },
  { src: 'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=800&q=80', alt: 'Boxing' },
  { src: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80', alt: 'Spin Class' },
  { src: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=800&q=80', alt: 'Cardio Zone' },
  { src: 'https://images.unsplash.com/photo-1534367507873-d2d7e24c797f?w=800&q=80', alt: 'Facility', span: 'col-span-2' },
];

export default function Gallery() {
  const [lightbox, setLightbox] = useState(null);

  return (
    <section id="gallery" className="py-28 bg-[#0D0D0D]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-[#FF5722] text-sm font-semibold uppercase tracking-widest mb-3">Our World-Class Facility</p>
          <h2
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            className="text-5xl md:text-6xl text-white leading-none mb-4"
          >
            GALLERY
          </h2>
          <p className="text-[#888888] max-w-xl mx-auto">
            Step inside IronPeak — 25,000 sq ft of premium fitness infrastructure.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
          {galleryItems.map((item, i) => (
            <div
              key={i}
              onClick={() => setLightbox(item.src)}
              className={`relative overflow-hidden rounded-2xl cursor-pointer group ${item.span || ''}`}
            >
              <img
                src={item.src}
                alt={item.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
                <span className="text-white font-semibold text-sm opacity-0 group-hover:opacity-100 transition-opacity bg-[#FF5722] px-4 py-2 rounded-lg">
                  {item.alt}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox */}
        {lightbox && (
          <div
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-8"
            onClick={() => setLightbox(null)}
          >
            <img
              src={lightbox}
              alt="Gallery"
              className="max-w-4xl max-h-full rounded-2xl object-contain shadow-2xl"
              onClick={e => e.stopPropagation()}
            />
            <button
              onClick={() => setLightbox(null)}
              className="absolute top-6 right-6 w-12 h-12 bg-[#FF5722] rounded-full flex items-center justify-center text-white font-bold text-xl hover:bg-[#FF7043] transition-colors"
            >
              ×
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
