import { useState } from 'react';
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { formatRs, getWhatsAppUrl } from '../utils/whatsapp';

export interface TrayItem {
  key: string;
  name: string;
  price: number;
  category: string;
  quantity: number;
}

interface FloatingOrderControlsProps {
  tray: TrayItem[];
  onUpdateQuantity: (key: string, delta: number) => void;
  onClearTray: () => void;
}

export function FloatingOrderControls({
  tray,
  onUpdateQuantity,
  onClearTray,
}: FloatingOrderControlsProps) {
  const [trayOpen, setTrayOpen] = useState(false);

  const totalCount = tray.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = tray.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const combinedWhatsAppUrl = getWhatsAppUrl(
    `Assalam-o-Alaikum Cafe Leto's! I would like to place the following order:\n${tray
      .map(
        (item) =>
          `• ${item.quantity}x ${item.name} — ${formatRs(item.price * item.quantity)}`
      )
      .join('\n')}\n\nTotal: ${formatRs(totalAmount)}\nPlease confirm availability and delivery time.`
  );

  const directWhatsAppUrl = getWhatsAppUrl(
    "Assalam-o-Alaikum Cafe Leto's! I would like to place an order."
  );

  return (
    <>
      {/* Compact Floating Controls (respecting mobile sticky footprint cap) */}
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex items-center gap-2.5">
        {totalCount > 0 && (
          <button
            type="button"
            onClick={() => setTrayOpen(true)}
            aria-label={`Open order tray with ${totalCount} items`}
            className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#1B1410] border border-[#D4A853] text-[#F5EDE0] shadow-xl hover:bg-[#261C16] transition-colors whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="w-4 h-4 text-[#D4A853]" />
            <span className="text-xs font-semibold tabular-nums">
              {totalCount} · {formatRs(totalAmount)}
            </span>
          </button>
        )}

        <a
          href={directWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat and order on WhatsApp"
          className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#D4A853] text-[#0C0907] font-semibold text-xs sm:text-sm shadow-xl hover:bg-[#E5BC6E] transition-colors whitespace-nowrap shrink-0"
        >
          <MessageCircle className="w-4 h-4" />
          <span className="hidden sm:inline">WhatsApp Order</span>
        </a>
      </div>

      {/* Slide-out Order Tray Drawer */}
      {trayOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Your Cafe Leto's Order Tray"
          onClick={() => setTrayOpen(false)}
          className="fixed inset-0 z-50 bg-[#0C0907]/75 backdrop-blur-sm flex justify-end"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md h-full bg-[#15100D] border-l border-[#D4A853]/25 flex flex-col justify-between p-6"
          >
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#F5EDE0]">Order Tray</h3>
                <p className="text-xs text-[#B8A894]">
                  Send your complete selection directly on WhatsApp
                </p>
              </div>
              <button
                type="button"
                onClick={() => setTrayOpen(false)}
                aria-label="Close order tray"
                className="w-10 h-10 rounded-md border border-white/10 text-[#F5EDE0] flex items-center justify-center hover:border-[#D4A853] hover:text-[#D4A853]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-5 space-y-3">
              {tray.length === 0 ? (
                <p className="text-sm text-[#B8A894] text-center py-12">
                  Your order tray is empty.
                </p>
              ) : (
                tray.map((item) => (
                  <div
                    key={item.key}
                    className="p-4 rounded-lg bg-[#0C0907] border border-white/10 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-[11px] text-[#D4A853]">{item.category}</p>
                      <h4 className="text-sm font-semibold text-[#F5EDE0] truncate">{item.name}</h4>
                      <p className="text-xs text-[#B8A894] tabular-nums mt-0.5">
                        {formatRs(item.price)} each
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.key, -1)}
                        aria-label={`Decrease quantity of ${item.name}`}
                        className="w-8 h-8 rounded border border-white/15 flex items-center justify-center text-[#F5EDE0] hover:border-[#D4A853]"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-5 text-center text-sm font-semibold tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.key, 1)}
                        aria-label={`Increase quantity of ${item.name}`}
                        className="w-8 h-8 rounded border border-white/15 flex items-center justify-center text-[#F5EDE0] hover:border-[#D4A853]"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {tray.length > 0 && (
              <div className="pt-4 border-t border-white/10 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[#B8A894]">Estimated Total</span>
                  <span className="font-display text-2xl font-semibold text-[#D4A853] tabular-nums">
                    {formatRs(totalAmount)}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <a
                    href={combinedWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold bg-[#D4A853] text-[#0C0907] rounded-md hover:bg-[#E5BC6E] transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Send Order on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      onClearTray();
                      setTrayOpen(false);
                    }}
                    aria-label="Clear order tray"
                    className="p-3 rounded-md border border-white/15 text-[#B8A894] hover:text-[#F5EDE0] hover:border-white/30 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
