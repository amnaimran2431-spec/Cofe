import { ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { DISPLAY_PHONE, RESTAURANT_ADDRESS, getWhatsAppUrl } from '../utils/whatsapp';

export function LocationAndFooter() {
  const whatsappUrl = getWhatsAppUrl(
    "Assalam-o-Alaikum Cafe Leto's! I would like directions or to reserve a table."
  );

  const mapsSearchUrl =
    'https://www.google.com/maps/search/?api=1&query=Main+Sheikhupura+Shahdara+Road+Near+Al+Ghous+Hospital+Taragarh+Shahdara+Town+Lahore+Pakistan';

  const mapsEmbedUrl =
    'https://maps.google.com/maps?q=Main+Sheikhupura+Shahdara+Road+Shahdara+Town+Lahore+Pakistan&t=&z=15&ie=UTF8&iwloc=&output=embed';

  return (
    <>
      {/* 12. LOCATION & CONTACT */}
      <section id="location" className="py-20 sm:py-28 bg-[#0C0907] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Address & Direct Actions */}
            <div className="lg:col-span-5 flex flex-col justify-center">
              <p className="text-xs font-medium tracking-widest text-[#D4A853] mb-2">
                Visit Our Dining Room
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5EDE0] [text-wrap:balance]">
                Location &amp; Contact
              </h2>

              <div className="mt-8 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#18120E] border border-[#D4A853]/25 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-[#D4A853]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-[#F5EDE0]">Cafe Leto&apos;s</h3>
                    <p className="mt-1 text-sm text-[#B8A894] leading-relaxed">
                      {RESTAURANT_ADDRESS}.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#18120E] border border-[#D4A853]/25 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 text-[#D4A853]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-[#F5EDE0]">Phone &amp; WhatsApp</h3>
                    <p className="mt-1 text-base font-medium text-[#D4A853] tabular-nums">
                      {DISPLAY_PHONE}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold bg-[#D4A853] text-[#0C0907] rounded-md hover:bg-[#E5BC6E] transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Us
                </a>

                <a
                  href="tel:+923293933330"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#F5EDE0] border border-white/15 bg-[#15100D] rounded-md hover:border-[#D4A853] hover:text-[#D4A853] transition-colors whitespace-nowrap shrink-0"
                >
                  <Phone className="w-4 h-4 text-[#D4A853]" />
                  Call Now
                </a>

                <a
                  href={mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-3 text-sm font-medium text-[#B8A894] hover:text-[#D4A853] transition-colors whitespace-nowrap shrink-0"
                >
                  Open in Google Maps
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Google Maps Embed */}
            <div className="lg:col-span-7 rounded-xl overflow-hidden border border-[#D4A853]/20 bg-[#15100D] min-h-[340px] lg:min-h-[420px]">
              <iframe
                title="Cafe Leto's Shahdara Town Lahore Location Map"
                src={mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[340px] lg:min-h-[420px] border-0 grayscale-[25%] contrast-[1.05]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* QUIET LUXURY FOOTER */}
      <footer className="bg-[#090705] border-t border-white/10 py-12">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
            <div className="md:col-span-5">
              <a
                href="#top"
                className="font-display text-2xl font-semibold text-[#F5EDE0] hover:text-[#D4A853] transition-colors"
              >
                Cafe Leto&apos;s
              </a>
              <p className="mt-3 text-sm text-[#B8A894] max-w-sm leading-relaxed">
                Experience the taste of excellence in Shahdara Town, Lahore. Crafted burgers,
                stone-baked pizzas, steaks, and memorable celebrations.
              </p>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#D4A853] mb-3">
                Explore
              </h3>
              <ul className="space-y-2 text-sm text-[#B8A894]">
                <li>
                  <a href="#about" className="hover:text-[#F5EDE0] transition-colors">
                    About Cafe Leto&apos;s
                  </a>
                </li>
                <li>
                  <a href="#menu" className="hover:text-[#F5EDE0] transition-colors">
                    Explore Our Menu
                  </a>
                </li>
                <li>
                  <a href="#pizzas" className="hover:text-[#F5EDE0] transition-colors">
                    Premium &amp; Signature Pizzas
                  </a>
                </li>
                <li>
                  <a href="#deals" className="hover:text-[#F5EDE0] transition-colors">
                    Special Deals &amp; Birthday
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#D4A853] mb-3">
                Shahdara Town · Lahore
              </h3>
              <p className="text-sm text-[#B8A894] leading-relaxed">{RESTAURANT_ADDRESS}.</p>
              <p className="mt-3 text-sm text-[#F5EDE0] font-medium tabular-nums">
                Phone / WhatsApp: {DISPLAY_PHONE}
              </p>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#B8A894]/80">
            <p>&copy; {new Date().getFullYear()} Cafe Leto&apos;s Lahore. All rights reserved.</p>
            <p>Every Bite Tells a Story.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
