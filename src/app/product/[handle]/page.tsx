import { getProducts, getProductByHandle } from "@/lib/shopify";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/layout/Header";
import QuickCheckoutForm from "@/components/cart/QuickCheckoutForm";
import styles from "./page.module.css";

export const dynamic = 'force-dynamic';

export default async function ProductPage({ params }: { params: Promise<{ handle: string }> }) {
  const resolvedParams = await params;
  const product = await getProductByHandle(resolvedParams.handle);

  if (!product) {
    notFound();
  }

  // Fetch all products for "related" section (exclude current)
  const allProducts = await getProducts();
  const relatedProducts = allProducts
    .filter((p: any) => p.id !== product.id)
    .slice(0, 4);

  return (
    <>
      <Header />
      <main className={styles.productPage}>
        {/* Breadcrumb */}
        <nav className={styles.breadcrumb}>
          <Link href="/">Home</Link>
          <span>/</span>
          <Link href="/collections/all">Shop</Link>
          <span>/</span>
          <span className={styles.breadcrumbActive}>{product.title}</span>
        </nav>

        {/* Main Product Layout */}
        <div className={styles.layout}>
          <div className={styles.imageSection}>
            {product.featuredImage?.url ? (
              <Image
                src={product.featuredImage.url}
                alt={product.featuredImage.altText || product.title}
                fill
                className={styles.productImage}
                priority
              />
            ) : (
              <div style={{ background: '#f0ede8', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontSize: '1.5rem', color: '#999' }}>{product.title}</span>
              </div>
            )}
          </div>
          
          <div className={styles.formSection}>
            <h1 className={styles.title}>{product.title}</h1>
            <p className={styles.description}>{product.description}</p>
            <QuickCheckoutForm product={product} />
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className={styles.relatedSection}>
            <div className={styles.relatedHeader}>
              <span className={styles.relatedSubtitle}>You May Also Like</span>
              <h2 className={styles.relatedTitle}>Related Products</h2>
            </div>
            
            <div className={styles.relatedGrid}>
              {relatedProducts.map((p: any) => (
                <Link key={p.id} href={`/product/${p.handle}`} className={styles.relatedCard}>
                  <div className={styles.relatedImageContainer}>
                    {p.featuredImage?.url ? (
                      <Image
                        src={p.featuredImage.url}
                        alt={p.featuredImage.altText || p.title}
                        fill
                        className={styles.relatedImage}
                      />
                    ) : (
                      <div style={{ background: '#f0ede8', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <span style={{ color: '#999' }}>{p.title}</span>
                      </div>
                    )}
                    <div className={styles.relatedImageOverlay} />
                  </div>
                  <div className={styles.relatedInfo}>
                    <h3 className={styles.relatedProductTitle}>{p.title}</h3>
                    <p className={styles.relatedProductPrice}>{p.price?.amount} {p.price?.currencyCode}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
    </>
  );
}
