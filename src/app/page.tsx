import Header from "@/components/layout/Header";
import Hero from "@/components/home/Hero";
import { MOCK_PRODUCTS, MOCK_CATEGORIES } from "@/lib/shopify/mockData";
import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";
import AddToCartButton from "@/components/cart/AddToCartButton";
import FadeIn from "@/components/ui/FadeIn";

export default function Home() {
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
            {MOCK_PRODUCTS.map((product, index) => (
              <FadeIn key={product.id} delay={index * 0.1}>
                <div className={styles.productCard}>
                  <div className={styles.productImageContainer}>
                    <Image
                      src={product.featuredImage.url}
                      alt={product.featuredImage.altText}
                      fill
                      className={styles.productImage}
                    />
                    <div className={styles.productOverlay} />
                    
                    <div className={styles.quickAdd}>
                      <AddToCartButton 
                        className={styles.quickAddButton} 
                        product={product} 
                      />
                    </div>
                    
                    <span className={styles.availabilityTag}>
                      Disponible
                    </span>
                  </div>
                  <div>
                    <h3 className={styles.productTitle}>{product.title}</h3>
                    <p className={styles.productPrice}>${product.price.amount}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
