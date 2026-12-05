import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowDownRight, ChevronLeft, ChevronRight, MessageCircle } from 'lucide-react';
import { IMAGES } from '../data/menuData';
import { getWhatsAppUrl } from '../utils/whatsapp';
import { ResilientImage } from './ResilientImage';

interface SpotlightSlide {
  id: string;
  label: string;
  caption: string;
  image: string;
  alt: string;
  targetHref: string;
}

const HERO_SLIDES: SpotlightSlide[] = [
  {
    id: 'feast',
    label: 'Burgers & Wood-Fired Pizza',
    caption: 'Handcrafted brioche burgers & artisan stone-baked pizzas',
    image: IMAGES.heroFeast,
    alt: "Gourmet brioche burger and artisan pizza at Cafe Leto's Lahore",
    targetHref: '#menu',
  },
  {
    id: 'pizza',
    label: 'Signature Crusts',
    caption: 'Kabab Crust & Malai Boti crafted fresh in Shahdara Town',
    image: IMAGES.pizzaShowcase,
    alt: 'Freshly baked chicken tikka pizza with charred crust',
    targetHref: '#signature-pizzas',
  },
  {
    id: 'steak',
    label: 'Sizzling Steaks',
    caption: 'Italian, Mexican & Mushroom Steaks seared on cast iron',
    image: IMAGES.steaksGrill,
    alt: 'Sizzling seared mushroom steak on black cast iron skillet',
    targetHref: '#main-course',
  },
];

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = HERO_SLIDES[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === HERO_SLIDES.length - 1 ? 0 : prev + 1));
  };

  const whatsappHeroUrl = getWhatsAppUrl(
    "Assalam-o-Alaikum Cafe Leto's! I'd like to explore today's menu and place an order."
  );

  return (
    <section
      id="top"
      className="relative min-h-[92vh] sm:min-h-screen w-full flex flex-col justify-between overflow-hidden bg-[#0C0907]"
    >
      {/* Full-bleed background visual with measured scrim */}
      <div className="absolute inset-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0.35, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.35 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="w-full h-full"
          >
            <ResilientImage
              src={current.image}
              alt={current.alt}
              loading="eager"
              className="w-full h-full object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0C0907]/95 via-[#0C0907]/75 to-[#0C0907]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0C0907] via-transparent to-[#0C0907]/60" />
      </div>

      {/* Top spacer for fixed navbar */}
      <div className="h-20 sm:h-24 relative z-10" />

      {/* Main Hero Editorial Content */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 py-12 sm:py-16">
        <div className="max-w-2xl">
          <p className="text-xs sm:text-sm font-medium tracking-widest text-[#D4A853] mb-4">
            Cafe Leto&apos;s <span aria-hidden="true">·</span> Shahdara Town, Lahore
          </p>

          <h1 className="font-display text-[clamp(2.35rem,5.2vw,4.4rem)] leading-[1.06] font-semibold tracking-tight text-[#F5EDE0] [text-wrap:balance]">
            EVERY BITE TELLS A STORY.
          </h1>

          <p className="mt-5 text-base sm:text-xl text-[#D8CBB8] leading-relaxed max-w-xl">
            Experience the Taste of Excellence at Cafe Leto&apos;s.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#menu"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold bg-[#D4A853] text-[#0C0907] rounded-md hover:bg-[#E5BC6E] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A853]"
            >
              Explore Our Menu
              <ArrowDownRight className="w-4 h-4" />
            </a>
            <a
              href={whatsappHeroUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#F5EDE0] border border-[#D4A853]/45 bg-[#15100D]/70 backdrop-blur-sm rounded-md hover:border-[#D4A853] hover:text-[#D4A853] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A853]"
            >
              <MessageCircle className="w-4 h-4 text-[#D4A853]" />
              Order on WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Interactive Dish Switcher (inspired by user hero layout screenshot) */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 pb-8 sm:pb-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pt-6 border-t border-white/10">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous featured dish"
              className="w-10 h-10 rounded-full border border-[#D4A853]/35 bg-[#15100D]/80 text-[#F5EDE0] flex items-center justify-center hover:border-[#D4A853] hover:text-[#D4A853] transition-colors shrink-0"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3 overflow-x-auto">
              {HERO_SLIDES.map((slide, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    className={`group flex items-center gap-3 p-1.5 pr-4 rounded-lg border text-left transition-colors shrink-0 ${
                      isActive
                        ? 'bg-[#1B1410]/95 border-[#D4A853] text-[#F5EDE0]'
                        : 'bg-[#15100D]/70 border-white/10 text-[#B8A894] hover:border-[#D4A853]/40 hover:text-[#F5EDE0]'
                    }`}
                  >
                    <div className="w-14 h-11 rounded overflow-hidden shrink-0">
                      <ResilientImage
                        src={slide.image}
                        alt={slide.label}
                        loading="eager"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="text-xs font-medium whitespace-nowrap">
                      {slide.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next featured dish"
              className="w-10 h-10 rounded-full border border-[#D4A853]/35 bg-[#15100D]/80 text-[#F5EDE0] flex items-center justify-center hover:border-[#D4A853] hover:text-[#D4A853] transition-colors shrink-0"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <a
            href={current.targetHref}
            className="text-xs sm:text-sm text-[#B8A894] hover:text-[#D4A853] transition-colors flex items-center gap-2 whitespace-nowrap shrink-0"
          >
            <span>{current.caption}</span>
            <ArrowDownRight className="w-3.5 h-3.5 text-[#D4A853]" />
          </a>
        </div>
      </div>
    </section>
  );
}
