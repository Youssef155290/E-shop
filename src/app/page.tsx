import Header from "@/components/layout/Header";
import Hero from "@/components/home/Hero";
import { MOCK_CATEGORIES } from "@/lib/shopify/mockData";
import { getProducts } from "@/lib/shopify";
import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";
import FadeIn from "@/components/ui/FadeIn";
import ProductCard from "@/components/home/ProductCard";

export default async function Home() {
  const products = await getProducts();

  return (
    <main className={styles.pageContainer}>
      <Header />
      <Hero />
      
      {/* Featured Categories (Arched Style) */}
      <section className={`${styles.collectionsSection} luxury-container`}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionSubtitle}>Curated</span>
          <h2 className={styles.sectionTitle}>The Collections</h2>
        </div>
        
        <div className={styles.collectionsGrid}>
          {MOCK_CATEGORIES.map((category, index) => (
            <FadeIn key={category.handle} delay={index * 0.15}>
              <Link href={`/collections/${category.handle}`} className={styles.collectionCard}>
                <div className={styles.collectionImageContainer}>
                  <Image
                    src={category.imageUrl}
                    alt={category.title}
                    fill
                    className={styles.collectionImage}
                  />
                  <div className={styles.collectionOverlay} />
                </div>
                <h3 className={styles.collectionTitle}>{category.title}</h3>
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

      {/* Featured Products */}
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

        <div className={styles.productsGrid}>
            {products.map((product: any, index: number) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
