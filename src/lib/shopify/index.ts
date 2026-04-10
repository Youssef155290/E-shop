const domain = process.env.SHOPIFY_STORE_DOMAIN;
const storefrontAccessToken = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN;

async function shopifyFetch<T>({
  headers,
  query,
  variables
}: {
  headers?: HeadersInit;
  query: string;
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
      cache: 'no-store' // Always fetch fresh data
    });

    const body = await result.json();

    if (body.errors) {
      console.error('Shopify GraphQL Error:', JSON.stringify(body.errors));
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

// ============ PRODUCTS ============

export async function getProducts(options?: { query?: string; reverse?: boolean; sortKey?: string; first?: number }) {
  try {
    const res = await shopifyFetch<any>({
      query: `
        query getProducts($first: Int!, $reverse: Boolean, $sortKey: ProductSortKeys) {
          products(first: $first, reverse: $reverse, sortKey: $sortKey) {
            edges {
              node {
                id
                handle
                title
                description
                productType
                tags
                priceRange {
                  maxVariantPrice {
                    amount
                    currencyCode
                  }
                }
                images(first: 5) {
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
                      title
                      availableForSale
                      price {
                        amount
                        currencyCode
                      }
                    }
                  }
                }
              }
            }
          }
        }
      `,
      variables: {
        first: options?.first || 20,
        reverse: options?.reverse || false,
        sortKey: options?.sortKey || 'CREATED_AT'
      }
    });

    const products = res.body.data.products.edges;

    if (!products || products.length === 0) {
      console.log("Shopify store has no products yet.");
      return [];
    }

    return products.map(({ node }: any) => {
      const isAvailable = node.variants.edges.some((variant: any) => variant.node.availableForSale);
      return {
        id: node.id,
        handle: node.handle,
        title: node.title,
        description: node.description,
        productType: node.productType || '',
        tags: node.tags || [],
        price: node.priceRange.maxVariantPrice,
        featuredImage: node.images.edges[0]?.node || null,
        images: node.images.edges.map((e: any) => e.node),
        availableForSale: isAvailable,
        variantId: node.variants.edges[0]?.node.id || null,
        variants: node.variants.edges.map((e: any) => e.node),
      };
    });
  } catch (e) {
    console.error("Shopify API fetch failed:", e);
    return [];
  }
}

// ============ SINGLE PRODUCT ============

export async function getProductByHandle(handle: string) {
  try {
    const res = await shopifyFetch<any>({
      query: `
        query getProductByHandle($handle: String!) {
          productByHandle(handle: $handle) {
            id
            handle
            title
            description
            descriptionHtml
            productType
            tags
            priceRange {
              maxVariantPrice {
                amount
                currencyCode
              }
            }
            images(first: 10) {
              edges {
                node {
                  url
                  altText
                  width
                  height
                }
              }
            }
            variants(first: 20) {
              edges {
                node {
                  id
                  title
                  availableForSale
                  price {
                    amount
                    currencyCode
                  }
                  selectedOptions {
                    name
                    value
                  }
                }
              }
            }
          }
        }
      `,
      variables: { handle }
    });

    const node = res.body.data.productByHandle;
    if (!node) return null;

    const isAvailable = node.variants.edges.some((v: any) => v.node.availableForSale);
    return {
      id: node.id,
      handle: node.handle,
      title: node.title,
      description: node.description,
      descriptionHtml: node.descriptionHtml,
      productType: node.productType || '',
      tags: node.tags || [],
      price: node.priceRange.maxVariantPrice,
      featuredImage: node.images.edges[0]?.node || null,
      images: node.images.edges.map((e: any) => e.node),
      availableForSale: isAvailable,
      variantId: node.variants.edges[0]?.node.id || null,
      variants: node.variants.edges.map((e: any) => e.node),
    };
  } catch (e) {
    console.error("Failed to fetch product by handle:", e);
    return null;
  }
}

// ============ COLLECTIONS ============

export async function getCollections() {
  try {
    const res = await shopifyFetch<any>({
      query: `
        query getCollections {
          collections(first: 10) {
            edges {
              node {
                id
                handle
                title
                description
                image {
                  url
                  altText
                  width
                  height
                }
              }
            }
          }
        }
      `
    });

    const collections = res.body.data.collections.edges;
    return collections.map(({ node }: any) => ({
      id: node.id,
      handle: node.handle,
      title: node.title,
      description: node.description,
      imageUrl: node.image?.url || null,
      altText: node.image?.altText || node.title,
    }));
  } catch (e) {
    console.error("Failed to fetch collections:", e);
    return [];
  }
}

// ============ COLLECTION PRODUCTS ============

export async function getCollectionProducts(handle: string) {
  try {
    const res = await shopifyFetch<any>({
      query: `
        query getCollectionProducts($handle: String!) {
          collectionByHandle(handle: $handle) {
            id
            title
            description
            products(first: 20) {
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
        }
      `,
      variables: { handle }
    });

    const collection = res.body.data.collectionByHandle;
    if (!collection) return { title: handle, description: '', products: [] };

    const products = collection.products.edges.map(({ node }: any) => ({
      id: node.id,
      handle: node.handle,
      title: node.title,
      description: node.description,
      price: node.priceRange.maxVariantPrice,
      featuredImage: node.images.edges[0]?.node || null,
      availableForSale: node.variants.edges.some((v: any) => v.node.availableForSale),
      variantId: node.variants.edges[0]?.node.id || null,
    }));

    return { title: collection.title, description: collection.description, products };
  } catch (e) {
    console.error("Failed to fetch collection products:", e);
    return { title: handle, description: '', products: [] };
  }
}

// ============ CART / CHECKOUT ============

export async function createCartAndCheckout(items: { variantId: string; quantity: number }[]) {
  const lines = items.map(item => ({
    merchandiseId: item.variantId,
    quantity: item.quantity
  }));

  const res = await shopifyFetch<any>({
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
      input: { lines }
    }
  });

  const cart = res.body.data.cartCreate.cart;
  return cart.checkoutUrl;
}
