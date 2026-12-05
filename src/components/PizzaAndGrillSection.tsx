import { useState } from 'react';
import { MessageCircle, Plus } from 'lucide-react';
import {
  IMAGES,
  MAIN_COURSE_ITEMS,
  PIZZA_SIZES,
  PREMIUM_PIZZAS,
  SIGNATURE_PIZZAS,
  STEAK_ITEMS,
  type PizzaItem,
  type PizzaSize,
} from '../data/menuData';
import { formatRs, getItemOrderUrl } from '../utils/whatsapp';
import { ResilientImage } from './ResilientImage';

interface PizzaAndGrillSectionProps {
  onAddToTray: (name: string, price: number, category: string) => void;
}

export function PizzaAndGrillSection({ onAddToTray }: PizzaAndGrillSectionProps) {
  const [selectedSize, setSelectedSize] = useState<PizzaSize>('Medium');
  const [signatureSize, setSignatureSize] = useState<PizzaSize>('Medium');

  return (
    <>
      {/* 4. PREMIUM PIZZAS */}
      <section id="pizzas" className="py-20 sm:py-28 bg-[#0C0907] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center mb-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium tracking-widest text-[#D4A853] mb-2">
                Stone-Baked Classics
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F5EDE0] [text-wrap:balance]">
                Premium Pizzas
              </h2>
              <p className="mt-4 text-base text-[#B8A894] max-w-xl leading-relaxed">
                Hand-stretched dough baked to golden perfection with bubbling mozzarella and
                authentic toppings. Select your preferred size to see exact pricing and order
                instantly.
              </p>

              {/* Size Selector */}
              <div className="mt-7 inline-flex items-center gap-1 p-1.5 bg-[#18120E] border border-white/10 rounded-lg">
                {PIZZA_SIZES.map((size) => {
                  const active = size === selectedSize;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 sm:px-5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#D4A853] text-[#0C0907] font-semibold'
                          : 'text-[#B8A894] hover:text-[#F5EDE0]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5 rounded-xl overflow-hidden border border-[#D4A853]/15 bg-[#15100D] aspect-[4/3]">
              <ResilientImage
                src={IMAGES.pizzaShowcase}
                alt="Freshly baked chicken tikka pizza on walnut serving board"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Premium Pizza Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PREMIUM_PIZZAS.map((pizza) => (
              <PizzaCard
                key={pizza.id}
                pizza={pizza}
                selectedSize={selectedSize}
                categoryLabel="Premium Pizza"
                onAddToTray={onAddToTray}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 5. SIGNATURE PIZZAS */}
      <section
        id="signature-pizzas"
        className="py-20 sm:py-24 bg-[#15100D] border-t border-[#D4A853]/15"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-medium tracking-widest text-[#D4A853] mb-2">
                House Craft Creations
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5EDE0] [text-wrap:balance]">
                Signature Pizzas
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#B8A894] max-w-xl">
                Our flagship Pakistani-fusion crusts loaded with charcoal kabab and creamy malai
                boti.
              </p>
            </div>

            <div className="inline-flex items-center gap-1 p-1.5 bg-[#0C0907] border border-white/10 rounded-lg self-start">
              {PIZZA_SIZES.map((size) => {
                const active = size === signatureSize;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSignatureSize(size)}
                    className={`px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#D4A853] text-[#0C0907] font-semibold'
                        : 'text-[#B8A894] hover:text-[#F5EDE0]'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {SIGNATURE_PIZZAS.map((pizza) => (
              <div
                key={pizza.id}
                className="p-6 sm:p-8 rounded-xl bg-[#0C0907] border border-[#D4A853]/30 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-medium text-[#D4A853] mb-1">
                        Signature Series <span aria-hidden="true">·</span> {signatureSize}
                      </p>
                      <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F5EDE0]">
                        {pizza.name}
                      </h3>
                    </div>
                    <span className="font-display text-2xl font-semibold text-[#D4A853] tabular-nums whitespace-nowrap shrink-0">
                      {formatRs(pizza.prices[signatureSize])}
                    </span>
                  </div>

                  <p className="mt-3 text-sm text-[#B8A894] leading-relaxed">
                    {pizza.description}
                  </p>

                  {/* Full Size Price Strip */}
                  <div className="mt-6 grid grid-cols-4 gap-2 pt-4 border-t border-white/10 text-center">
                    {PIZZA_SIZES.map((sz) => (
                      <div
                        key={sz}
                        className={`py-2 px-1 rounded ${
                          sz === signatureSize ? 'bg-[#1E1612] text-[#F5EDE0]' : 'text-[#B8A894]'
                        }`}
                      >
                        <div className="text-[11px] uppercase tracking-wider">{sz}</div>
                        <div className="text-xs sm:text-sm font-semibold tabular-nums mt-0.5 text-[#D4A853]">
                          {formatRs(pizza.prices[sz])}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-3">
                  <a
                    href={getItemOrderUrl(
                      `${pizza.name} (${signatureSize})`,
                      pizza.prices[signatureSize],
                      'Signature Pizza'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold bg-[#D4A853] text-[#0C0907] rounded-md hover:bg-[#E5BC6E] transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Order Now
                  </a>
                  <button
                    type="button"
                    onClick={() =>
                      onAddToTray(
                        `${pizza.name} (${signatureSize})`,
                        pizza.prices[signatureSize],
                        'Signature Pizza'
                      )
                    }
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-medium text-[#F5EDE0] border border-white/15 rounded-md hover:border-[#D4A853]/60 hover:text-[#D4A853] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Plus className="w-4 h-4" />
                    Add to Tray
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6 & 7. MAIN COURSE & STEAKS */}
      <section id="main-course" className="py-20 sm:py-28 bg-[#0C0907] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch mb-14">
            <div className="lg:col-span-5 rounded-xl overflow-hidden border border-[#D4A853]/15 bg-[#15100D] min-h-[280px]">
              <ResilientImage
                src={IMAGES.steaksGrill}
                alt="Cast-iron seared mushroom steak and main course platter at Cafe Letos"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs font-medium tracking-widest text-[#D4A853] mb-2">
                Wok &amp; Cast-Iron Plates
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F5EDE0] [text-wrap:balance]">
                Main Course &amp; Sizzling Steaks
              </h2>
              <p className="mt-4 text-base text-[#B8A894] leading-relaxed">
                From rich wok-glazed Manchurian and Chicken Cashew Nut to flame-seared Italian,
                Mexican, and Mushroom steaks served sizzling hot.
              </p>

              {/* Steaks Highlight Grid */}
              <div className="mt-8">
                <h3 className="font-display text-xl font-semibold text-[#F5EDE0] mb-4">
                  Signature Steaks
                </h3>
                <div className="grid sm:grid-cols-3 gap-4">
                  {STEAK_ITEMS.map((steak) => (
                    <div
                      key={steak.id}
                      className="p-4 rounded-xl bg-[#15100D] border border-[#D4A853]/25 flex flex-col justify-between"
                    >
                      <div>
                        <h4 className="font-display text-lg font-semibold text-[#F5EDE0]">
                          {steak.name}
                        </h4>
                        <p className="mt-1 text-base font-semibold text-[#D4A853] tabular-nums">
                          {formatRs(steak.price)}
                        </p>
                        {steak.note && (
                          <p className="mt-2 text-xs text-[#B8A894] leading-relaxed">
                            {steak.note}
                          </p>
                        )}
                      </div>
                      <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                        <a
                          href={getItemOrderUrl(steak.name, steak.price, 'Steaks')}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-[#D4A853] text-[#0C0907] rounded hover:bg-[#E5BC6E] transition-colors whitespace-nowrap shrink-0"
                        >
                          Order Now
                        </a>
                        <button
                          type="button"
                          onClick={() => onAddToTray(steak.name, steak.price, 'Steaks')}
                          aria-label={`Add ${steak.name} to order tray`}
                          className="p-1.5 text-[#B8A894] hover:text-[#D4A853] border border-white/10 rounded transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Main Course List */}
          <div>
            <h3 className="font-display text-2xl font-semibold text-[#F5EDE0] mb-6">
              Main Course
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {MAIN_COURSE_ITEMS.map((dish) => (
                <div
                  key={dish.id}
                  className="p-5 rounded-xl bg-[#15100D] border border-white/10 hover:border-[#D4A853]/45 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <h4 className="font-display text-lg font-semibold text-[#F5EDE0]">
                        {dish.name}
                      </h4>
                      <span className="font-semibold text-base text-[#D4A853] tabular-nums whitespace-nowrap shrink-0">
                        {formatRs(dish.price)}
                      </span>
                    </div>
                    {dish.note && (
                      <p className="mt-2 text-xs text-[#B8A894] leading-relaxed">{dish.note}</p>
                    )}
                  </div>
                  <div className="mt-5 pt-4 border-t border-white/5 flex items-center justify-between gap-2">
                    <a
                      href={getItemOrderUrl(dish.name, dish.price, 'Main Course')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[#D4A853] text-[#0C0907] rounded-md hover:bg-[#E5BC6E] transition-colors whitespace-nowrap shrink-0"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      Order Now
                    </a>
                    <button
                      type="button"
                      onClick={() => onAddToTray(dish.name, dish.price, 'Main Course')}
                      className="inline-flex items-center justify-center gap-1 px-3 py-2 text-xs font-medium text-[#F5EDE0] border border-white/15 rounded-md hover:border-[#D4A853]/60 hover:text-[#D4A853] transition-colors whitespace-nowrap shrink-0"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Add
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function PizzaCard({
  pizza,
  selectedSize,
  categoryLabel,
  onAddToTray,
}: {
  pizza: PizzaItem;
  selectedSize: PizzaSize;
  categoryLabel: string;
  onAddToTray: (name: string, price: number, category: string) => void;
}) {
  const activePrice = pizza.prices[selectedSize];

  return (
    <div className="p-6 rounded-xl bg-[#15100D] border border-white/10 hover:border-[#D4A853]/45 transition-colors flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-xl font-semibold text-[#F5EDE0]">{pizza.name}</h3>
          <span className="font-semibold text-lg text-[#D4A853] tabular-nums whitespace-nowrap shrink-0">
            {formatRs(activePrice)}
          </span>
        </div>
        <p className="mt-2 text-xs text-[#B8A894] leading-relaxed">{pizza.description}</p>

        {/* All 4 sizes tabular overview */}
        <div className="mt-5 grid grid-cols-4 gap-1.5 pt-4 border-t border-white/5 text-center">
          {PIZZA_SIZES.map((sz) => (
            <div
              key={sz}
              className={`py-1.5 rounded ${
                sz === selectedSize ? 'bg-[#231914] text-[#F5EDE0]' : 'text-[#B8A894]/80'
              }`}
            >
              <div className="text-[10px] uppercase tracking-wider">{sz}</div>
              <div className="text-xs font-semibold tabular-nums text-[#D4A853]">
                {pizza.prices[sz]}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5 pt-4 border-t border-white/5 flex items-center justify-between gap-2">
        <a
          href={getItemOrderUrl(`${pizza.name} (${selectedSize})`, activePrice, categoryLabel)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[#D4A853] text-[#0C0907] rounded-md hover:bg-[#E5BC6E] transition-colors whitespace-nowrap shrink-0"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          Order {selectedSize}
        </a>
        <button
          type="button"
          onClick={() =>
            onAddToTray(`${pizza.name} (${selectedSize})`, activePrice, categoryLabel)
          }
          className="inline-flex items-center justify-center gap-1 px-3 py-2 text-xs font-medium text-[#F5EDE0] border border-white/15 rounded-md hover:border-[#D4A853]/60 hover:text-[#D4A853] transition-colors whitespace-nowrap shrink-0"
        >
          <Plus className="w-3.5 h-3.5" />
          Add
        </button>
      </div>
    </div>
  );
}
