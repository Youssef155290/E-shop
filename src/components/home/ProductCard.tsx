"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Heart } from "lucide-react";
import AddToCartButton from "@/components/cart/AddToCartButton";
import QuickCheckoutForm from "@/components/cart/QuickCheckoutForm";
import styles from "@/app/page.module.css";
import FadeIn from "@/components/ui/FadeIn";

export default function ProductCard({ product, index }: { product: any, index: number }) {
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      <FadeIn delay={index * 0.1}>
        <div className={styles.productCard}>
          <div className={styles.productImageContainer}>
            <Image
              src={product.featuredImage?.url || "/images/bright_lux_hero_1775207758214.png"}
              alt={product.featuredImage?.altText || product.title}
              fill
              className={styles.productImage}
            />
            {/* Heart Icon to trigger inline checkout */}
            <button 
              onClick={() => setIsCheckoutOpen(!isCheckoutOpen)}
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
                cursor: 'pointer',
                zIndex: 10,
                boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
              }}
              title="Quick Checkout"
            >
              <Heart size={20} fill={isCheckoutOpen ? "var(--accent)" : "none"} color={isCheckoutOpen ? "var(--accent)" : "black"} />
            </button>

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
          <div style={{ textAlign: 'center' }}>
            <h3 className={styles.productTitle}>{product.title}</h3>
            <p className={styles.productPrice}>${product.price.amount}</p>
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

      {isCheckoutOpen && (
        <div style={{ marginTop: '1rem', animation: 'fadeIn 0.3s' }}>
          <QuickCheckoutForm product={product} />
        </div>
      )}
    </div>
  );
}
