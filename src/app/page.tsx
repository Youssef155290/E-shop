import Header from "@/components/layout/Header";
import Hero from "@/components/home/Hero";
import { getProducts, getCollections } from "@/lib/shopify";

export const dynamic = 'force-dynamic';
import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";
import FadeIn from "@/components/ui/FadeIn";
import ProductCard from "@/components/home/ProductCard";

export default async function Home() {
  const [products, collections] = await Promise.all([
    getProducts(),
    getCollections(),
  ]);

  return (
    <main className={styles.pageContainer}>
      <Header />
      <Hero />
      
      {/* Collections Section */}
      {collections.length > 0 && (
        <section className={`${styles.collectionsSection} luxury-container`}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionSubtitle}>Curated</span>
            <h2 className={styles.sectionTitle}>The Collections</h2>
          </div>
          
          <div className={styles.collectionsGrid}>
            {collections.map((collection: any, index: number) => (
              <FadeIn key={collection.handle} delay={index * 0.15}>
                <Link href={`/collections/${collection.handle}`} className={styles.collectionCard}>
                  <div className={styles.collectionImageContainer}>
                    {collection.imageUrl ? (
                      <Image
                        src={collection.imageUrl}
                        alt={collection.altText || collection.title}
                        fill
                        className={styles.collectionImage}
                      />
                    ) : (
                      <div style={{ background: '#f0ede8', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <span style={{ fontSize: '1.5rem', color: '#999' }}>{collection.title}</span>
                      </div>
                    )}
                    <div className={styles.collectionOverlay} />
                  </div>
                  <h3 className={styles.collectionTitle}>{collection.title}</h3>
                  <p className={styles.discoverLink}>
                    <span className={styles.discoverLine} />
                    Discover
                    <span className={styles.discoverLine} />
                  </p>
                </Link>
              </FadeIn>
            ))}
          </div>
        </section>
      )}

      {/* Products Section */}
      <section className={styles.productsSection}>
        <div className="luxury-container">
          <div className={styles.productsHeader}>
            <div>
              <span className={styles.sectionSubtitle}>New Arrivals</span>
              <h2 className={styles.sectionTitle}>Signature Pieces</h2>
            </div>
            <Link href="/collections/all" className={styles.viewAll}>
              View All 
              <span className={styles.viewAllLine} />
            </Link>
          </div>

          {products.length > 0 ? (
            <div className={styles.productsGrid}>
              {products.map((product: any, index: number) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '4rem 0', color: '#999' }}>
              <p style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>No products yet</p>
              <p>Add products in your Shopify Admin to see them here.</p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
