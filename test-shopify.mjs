const domain = 'e-shop-10347.myshopify.com';
const token = '90fd59dc6c0ea3eecccb6e66605efa4e';

const query = `
{
  products(first: 5) {
    edges {
      node {
        id
        title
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
    body: JSON.stringify({ query })
  });
  
  const text = await res.text();
  console.log(text);
}

test();
