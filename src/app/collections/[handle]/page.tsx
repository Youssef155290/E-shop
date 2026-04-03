import Header from "@/components/layout/Header";
import { MOCK_PRODUCTS } from "@/lib/shopify/mockData";
import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";
import AddToCartButton from "@/components/cart/AddToCartButton";
import FadeIn from "@/components/ui/FadeIn";

export default async function CollectionPage({ params }: { params: Promise<{ handle: string }> }) {
  const resolvedParams = await params;
  const isAll = resolvedParams.handle === "all";
  const title = isAll 
    ? "All Collections" 
    : resolvedParams.handle.charAt(0).toUpperCase() + resolvedParams.handle.slice(1);

  // Simple mock filter
  const products = isAll 
    ? MOCK_PRODUCTS 
    : MOCK_PRODUCTS.filter(p => !p.handle.includes('not-existing') && (p.title.toLowerCase().includes(resolvedParams.handle) || p.handle.includes(resolvedParams.handle)));

  return (
    <main className={styles.pageContainer}>
      <Header />
      
      <div className={styles.headerSpacer} />

      <section className="luxury-container py-12">
        <div className={styles.pageHeader}>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.subtitle}>Curated selections for the modern gentleman.</p>
        </div>

        <div className={styles.productsGrid}>
          {products.map((product, index) => (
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
                <div className={styles.productInfo}>
                  <h3 className={styles.productTitle}>{product.title}</h3>
                  <p className={styles.productPrice}>${product.price.amount}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>
    </main>
  );
}
