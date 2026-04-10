const domain = 'e-shop-10347.myshopify.com';
const token = '90fd59dc6c0ea3eecccb6e66605efa4e';

const query = `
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
`;

async function test() {
  const res = await fetch(`https://${domain}/api/2024-01/graphql.json`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Storefront-Access-Token': token
    },
    body: JSON.stringify({ 
      query, 
      variables: { first: 20, reverse: false, sortKey: 'CREATED_AT' }
    })
  });
  
  const text = await res.text();
  console.log(text);
}

test();
