export interface MenuItem {
  id: string;
  name: string;
  price: number;
  note?: string;
}

export interface MenuCategory {
  id: string;
  label: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  items: MenuItem[];
}

export type PizzaSize = 'Small' | 'Medium' | 'Large' | 'XL';

export interface PizzaItem {
  id: string;
  name: string;
  description: string;
  prices: Record<PizzaSize, number>;
}

export interface DealItem {
  id: string;
  title: string;
  price: number;
  items: string[];
  image: string;
  imageAlt: string;
  pendingConfirmationNote?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  imageAlt: string;
  aspectClass: string;
  objectPosition?: string;
}

export const IMAGES = {
  heroFeast: '/src/assets/images/hero_gourmet_feast_1796481406648.jpg',
  pizzaShowcase: '/src/assets/images/pizza_artisan_showcase_1796481406771.jpg',
  steaksGrill: '/src/assets/images/signature_grill_steaks_1796481406900.jpg',
  burgerCombo: '/src/assets/images/deals_burger_combo_1796481407375.jpg',
  birthdayFeast: '/src/assets/images/birthday_celebration_feast_1796481408930.jpg',
  cafeAtmosphere: '/src/assets/images/cafe_coffee_atmosphere_1796481407818.jpg',
} as const;

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'burgers',
    label: 'Burgers',
    subtitle: 'Handcrafted brioche buns, crisp fillets, and flame-seared patties',
    image: IMAGES.heroFeast,
    imageAlt: 'Gourmet burger with melted cheddar and toasted sesame brioche bun at Cafe Letos',
    items: [
      { id: 'burger-chicken-patty', name: 'Chicken Patty Burger', price: 450, note: 'Classic golden patty with house dressing' },
      { id: 'burger-zinger', name: 'Zinger Burger', price: 470, note: 'Crispy spiced fillet with fresh iceberg & mayo' },
      { id: 'burger-chicken-grill', name: 'Chicken Grill Burger', price: 610, note: 'Flame-grilled tender chicken breast & cheese' },
      { id: 'burger-wehshi', name: 'Wehshi Burger', price: 830, note: 'Heavy stacked house specialty built for bold appetites' },
      { id: 'burger-beef-grill', name: 'Beef Grill Burger', price: 930, note: 'Char-grilled prime beef patty with melted cheddar' },
    ],
  },
  {
    id: 'sandwiches',
    label: 'Sandwiches',
    subtitle: 'Toasted artisan loaves layered with signature fillings',
    image: IMAGES.burgerCombo,
    imageAlt: 'Toasted gourmet chicken sandwich and crispy fries served on slate',
    items: [
      { id: 'sandwich-letos-special', name: "Leto's Special Sandwich", price: 660, note: 'Chef triple-decker house signature' },
      { id: 'sandwich-chicken-grill', name: 'Chicken Grill Sandwich', price: 610, note: 'Char-grilled chicken strips with herb spread' },
      { id: 'sandwich-zinger', name: 'Zinger Sandwich', price: 499, note: 'Crunchy zinger fillet in toasted bread' },
      { id: 'sandwich-club', name: 'Club Sandwich', price: 570, note: 'Classic layered chicken, egg & crisp greens' },
    ],
  },
  {
    id: 'shawarma',
    label: 'Shawarma',
    subtitle: 'Slow-roasted wraps folded with creamy garlic & tahini sauces',
    image: IMAGES.pizzaShowcase,
    imageAlt: 'Charred spiced chicken preparation at Cafe Letos kitchen',
    items: [
      { id: 'shawarma-letos-special', name: "Leto's Special Shawarma", price: 420, note: 'Signature loaded wrap with special sauce' },
      { id: 'shawarma-zinger', name: 'Zinger Shawarma', price: 470, note: 'Crispy zinger strips rolled in warm pita' },
      { id: 'shawarma-chicken', name: 'Chicken Shawarma', price: 380, note: 'Classic seasoned shredded chicken wrap' },
      { id: 'shawarma-mini', name: 'Mini Chicken Shawarma', price: 280, note: 'Light-bite spiced chicken wrap' },
      { id: 'shawarma-platter', name: 'Shawarma Platter', price: 770, note: 'Generous open platter with warm pita, fries & dips' },
    ],
  },
  {
    id: 'parathas',
    label: 'Parathas',
    subtitle: 'Flaky golden-griddled parathas rolled hot to order',
    image: IMAGES.heroFeast,
    imageAlt: 'Freshly prepared artisan grill and paratha specialties',
    items: [
      { id: 'paratha-letos-special', name: "Leto's Special Paratha", price: 520, note: 'House signature filled crispy paratha roll' },
      { id: 'paratha-chicken', name: 'Chicken Paratha', price: 420, note: 'Tender spiced chicken wrapped in flaky paratha' },
      { id: 'paratha-zinger', name: 'Zinger Paratha', price: 460, note: 'Crunchy fried zinger fillet with garlic mayo' },
      { id: 'paratha-kabab', name: 'Kabab Paratha', price: 480, note: 'Charcoal-grilled seekh kabab with mint chutney' },
      { id: 'paratha-malai-boti', name: 'Special Malai Boti Paratha', price: 499, note: 'Creamy marinated malai boti chunks & onion rings' },
    ],
  },
  {
    id: 'soups',
    label: 'Soups',
    subtitle: 'Slow-simmered broths served steaming hot',
    image: IMAGES.steaksGrill,
    imageAlt: 'Warm savory culinary kitchen presentation at Cafe Letos',
    items: [
      { id: 'soup-hot-sour', name: 'Hot & Sour Soup', price: 450, note: 'Rich tangy broth with shredded chicken & vegetables' },
      { id: 'soup-chicken-corn', name: 'Chicken Corn Soup', price: 450, note: 'Velvety sweet corn & tender chicken classic' },
      { id: 'soup-letos-special', name: "Leto's Special Soup", price: 550, note: 'Hearty signature chef broth with premium toppings' },
    ],
  },
  {
    id: 'fries',
    label: 'Fries',
    subtitle: 'Crisp hand-cut golden fries finished with signature sauces',
    image: IMAGES.burgerCombo,
    imageAlt: 'Crispy seasoned french fries served in wire basket with dipping sauce',
    items: [
      { id: 'fries-loaded', name: 'Loaded Fries', price: 720, note: 'Smothered in melted cheese, spiced chicken & sauces' },
      { id: 'fries-french', name: 'French Fries', price: 280, note: 'Crisp golden classic cut' },
      { id: 'fries-garlic-mayo', name: 'Garlic Mayo Fries', price: 330, note: 'Drizzled with house roasted-garlic mayo' },
      { id: 'fries-bbq', name: 'BBQ Fries', price: 499, note: 'Smoky barbecue glaze & seasoning' },
      { id: 'fries-plain', name: 'Plain Fries', price: 390, note: 'Full-portion lightly salted crisp fries' },
    ],
  },
  {
    id: 'noodles',
    label: 'Noodles',
    subtitle: 'Wok-tossed noodles with crisp vegetables & savory sauces',
    image: IMAGES.steaksGrill,
    imageAlt: 'Hot skillet culinary dishes crafted fresh to order',
    items: [
      { id: 'noodles-letos-special', name: "Leto's Special Chowmein", price: 1430, note: 'Wok-seared house special noodles with generous protein' },
      { id: 'noodles-chicken', name: 'Chicken Chowmein', price: 1199, note: 'Classic stir-fried noodles with tender chicken strips' },
    ],
  },
  {
    id: 'coffee-tea',
    label: 'Coffee & Tea',
    subtitle: 'Velvety espresso craft, iced brews, and signature chai',
    image: IMAGES.cafeAtmosphere,
    imageAlt: 'Rosetta latte art cappuccino and tall iced coffee on dark marble table',
    items: [
      { id: 'coffee-letos-special', name: "Leto's Special Coffee", price: 690, note: 'House signature rich dark roast blend' },
      { id: 'coffee-cappuccino', name: 'Cappuccino', price: 599, note: 'Double espresso topped with silky micro-foam' },
      { id: 'coffee-cold', name: 'Cold Coffee', price: 630, note: 'Chilled blended espresso over ice & cream' },
      { id: 'tea-letos-special', name: "Leto's Special Tea", price: 299, note: 'Aromatic slow-brewed Lahori house chai' },
    ],
  },
  {
    id: 'cold-drinks',
    label: 'Cold Drinks',
    subtitle: 'Chilled refreshments and mineral water for the table',
    image: IMAGES.burgerCombo,
    imageAlt: 'Chilled cola glass with ice and condensation on dark slate',
    items: [
      { id: 'drink-regular', name: 'Regular Drink', price: 90 },
      { id: 'drink-half-litre', name: 'Half Litre Drink', price: 150 },
      { id: 'drink-1-litre', name: '1 Litre Drink', price: 200 },
      { id: 'drink-1-5-litre', name: '1.5 Litre Drink', price: 250 },
      { id: 'drink-water-small', name: 'Water Small', price: 80 },
      { id: 'drink-water-large', name: 'Water Large', price: 150 },
    ],
  },
];

export const PIZZA_SIZES: PizzaSize[] = ['Small', 'Medium', 'Large', 'XL'];

export const PREMIUM_PIZZAS: PizzaItem[] = [
  {
    id: 'pizza-veggie-lover',
    name: 'Veggie Lover',
    description: 'Garden bell peppers, sweet corn, olives, onions & bubbling mozzarella',
    prices: { Small: 600, Medium: 860, Large: 1360, XL: 1800 },
  },
  {
    id: 'pizza-chicken-tikka',
    name: 'Chicken Tikka',
    description: 'Charcoal-spiced tikka chicken, red onion & aromatic herb tomato base',
    prices: { Small: 730, Medium: 1350, Large: 1850, XL: 2450 },
  },
  {
    id: 'pizza-super-supreme',
    name: 'Super Supreme',
    description: 'Rich combination of seasoned chicken, smoky sausages, olives & peppers',
    prices: { Small: 730, Medium: 1350, Large: 1850, XL: 2450 },
  },
  {
    id: 'pizza-chicken-fajita',
    name: 'Chicken Fajita',
    description: 'Fajita-marinated chicken strips, caramelized peppers & golden mozzarella',
    prices: { Small: 730, Medium: 1350, Large: 1850, XL: 2450 },
  },
  {
    id: 'pizza-peri-peri',
    name: 'Peri Peri',
    description: 'Fiery peri peri spiced chicken drizzled with signature smoky sauce',
    prices: { Small: 730, Medium: 1350, Large: 1850, XL: 2450 },
  },
  {
    id: 'pizza-bar-bq',
    name: 'Bar BQ',
    description: 'Smoky barbecue-glazed chicken with red onions & melted cheese',
    prices: { Small: 730, Medium: 1350, Large: 1850, XL: 2450 },
  },
  {
    id: 'pizza-pepperoni',
    name: 'Pepperoni',
    description: 'Classic edge-to-edge savory pepperoni over rich San Marzano-style sauce',
    prices: { Small: 730, Medium: 1350, Large: 1850, XL: 2450 },
  },
];

export const SIGNATURE_PIZZAS: PizzaItem[] = [
  {
    id: 'sig-kabab-crust',
    name: 'Kabab Crust',
    description: 'Hand-stretched crust stuffed with charcoal-grilled seekh kabab, crowned with rich chicken & cheese',
    prices: { Small: 850, Medium: 1550, Large: 2100, XL: 2750 },
  },
  {
    id: 'sig-malai-boti',
    name: 'Malai Boti',
    description: 'Creamy, velvety malai boti chunks roasted to perfection over double mozzarella & signature white sauce',
    prices: { Small: 850, Medium: 1550, Large: 2100, XL: 2750 },
  },
];

export const MAIN_COURSE_ITEMS: MenuItem[] = [
  { id: 'main-manchurian', name: 'Chicken Manchurian', price: 1199, note: 'Tender chicken in glossy sweet-savory Manchurian glaze' },
  { id: 'main-black-pepper', name: 'Chicken Black Pepper', price: 1330, note: 'Wok-seared chicken with cracked black pepper & crisp peppers' },
  { id: 'main-chilli-dry', name: 'Chicken Chilli Dry', price: 1250, note: 'Fiery dry-tossed crispy strips with green chillies & ginger' },
  { id: 'main-cashew-nut', name: 'Chicken Cashew Nut', price: 1399, note: 'Roasted cashews tossed with velvety savory chicken' },
  { id: 'main-almond', name: 'Chicken Almond', price: 1299, note: 'Toasted almonds & tender chicken in rich house sauce' },
  { id: 'main-shashlik', name: 'Chicken Shashlik', price: 1000, note: 'Skewered bell peppers, onions & chicken in tangy tomato sauce' },
];

export const STEAK_ITEMS: MenuItem[] = [
  { id: 'steak-italian', name: 'Italian Steak', price: 1650, note: 'Herb-crusted seared fillet with rich Italian garlic-tomato reduction' },
  { id: 'steak-mexican', name: 'Mexican Steak', price: 1650, note: 'Bold charred skillet fillet with spicy salsa & smoky jalapeno glaze' },
  { id: 'steak-mushroom', name: 'Mushroom Steak', price: 1650, note: 'Cast-iron seared fillet bathed in creamy wild mushroom pepper sauce' },
];

export const SPECIAL_DEALS: DealItem[] = [
  {
    id: 'deal-1',
    title: 'Deal 1',
    price: 830,
    items: ['1 Zinger Burger', '1 Regular Fries', '1 Regular Drink'],
    image: IMAGES.burgerCombo,
    imageAlt: 'Deal 1 featuring Zinger Burger, Regular Fries and Regular Drink',
  },
  {
    id: 'deal-2',
    title: 'Deal 2',
    price: 1250,
    items: ['1 Zinger Burger', '1 Cheese Burger', '1 Regular Fries', '1 Regular Drink'],
    image: IMAGES.heroFeast,
    imageAlt: 'Deal 2 featuring Zinger Burger, Cheese Burger, Fries and Drink',
  },
  {
    id: 'deal-3',
    title: 'Deal 3',
    price: 1550,
    items: ['1 Small Pizza', '1 Zinger Burger', '1 Regular Fries', '1 Regular Drink'],
    image: IMAGES.pizzaShowcase,
    imageAlt: 'Deal 3 featuring Small Pizza, Zinger Burger, Regular Fries and Drink',
  },
  {
    id: 'deal-4',
    title: 'Deal 4',
    price: 1800,
    items: ['1 Medium Pizza', '5 Hot Wings', '1.5 Litre Drink'],
    image: IMAGES.birthdayFeast,
    imageAlt: 'Deal 4 featuring Medium Pizza, Hot Wings and 1.5 Litre Drink',
  },
  {
    id: 'deal-5',
    title: 'Deal 5',
    price: 2400,
    items: [],
    image: IMAGES.steaksGrill,
    imageAlt: 'Deal 5 Feast Combo at Cafe Letos',
    pendingConfirmationNote: 'Full combo breakdown (pizza size & sides) confirmed directly with our kitchen on WhatsApp prior to order dispatch.',
  },
];

export const BIRTHDAY_DEAL = {
  title: 'Birthday Special Deal',
  price: 10000,
  items: [
    "3 Leto's Special Medium Pizzas",
    '2 Pound Cake',
    '1.5 Litre Drink',
    '1 Membership Card',
    'Free Decoration',
  ],
  image: IMAGES.birthdayFeast,
  imageAlt: "Birthday celebration feast with three pizzas and chocolate birthday cake at Cafe Leto's",
};

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-burgers',
    title: 'Gourmet Burgers',
    category: 'Char-Grilled & Crispy',
    image: IMAGES.heroFeast,
    imageAlt: 'Gourmet brioche burger with melted cheddar at Cafe Letos',
    aspectClass: 'md:col-span-2 md:row-span-2',
    objectPosition: 'object-left',
  },
  {
    id: 'gal-pizzas',
    title: 'Freshly Prepared Pizzas',
    category: 'Stone-Baked Artisanal',
    image: IMAGES.pizzaShowcase,
    imageAlt: 'Freshly baked chicken tikka pizza with charred crust',
    aspectClass: 'md:col-span-1 md:row-span-1',
    objectPosition: 'object-center',
  },
  {
    id: 'gal-fries',
    title: 'Loaded Fries & Combos',
    category: 'Golden Crispy Sides',
    image: IMAGES.burgerCombo,
    imageAlt: 'Crispy golden fries and zinger burger combo on dark slate',
    aspectClass: 'md:col-span-1 md:row-span-1',
    objectPosition: 'object-left',
  },
  {
    id: 'gal-coffee',
    title: 'Artisan Coffee',
    category: 'Espresso & Cold Brew',
    image: IMAGES.cafeAtmosphere,
    imageAlt: 'Latte art cappuccino and iced coffee on dark marble table',
    aspectClass: 'md:col-span-1 md:row-span-1',
    objectPosition: 'object-bottom',
  },
  {
    id: 'gal-steaks',
    title: 'Main Course & Steaks',
    category: 'Cast-Iron Seared',
    image: IMAGES.steaksGrill,
    imageAlt: 'Sizzling mushroom and peppercorn steak on cast iron skillet',
    aspectClass: 'md:col-span-1 md:row-span-1',
    objectPosition: 'object-center',
  },
  {
    id: 'gal-shawarma',
    title: 'Shawarma & Parathas',
    category: 'Flame-Roasted Wraps',
    image: IMAGES.pizzaShowcase,
    imageAlt: 'Roasted spiced chicken preparation and wraps at Cafe Letos',
    aspectClass: 'md:col-span-1 md:row-span-1',
    objectPosition: 'object-right',
  },
  {
    id: 'gal-pasta',
    title: 'Wok Noodles & Pasta',
    category: 'Savory House Plates',
    image: IMAGES.steaksGrill,
    imageAlt: 'Rich savory main course platter crafted fresh to order',
    aspectClass: 'md:col-span-1 md:row-span-1',
    objectPosition: 'object-left',
  },
  {
    id: 'gal-atmosphere',
    title: 'Restaurant Atmosphere',
    category: 'Shahdara Town · Lahore',
    image: IMAGES.birthdayFeast,
    imageAlt: 'Warm evening candlelit dining room at Cafe Letos Lahore',
    aspectClass: 'md:col-span-2 md:row-span-1',
    objectPosition: 'object-center',
  },
];
