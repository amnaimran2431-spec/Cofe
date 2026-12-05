import { motion } from 'motion/react';
import { IMAGES } from '../data/menuData';
import { ResilientImage } from './ResilientImage';

export function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-28 bg-[#0C0907] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Photography Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 rounded-xl overflow-hidden border border-[#D4A853]/15 bg-[#15100D] min-h-[320px] lg:min-h-[460px]"
          >
            <ResilientImage
              src={IMAGES.cafeAtmosphere}
              alt="Warm dark-wood dining atmosphere and specialty coffee at Cafe Leto's Lahore"
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Right Story Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <p className="text-xs font-medium tracking-widest text-[#D4A853] mb-3">
              About Cafe Leto&apos;s <span aria-hidden="true">·</span> Lahore
            </p>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.15] font-semibold text-[#F5EDE0] [text-wrap:balance]">
              Crafted for Delicious Food, Memorable Moments &amp; Timeless Hospitality.
            </h2>

            <p className="mt-6 text-base text-[#B8A894] leading-relaxed">
              Situated on Main Sheikhupura Shahdara Road near Al Ghous Hospital, Cafe Leto&apos;s
              brings international culinary craft to the heart of Shahdara Town. Every table is
              welcomed into a warm, intimate ambiance designed for family dinners, late-evening
              coffee conversations, and milestone celebrations.
            </p>

            <p className="mt-4 text-base text-[#B8A894] leading-relaxed">
              From hand-pressed gourmet burgers and signature Kabab Crust pizzas to sizzling
              cast-iron steaks, crispy parathas, and freshly brewed espresso, every plate is
              prepared to order with uncompromising quality.
            </p>

            <div className="mt-10 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <p className="font-display text-xl font-semibold text-[#F5EDE0]">Made Fresh</p>
                <p className="mt-1 text-xs text-[#B8A894]">
                  Hand-stretched dough, grilled cuts &amp; hot skillets to order
                </p>
              </div>
              <div>
                <p className="font-display text-xl font-semibold text-[#F5EDE0]">Family Dining</p>
                <p className="mt-1 text-xs text-[#B8A894]">
                  Comfortable seating &amp; curated birthday celebration setups
                </p>
              </div>
              <div>
                <p className="font-display text-xl font-semibold text-[#F5EDE0]">Swift Dispatch</p>
                <p className="mt-1 text-xs text-[#B8A894]">
                  Direct WhatsApp ordering across Shahdara Town, Lahore
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
