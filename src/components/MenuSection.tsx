import { useMemo, useState } from 'react';
import { MessageCircle, Plus, Search, X } from 'lucide-react';
import { MENU_CATEGORIES, type MenuItem } from '../data/menuData';
import { formatRs, getItemOrderUrl } from '../utils/whatsapp';
import { ResilientImage } from './ResilientImage';

interface MenuSectionProps {
  onAddToTray: (name: string, price: number, category: string) => void;
}

export function MenuSection({ onAddToTray }: MenuSectionProps) {
  const [activeCategoryId, setActiveCategoryId] = useState<string>(MENU_CATEGORIES[0].id);
  const [searchQuery, setSearchQuery] = useState('');

  const activeCategory = useMemo(
    () => MENU_CATEGORIES.find((cat) => cat.id === activeCategoryId) ?? MENU_CATEGORIES[0],
    [activeCategoryId]
  );

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return null;

    const matches: Array<{ categoryLabel: string; item: MenuItem }> = [];
    for (const cat of MENU_CATEGORIES) {
      for (const item of cat.items) {
        if (
          item.name.toLowerCase().includes(q) ||
          cat.label.toLowerCase().includes(q) ||
          (item.note && item.note.toLowerCase().includes(q))
        ) {
          matches.push({ categoryLabel: cat.label, item });
        }
      }
    }
    return matches;
  }, [searchQuery]);

  return (
    <section id="menu" className="py-20 sm:py-28 bg-[#120D0A] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Heading + Search */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-medium tracking-widest text-[#D4A853] mb-2">
              Curated Kitchen Selection
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F5EDE0] [text-wrap:balance]">
              Explore Our Menu
            </h2>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[#B8A894] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search burgers, shawarma, tea..."
              aria-label="Search menu items"
              className="w-full pl-10 pr-9 py-2.5 text-sm bg-[#1B1410] border border-white/10 rounded-md text-[#F5EDE0] placeholder:text-[#B8A894]/60 focus:outline-none focus:border-[#D4A853] transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear menu search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#B8A894] hover:text-[#F5EDE0] p-1"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Category Navigation Tabs */}
        {!searchResults && (
          <div
            role="tablist"
            aria-label="Menu categories"
            className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 border-b border-white/10"
          >
            {MENU_CATEGORIES.map((category) => {
              const isActive = category.id === activeCategory.id;
              return (
                <button
                  key={category.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategoryId(category.id)}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#D4A853] text-[#0C0907] font-semibold'
                      : 'bg-[#1B1410] text-[#B8A894] hover:text-[#F5EDE0] hover:bg-[#241B15]'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        )}

        {/* Search Mode Results */}
        {searchResults ? (
          <div>
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-[#B8A894]">
                Showing {searchResults.length} matching{' '}
                {searchResults.length === 1 ? 'dish' : 'dishes'} for &ldquo;{searchQuery}&rdquo;
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-xs font-medium text-[#D4A853] hover:underline whitespace-nowrap shrink-0"
              >
                Back to categories
              </button>
            </div>

            {searchResults.length === 0 ? (
              <div className="py-16 text-center rounded-xl border border-white/10 bg-[#15100D]">
                <p className="font-display text-xl text-[#F5EDE0]">No matching dishes found</p>
                <p className="mt-2 text-sm text-[#B8A894]">
                  Try searching for Zinger, Paratha, Chowmein, or Cappuccino.
                </p>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {searchResults.map(({ categoryLabel, item }) => (
                  <MenuItemCard
                    key={item.id}
                    item={item}
                    categoryLabel={categoryLabel}
                    onAddToTray={onAddToTray}
                  />
                ))}
              </div>
            )}
          </div>
        ) : (
          /* Active Category Showcase + Item Grid */
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Left Category Featured Image Card */}
            <div className="lg:col-span-4 rounded-xl overflow-hidden border border-[#D4A853]/15 bg-[#15100D]">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <ResilientImage
                  src={activeCategory.image}
                  alt={activeCategory.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <p className="text-xs font-medium text-[#D4A853] mb-1">
                  {activeCategory.items.length} Specialties
                </p>
                <h3 className="font-display text-2xl font-semibold text-[#F5EDE0]">
                  {activeCategory.label}
                </h3>
                <p className="mt-2 text-sm text-[#B8A894] leading-relaxed">
                  {activeCategory.subtitle}
                </p>
              </div>
            </div>

            {/* Right Category Menu Items */}
            <div className="lg:col-span-8 grid sm:grid-cols-2 gap-4">
              {activeCategory.items.map((item) => (
                <MenuItemCard
                  key={item.id}
                  item={item}
                  categoryLabel={activeCategory.label}
                  onAddToTray={onAddToTray}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function MenuItemCard({
  item,
  categoryLabel,
  onAddToTray,
}: {
  item: MenuItem;
  categoryLabel: string;
  onAddToTray: (name: string, price: number, category: string) => void;
}) {
  return (
    <div className="flex flex-col justify-between p-5 rounded-xl bg-[#18120E] border border-white/10 hover:border-[#D4A853]/45 transition-colors">
      <div>
        <div className="flex items-start justify-between gap-4">
          <h4 className="font-display text-lg font-semibold text-[#F5EDE0] leading-snug">
            {item.name}
          </h4>
          <span className="font-semibold text-base text-[#D4A853] tabular-nums whitespace-nowrap shrink-0">
            {formatRs(item.price)}
          </span>
        </div>
        {item.note && (
          <p className="mt-2 text-xs text-[#B8A894] leading-relaxed">{item.note}</p>
        )}
      </div>

      <div className="mt-5 pt-4 border-t border-white/5 flex items-center justify-between gap-2">
        <a
          href={getItemOrderUrl(item.name, item.price, categoryLabel)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[#D4A853] text-[#0C0907] rounded-md hover:bg-[#E5BC6E] transition-colors whitespace-nowrap shrink-0"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          Order Now
        </a>
        <button
          type="button"
          onClick={() => onAddToTray(item.name, item.price, categoryLabel)}
          aria-label={`Add ${item.name} to order tray`}
          className="inline-flex items-center justify-center gap-1 px-3 py-2 text-xs font-medium text-[#F5EDE0] border border-white/15 rounded-md hover:border-[#D4A853]/60 hover:text-[#D4A853] transition-colors whitespace-nowrap shrink-0"
        >
          <Plus className="w-3.5 h-3.5" />
          Add
        </button>
      </div>
    </div>
  );
}
