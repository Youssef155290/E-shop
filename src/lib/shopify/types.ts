export type Product = {
  id: string;
  handle: string;
  title: string;
  description: string;
  descriptionHtml?: string;
  productType?: string;
  tags?: string[];
  price: {
    amount: string;
    currencyCode: string;
  };
  featuredImage: {
    url: string;
    altText: string;
    width: number;
    height: number;
  } | null;
  images?: {
    url: string;
    altText: string;
    width: number;
    height: number;
  }[];
  availableForSale: boolean;
  variantId?: string | null;
  variants?: {
    id: string;
    title: string;
    availableForSale: boolean;
    price: {
      amount: string;
      currencyCode: string;
    };
    selectedOptions?: {
      name: string;
      value: string;
    }[];
  }[];
  category?: string;
};
