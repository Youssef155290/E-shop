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
};

export const MOCK_PRODUCTS: Product[] = [
  {
    id: "gid://shopify/Product/1",
    handle: "bespoke-navy-suit",
    title: "The Signature Navy Suit",
    description: "Crafted from super 150s Italian wool, this signature navy suit offers an impeccable fit and unparalleled luxury.",
    price: { amount: "1250.00", currencyCode: "USD" },
    featuredImage: {
      url: "/images/bright_lux_hero_1775207758214.png",
      altText: "Man wearing a cream suit",
      width: 1024,
      height: 1024,
    },
    availableForSale: true,
  },
  {
    id: "gid://shopify/Product/2",
    handle: "heritage-chronograph",
    title: "Heritage Chronograph",
    description: "A masterpiece of horology. Automatic movement, sapphire crystal, and an 18k rose gold case.",
    price: { amount: "4800.00", currencyCode: "USD" },
    featuredImage: {
      url: "/images/luxury_watch_accessory_1775206929876.png",
      altText: "Luxury mechanical watch",
      width: 1024,
      height: 1024,
    },
    availableForSale: true,
  },
  {
    id: "gid://shopify/Product/3",
    handle: "polished-oxford-shoes",
    title: "Oxford Dress Shoes",
    description: "Handcrafted from premium leather, offering a timeless aesthetic and supreme comfort.",
    price: { amount: "650.00", currencyCode: "USD" },
    featuredImage: {
      url: "/images/luxury_shoes_1775207779486.png",
      altText: "Polished Oxford Shoes",
      width: 1024,
      height: 1024,
    },
    availableForSale: true,
  },
  {
    id: "gid://shopify/Product/4",
    handle: "premium-leather-briefcase",
    title: "Executive Briefcase",
    description: "Rich brown leather textures, elegant and sophisticated for the modern gentleman.",
    price: { amount: "890.00", currencyCode: "USD" },
    featuredImage: {
      url: "/images/luxury_briefcase_1775207808705.png",
      altText: "Premium Leather Briefcase",
      width: 1024,
      height: 1024,
    },
    availableForSale: true,
  }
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
