import { getProducts } from "@/lib/shopify";
import Image from "next/image";
import { notFound } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import QuickCheckoutForm from "@/components/cart/QuickCheckoutForm";
import styles from "./page.module.css";

// This enables statically generating these routes at build time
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

  return (
    <>
      <Header />
      <main className={styles.productPage}>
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
      </main>
      <Footer />
    </>
  );
}
