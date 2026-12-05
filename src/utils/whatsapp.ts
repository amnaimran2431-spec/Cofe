export const WHATSAPP_NUMBER = '923293933330';
export const DISPLAY_PHONE = '0329 3933330';
export const RESTAURANT_ADDRESS =
  'Main Sheikhupura Shahdara Road, Near Al Ghous Hospital, Taragarh, Shahdara Town, Lahore, Pakistan';

export function formatRs(amount: number): string {
  return `Rs. ${amount.toLocaleString('en-PK')}`;
}

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function getItemOrderUrl(itemName: string, price: number, note?: string): string {
  const details = note ? ` (${note})` : '';
  const message = `Assalam-o-Alaikum Cafe Leto's! I would like to order:\n• ${itemName}${details} — ${formatRs(price)}\n\nPlease confirm availability and delivery time.`;
  return getWhatsAppUrl(message);
}

export function getDealOrderUrl(dealTitle: string, items: string[], price: number): string {
  const itemLines = items.length > 0 ? `\n${items.map((item) => `- ${item}`).join('\n')}` : '';
  const message = `Assalam-o-Alaikum Cafe Leto's! I would like to order ${dealTitle} (${formatRs(price)}):${itemLines}\n\nPlease confirm my order.`;
  return getWhatsAppUrl(message);
}
