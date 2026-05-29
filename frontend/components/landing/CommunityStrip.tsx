import Image from 'next/image';

const PHOTOS = [
  { src: '/lagos.jpg',  caption: 'Lagos, Nigeria' },
  { src: '/london.jpg', caption: 'London, UK' },
  { src: '/ghana.jpg',  caption: 'Accra, Ghana' },
  { src: '/kenya.jpg',  caption: 'Nairobi, Kenya' },
];

export default function CommunityStrip() {
  return (
    <section className="py-16 px-4 sm:px-6 bg-white border-t border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto">
        <p className="text-[#8A94A6] text-sm font-semibold uppercase tracking-widest text-center mb-8">
          Real people. Real transfers.
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {PHOTOS.map((img) => (
            <div key={img.src} className="relative rounded-2xl overflow-hidden aspect-square group">
              <Image
                src={img.src}
                alt={img.caption}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <p className="absolute bottom-3 left-3 text-white text-sm font-semibold">{img.caption}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
