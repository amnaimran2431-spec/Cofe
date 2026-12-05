import { useState } from 'react';
import { Expand, X } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/menuData';
import { ResilientImage } from './ResilientImage';

export function GallerySection() {
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryItem | null>(null);

  return (
    <section id="gallery" className="py-20 sm:py-28 bg-[#120D0A] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-xs font-medium tracking-widest text-[#D4A853] mb-2">
              Visual Culinary Showcase
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F5EDE0] [text-wrap:balance]">
              Inside Cafe Leto&apos;s
            </h2>
          </div>
          <p className="text-sm text-[#B8A894] max-w-md">
            Gourmet burgers, stone-baked pizzas, loaded fries, shawarma, espresso craft, main
            course plates, and our dining room atmosphere.
          </p>
        </div>

        {/* Asymmetric Editorial Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[220px]">
          {GALLERY_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedPhoto(item)}
              className={`group relative rounded-xl overflow-hidden border border-white/10 bg-[#18120E] text-left focus-visible:outline-2 focus-visible:outline-[#D4A853] ${item.aspectClass}`}
            >
              <ResilientImage
                src={item.image}
                alt={item.imageAlt}
                className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                  item.objectPosition ?? 'object-center'
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0C0907]/90 via-[#0C0907]/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 flex items-end justify-between gap-3">
                <div>
                  <p className="text-[11px] font-medium text-[#D4A853]">{item.category}</p>
                  <h3 className="font-display text-lg font-semibold text-[#F5EDE0]">
                    {item.title}
                  </h3>
                </div>
                <span className="w-8 h-8 rounded-full bg-[#0C0907]/70 border border-white/15 flex items-center justify-center text-[#F5EDE0] opacity-80 group-hover:opacity-100 group-hover:border-[#D4A853] transition-opacity shrink-0">
                  <Expand className="w-3.5 h-3.5" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.title}
          onClick={() => setSelectedPhoto(null)}
          className="fixed inset-0 z-50 bg-[#0C0907]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full rounded-xl overflow-hidden bg-[#15100D] border border-[#D4A853]/30"
          >
            <button
              type="button"
              onClick={() => setSelectedPhoto(null)}
              aria-label="Close gallery preview"
              className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-[#0C0907]/85 text-[#F5EDE0] border border-white/15 flex items-center justify-center hover:text-[#D4A853] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="aspect-[16/10] w-full bg-[#0C0907]">
              <ResilientImage
                src={selectedPhoto.image}
                alt={selectedPhoto.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-5 sm:p-6 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#D4A853]">{selectedPhoto.category}</p>
                <h3 className="font-display text-2xl font-semibold text-[#F5EDE0]">
                  {selectedPhoto.title}
                </h3>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
