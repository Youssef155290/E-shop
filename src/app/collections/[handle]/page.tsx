import Header from "@/components/layout/Header";
import { getProducts, getCollectionProducts } from "@/lib/shopify";
import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";
import FadeIn from "@/components/ui/FadeIn";

export const dynamic = 'force-dynamic';

export default async function CollectionPage({ params }: { params: Promise<{ handle: string }> }) {
  const resolvedParams = await params;
  const isAll = resolvedParams.handle === "all";

  let title: string;
  let products: any[];

  if (isAll) {
    title = "All Products";
    products = await getProducts();
  } else {
    const collection = await getCollectionProducts(resolvedParams.handle);
    title = collection.title || resolvedParams.handle;
    products = collection.products;
  }

  return (
    <main className={styles.pageContainer}>
      <Header />
      
      <div className={styles.headerSpacer} />

      <section className="luxury-container py-12">
        <div className={styles.pageHeader}>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.subtitle}>Curated selections for the modern gentleman.</p>
        </div>

        {products.length > 0 ? (
          <div className={styles.productsGrid}>
            {products.map((product: any, index: number) => (
              <FadeIn key={product.id} delay={index * 0.1}>
                <Link href={`/product/${product.handle}`} className={styles.productCard}>
                  <div className={styles.productImageContainer}>
                    {product.featuredImage?.url ? (
                      <Image
                        src={product.featuredImage.url}
                        alt={product.featuredImage.altText || product.title}
                        fill
                        className={styles.productImage}
                      />
                    ) : (
                      <div style={{ background: '#f0ede8', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <span style={{ color: '#999' }}>{product.title}</span>
                      </div>
                    )}
                    <div className={styles.productOverlay} />
                    <span className={styles.availabilityTag}>
                      {product.availableForSale ? 'Disponible' : 'Épuisé'}
                    </span>
                  </div>
                  <div className={styles.productInfo}>
                    <h3 className={styles.productTitle}>{product.title}</h3>
                    <p className={styles.productPrice}>{product.price?.amount} {product.price?.currencyCode}</p>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '4rem 0', color: '#999' }}>
            <p style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>No products in this collection</p>
            <p>Add products to this collection in your Shopify Admin.</p>
            <Link href="/" style={{ display: 'inline-block', marginTop: '1rem', textDecoration: 'underline' }}>
              ← Back to Home
            </Link>
          </div>
        )}
      </section>
    </main>
  );
}
