"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";
import AddToCartButton from "@/components/cart/AddToCartButton";
import styles from "@/app/page.module.css";
import FadeIn from "@/components/ui/FadeIn";

export default function ProductCard({ product, index }: { product: any, index: number }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      <FadeIn delay={index * 0.1}>
        <div className={styles.productCard}>
          <Link href={`/product/${product.handle}`} className={styles.productImageContainer} style={{ display: 'block' }}>
            <Image
              src={product.featuredImage?.url || "/placeholder.jpg"}
              alt={product.featuredImage?.altText || product.title}
              fill
              className={styles.productImage}
            />
            {/* Heart Icon acts as a call-to-action on the image */}
            <div
              style={{
                position: 'absolute',
                top: '1rem',
                right: '1rem',
                background: 'white',
                border: 'none',
                borderRadius: '50%',
                width: '36px',
                height: '36px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 10,
                boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
              }}
              title="Quick Checkout"
            >
              <Heart size={20} color="black" />
            </div>

            <div className={styles.productOverlay} />
            
            <div className={styles.quickAdd} onClick={(e) => e.preventDefault()}>
              <AddToCartButton 
                className={styles.quickAddButton} 
                product={product} 
              />
            </div>
            
            <span className={styles.availabilityTag}>
              {product.availableForSale ? 'Disponible' : 'Épuisé'}
            </span>
          </Link>
          <div style={{ textAlign: 'center' }}>
            <h3 className={styles.productTitle}>{product.title}</h3>
            <p className={styles.productPrice}>{product.price?.amount} {product.price?.currencyCode}</p>
            <Link 
              href={`/product/${product.handle}`}
              style={{ 
                display: 'inline-block', 
                marginTop: '0.5rem', 
                fontSize: '0.875rem', 
                textDecoration: 'underline',
                color: 'var(--accent)'
              }}
            >
              View Product
            </Link>
          </div>
        </div>
      </FadeIn>
    </div>
  );
}
