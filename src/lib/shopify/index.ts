import { MOCK_PRODUCTS } from "./mockData";

const domain = process.env.SHOPIFY_STORE_DOMAIN;
const storefrontAccessToken = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN;

async function shopifyFetch<T>({
  cache = 'force-cache',
  headers,
  query,
  tags,
  variables
}: {
  cache?: RequestCache;
  headers?: HeadersInit;
  query: string;
  tags?: string[];
  variables?: Record<string, any>;
}): Promise<{ status: number; body: T } | never> {
  try {
    const result = await fetch(`https://${domain}/api/2024-01/graphql.json`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Storefront-Access-Token': storefrontAccessToken!,
        ...headers
      },
      body: JSON.stringify({
        ...(query && { query }),
        ...(variables && { variables })
      }),
      cache,
      ...(tags && { next: { tags } })
    });

    const body = await result.json();

    if (body.errors) {
      throw body.errors[0];
    }

    return {
      status: result.status,
      body
    };
  } catch (e) {
    console.error('Error fetching from Shopify:', e);
    throw e;
  }
}

export async function getProducts(options?: { query?: string; reverse?: boolean; sortKey?: string }) {
  try {
    const res = await shopifyFetch<any>({
      query: `
        query getProducts($query: String, $reverse: Boolean, $sortKey: ProductSortKeys) {
          products(first: 10, query: $query, reverse: $reverse, sortKey: $sortKey) {
            edges {
              node {
                id
                handle
                title
                description
                priceRange {
                  maxVariantPrice {
                    amount
                    currencyCode
                  }
                }
                images(first: 1) {
                  edges {
                    node {
                      url
                      altText
                      width
                      height
                    }
                  }
                }
                variants(first: 10) {
                  edges {
                    node {
                      id
                      availableForSale
                    }
                  }
                }
              }
            }
          }
        }
      `,
      variables: {
        query: options?.query || '',
        reverse: options?.reverse || false,
        sortKey: options?.sortKey || 'CREATED_AT'
      }
    });

    const products = res.body.data.products.edges;

    // HYBRID LOGIC: If the Shopify store returns 0 products, fall back to our beautiful mock data!
    if (!products || products.length === 0) {
      console.log("Shopify store has no products yet. Falling back to Mock Data...");
      return MOCK_PRODUCTS;
    }

    // Map the GraphQL response to match our Product type (based on mockData.ts)
    return products.map(({ node }: any) => {
      const isAvailable = node.variants.edges.some((variant: any) => variant.node.availableForSale);
      return {
        id: node.id,
        handle: node.handle,
        title: node.title,
        description: node.description,
        price: node.priceRange.maxVariantPrice,
        featuredImage: node.images.edges[0]?.node || null,
        availableForSale: isAvailable,
        // Grab the first variant ID for the Cart!
        variantId: node.variants.edges[0]?.node.id || null
      };
    });
  } catch (e) {
    // If the API request completely fails (e.g., config error), still fall back to mock!
    console.log("Shopify API fetch failed. Falling back to Mock Data...");
    return MOCK_PRODUCTS;
  }
}

// Check out cart creation logic!
export async function createCartAndCheckout(items: { variantId: string; quantity: number }[]) {
  // If we are using mock data (which have fake IDs), we can't create a real Shopify cart.
  if (items.some(item => !item.variantId || item.variantId.startsWith('mock_') || item.variantId.includes('Product/'))) {
     return null;
  }

  const lines = items.map(item => ({
    merchandiseId: item.variantId,
    quantity: item.quantity
  }));

  const res = await shopifyFetch<any>({
    cache: 'no-store', // Carts should never be cached
    query: `
      mutation cartCreate($input: CartInput) {
        cartCreate(input: $input) {
          cart {
            id
            checkoutUrl
          }
          userErrors {
            field
            message
          }
        }
      }
    `,
    variables: {
      input: {
        lines
      }
    }
  });

  const cart = res.body.data.cartCreate.cart;
  return cart.checkoutUrl; // This gives us a direct link to the Shopify checkout screen!
}
