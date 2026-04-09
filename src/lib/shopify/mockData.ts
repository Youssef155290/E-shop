export type Product = {
  id: string;
  handle: string;
  title: string;
  description: string;
  price: {
    amount: string;
    currencyCode: string;
  };
  featuredImage: {
    url: string;
    altText: string;
    width: number;
    height: number;
  };
  availableForSale: boolean;
  category?: string;
};

export const MOCK_PRODUCTS: Product[] = [
  {
    id: "gid://shopify/Product/1",
    handle: "bespoke-navy-suit",
    title: "The Signature Navy Suit",
    description: "Crafted from super 150s Italian wool, this signature navy suit offers an impeccable fit and unparalleled luxury. Features a half-canvas construction with hand-finished lapels.",
    price: { amount: "1250.00", currencyCode: "USD" },
    featuredImage: {
      url: "/images/bright_lux_hero_1775207758214.png",
      altText: "Man wearing a cream suit",
      width: 1024,
      height: 1024,
    },
    availableForSale: true,
    category: "suits",
  },
  {
    id: "gid://shopify/Product/2",
    handle: "heritage-chronograph",
    title: "Heritage Chronograph",
    description: "A masterpiece of horology. Automatic movement, sapphire crystal, and an 18k rose gold case. Water-resistant to 100 meters with a genuine alligator strap.",
    price: { amount: "4800.00", currencyCode: "USD" },
    featuredImage: {
      url: "/images/luxury_watch_accessory_1775206929876.png",
      altText: "Luxury mechanical watch",
      width: 1024,
      height: 1024,
    },
    availableForSale: true,
    category: "accessories",
  },
  {
    id: "gid://shopify/Product/3",
    handle: "polished-oxford-shoes",
    title: "Oxford Dress Shoes",
    description: "Handcrafted from premium full-grain leather with a Blake-stitched sole. Offering a timeless aesthetic and supreme comfort for all-day wear.",
    price: { amount: "650.00", currencyCode: "USD" },
    featuredImage: {
      url: "/images/luxury_shoes_1775207779486.png",
      altText: "Polished Oxford Shoes",
      width: 1024,
      height: 1024,
    },
    availableForSale: true,
    category: "shoes",
  },
  {
    id: "gid://shopify/Product/4",
    handle: "premium-leather-briefcase",
    title: "Executive Briefcase",
    description: "Rich brown leather textures, elegant and sophisticated for the modern gentleman. Features brass hardware and a padded laptop compartment.",
    price: { amount: "890.00", currencyCode: "USD" },
    featuredImage: {
      url: "/images/luxury_briefcase_1775207808705.png",
      altText: "Premium Leather Briefcase",
      width: 1024,
      height: 1024,
    },
    availableForSale: true,
    category: "accessories",
  },
  {
    id: "gid://shopify/Product/5",
    handle: "charcoal-double-breasted",
    title: "Charcoal Double Breasted",
    description: "A statement piece for the bold gentleman. Double-breasted closure with peak lapels, crafted from a luxurious wool-cashmere blend.",
    price: { amount: "1450.00", currencyCode: "USD" },
    featuredImage: {
      url: "/images/bright_lux_hero_1775207758214.png",
      altText: "Charcoal double breasted suit",
      width: 1024,
      height: 1024,
    },
    availableForSale: true,
    category: "suits",
  },
  {
    id: "gid://shopify/Product/6",
    handle: "silk-pocket-square-set",
    title: "Silk Pocket Square Set",
    description: "A curated set of 4 hand-rolled Italian silk pocket squares. Each piece features a unique pattern to complement any ensemble.",
    price: { amount: "220.00", currencyCode: "USD" },
    featuredImage: {
      url: "/images/luxury_watch_accessory_1775206929876.png",
      altText: "Silk pocket squares",
      width: 1024,
      height: 1024,
    },
    availableForSale: true,
    category: "accessories",
  },
  {
    id: "gid://shopify/Product/7",
    handle: "suede-loafers",
    title: "Italian Suede Loafers",
    description: "Unlined suede loafers in deep burgundy. Hand-finished with a flexible leather sole for effortless summer elegance.",
    price: { amount: "520.00", currencyCode: "USD" },
    featuredImage: {
      url: "/images/luxury_shoes_1775207779486.png",
      altText: "Italian suede loafers",
      width: 1024,
      height: 1024,
    },
    availableForSale: true,
    category: "shoes",
  },
  {
    id: "gid://shopify/Product/8",
    handle: "midnight-tuxedo",
    title: "Midnight Tuxedo",
    description: "The definitive black-tie essential. Grosgrain silk lapels, satin-covered buttons, and a slim-fit silhouette cut from Italian virgin wool.",
    price: { amount: "1850.00", currencyCode: "USD" },
    featuredImage: {
      url: "/images/bright_lux_hero_1775207758214.png",
      altText: "Midnight tuxedo",
      width: 1024,
      height: 1024,
    },
    availableForSale: true,
    category: "suits",
  },
];

export const MOCK_CATEGORIES = [
  {
    handle: "suits",
    title: "Bespoke Suits",
    imageUrl: "/images/bright_lux_hero_1775207758214.png",
  },
  {
    handle: "accessories",
    title: "Fine Accessories",
    imageUrl: "/images/luxury_watch_accessory_1775206929876.png",
  },
  {
    handle: "shoes",
    title: "Oxford Footwear",
    imageUrl: "/images/luxury_shoes_1775207779486.png",
  }
];
