import { Check, MessageCircle, Plus } from 'lucide-react';
import { BIRTHDAY_DEAL, SPECIAL_DEALS } from '../data/menuData';
import { formatRs, getDealOrderUrl, getWhatsAppUrl } from '../utils/whatsapp';
import { ResilientImage } from './ResilientImage';

interface DealsSectionProps {
  onAddToTray: (name: string, price: number, category: string) => void;
}

export function DealsSection({ onAddToTray }: DealsSectionProps) {
  const birthdayUrl = getDealOrderUrl(
    BIRTHDAY_DEAL.title,
    BIRTHDAY_DEAL.items,
    BIRTHDAY_DEAL.price
  );

  return (
    <>
      {/* 8. SPECIAL FOOD DEALS */}
      <section id="deals" className="py-20 sm:py-28 bg-[#120D0A] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-medium tracking-widest text-[#D4A853] mb-2">
                Curated Value Combos
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F5EDE0] [text-wrap:balance]">
                Special Food Deals
              </h2>
            </div>
            <p className="text-sm text-[#B8A894] max-w-md">
              Generous multi-course combos crafted for friends, families, and late-night cravings.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SPECIAL_DEALS.map((deal) => {
              const orderUrl =
                deal.items.length > 0
                  ? getDealOrderUrl(deal.title, deal.items, deal.price)
                  : getWhatsAppUrl(
                      `Assalam-o-Alaikum Cafe Leto's! Please share the complete pizza size and combo items for ${deal.title} (${formatRs(deal.price)}) so I can place an order.`
                    );

              return (
                <div
                  key={deal.id}
                  className="rounded-xl overflow-hidden bg-[#18120E] border border-white/10 hover:border-[#D4A853]/45 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[4/3] w-full overflow-hidden relative">
                      <ResilientImage
                        src={deal.image}
                        alt={deal.imageAlt}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#18120E] via-transparent to-transparent" />
                    </div>

                    <div className="p-6">
                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="font-display text-2xl font-semibold text-[#F5EDE0]">
                          {deal.title}
                        </h3>
                        <span className="font-display text-2xl font-semibold text-[#D4A853] tabular-nums whitespace-nowrap shrink-0">
                          {formatRs(deal.price)}
                        </span>
                      </div>

                      {deal.items.length > 0 ? (
                        <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
                          {deal.items.map((item) => (
                            <li
                              key={item}
                              className="flex items-center gap-2.5 text-sm text-[#D8CBB8]"
                            >
                              <Check className="w-3.5 h-3.5 text-[#D4A853] shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="mt-4 pt-4 border-t border-white/10 text-sm text-[#B8A894] leading-relaxed">
                          {deal.pendingConfirmationNote}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="px-6 pb-6 flex items-center justify-between gap-3">
                    <a
                      href={orderUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold bg-[#D4A853] text-[#0C0907] rounded-md hover:bg-[#E5BC6E] transition-colors whitespace-nowrap shrink-0"
                    >
                      <MessageCircle className="w-4 h-4" />
                      {deal.items.length > 0 ? 'Order Now' : 'Confirm on WhatsApp'}
                    </a>

                    {deal.items.length > 0 && (
                      <button
                        type="button"
                        onClick={() =>
                          onAddToTray(
                            `${deal.title} (${deal.items.join(', ')})`,
                            deal.price,
                            'Special Deal'
                          )
                        }
                        aria-label={`Add ${deal.title} to order tray`}
                        className="inline-flex items-center justify-center gap-1 px-3.5 py-2.5 text-xs sm:text-sm font-medium text-[#F5EDE0] border border-white/15 rounded-md hover:border-[#D4A853]/60 hover:text-[#D4A853] transition-colors whitespace-nowrap shrink-0"
                      >
                        <Plus className="w-4 h-4" />
                        Add
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. BIRTHDAY SPECIAL DEAL */}
      <section
        id="birthday"
        className="py-20 sm:py-28 bg-[#0C0907] border-t border-[#D4A853]/15"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="rounded-2xl overflow-hidden bg-[#15100D] border border-[#D4A853]/30 grid lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 relative min-h-[300px] lg:min-h-[480px]">
              <ResilientImage
                src={BIRTHDAY_DEAL.image}
                alt={BIRTHDAY_DEAL.imageAlt}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#15100D]/80 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#15100D]/40" />
            </div>

            <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-center">
              <p className="text-xs font-medium tracking-widest text-[#D4A853] mb-2">
                Celebrate at Cafe Leto&apos;s
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5EDE0] [text-wrap:balance]">
                {BIRTHDAY_DEAL.title}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#B8A894] leading-relaxed">
                Host an unforgettable evening in Shahdara Town with our all-inclusive private table
                package, complete with complimentary venue decoration.
              </p>

              <div className="mt-6 pb-6 border-b border-white/10 flex items-baseline gap-3">
                <span className="text-xs uppercase tracking-wider text-[#B8A894]">
                  Special Price
                </span>
                <span className="font-display text-3xl sm:text-4xl font-semibold text-[#D4A853] tabular-nums">
                  {formatRs(BIRTHDAY_DEAL.price)}
                </span>
              </div>

              <ul className="mt-6 grid sm:grid-cols-2 gap-3">
                {BIRTHDAY_DEAL.items.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-sm text-[#F5EDE0]">
                    <Check className="w-4 h-4 text-[#D4A853] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={birthdayUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#D4A853] text-[#0C0907] rounded-md hover:bg-[#E5BC6E] transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4" />
                  Order Now on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() =>
                    onAddToTray(BIRTHDAY_DEAL.title, BIRTHDAY_DEAL.price, 'Celebration Package')
                  }
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-medium text-[#F5EDE0] border border-white/15 rounded-md hover:border-[#D4A853]/60 hover:text-[#D4A853] transition-colors whitespace-nowrap shrink-0"
                >
                  <Plus className="w-4 h-4" />
                  Add to Tray
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
