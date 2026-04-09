import { getProducts } from "@/lib/shopify";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/layout/Header";
import QuickCheckoutForm from "@/components/cart/QuickCheckoutForm";
import styles from "./page.module.css";

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((p: any) => ({
    handle: p.handle,
  }));
}

export default async function ProductPage({ params }: { params: Promise<{ handle: string }> }) {
  const resolvedParams = await params;
  const products = await getProducts();
  const product = products.find((p: any) => p.handle === resolvedParams.handle);

  if (!product) {
    notFound();
  }

  // Related products: same category but different product, fallback to random others
  const relatedProducts = products
    .filter((p: any) => p.id !== product.id)
    .sort(() => 0.5 - Math.random())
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
            <Image
              src={product.featuredImage?.url || "/images/bright_lux_hero_1775207758214.png"}
              alt={product.featuredImage?.altText || product.title}
              fill
              className={styles.productImage}
              priority
            />
          </div>
          
          <div className={styles.formSection}>
            <h1 className={styles.title}>{product.title}</h1>
            <p className={styles.description}>{product.description}</p>
            <QuickCheckoutForm product={product} />
          </div>
        </div>

        {/* Related Products Section */}
        <section className={styles.relatedSection}>
          <div className={styles.relatedHeader}>
            <span className={styles.relatedSubtitle}>You May Also Like</span>
            <h2 className={styles.relatedTitle}>Related Products</h2>
          </div>
          
          <div className={styles.relatedGrid}>
            {relatedProducts.map((p: any) => (
              <Link key={p.id} href={`/product/${p.handle}`} className={styles.relatedCard}>
                <div className={styles.relatedImageContainer}>
                  <Image
                    src={p.featuredImage?.url || "/images/bright_lux_hero_1775207758214.png"}
                    alt={p.featuredImage?.altText || p.title}
                    fill
                    className={styles.relatedImage}
                  />
                  <div className={styles.relatedImageOverlay} />
                </div>
                <div className={styles.relatedInfo}>
                  <h3 className={styles.relatedProductTitle}>{p.title}</h3>
                  <p className={styles.relatedProductPrice}>${p.price?.amount}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
