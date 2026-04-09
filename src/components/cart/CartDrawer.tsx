"use client";

import { X, ShoppingBag } from "lucide-react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";
import styles from "./cart.module.css";
import Link from "next/link";

export default function CartDrawer() {
  const { isCartOpen, setIsCartOpen, items, removeItem, cartTotal } = useCart();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={styles.drawerOverlay}
            onClick={() => setIsCartOpen(false)}
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.4, ease: "easeInOut" }}
            className={styles.drawer}
          >
            <div className={styles.header}>
              <h2 className={styles.title}>Your Cart</h2>
              <button
                onClick={() => setIsCartOpen(false)}
                className={styles.closeBtn}
                aria-label="Close cart"
              >
                <X className="w-6 h-6" strokeWidth={1} />
              </button>
            </div>

            <div className={styles.cartContent}>
              {items.length === 0 ? (
                <div className={styles.emptyState}>
                  <ShoppingBag className={`w-12 h-12 ${styles.emptyStateIcon}`} strokeWidth={0.5} />
                  <p>Your cart is currently empty.</p>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className={styles.checkoutBtn}
                    style={{ marginTop: "1rem" }}
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.product.id} className={styles.cartItem}>
                    <div className={styles.itemImageContainer}>
                      <Image
                        src={item.product.featuredImage?.url || "/images/bright_lux_hero_1775207758214.png"}
                        alt={item.product.featuredImage?.altText || item.product.title}
                        fill
                        className={styles.itemImage}
                      />
                    </div>
                    <div className={styles.itemDetails}>
                      <div className={styles.itemHeader}>
                        <Link 
                          href={`/product/${item.product.handle}`} 
                          className={styles.itemTitle}
                          onClick={() => setIsCartOpen(false)}
                        >
                          {item.product.title}
                        </Link>
                        <span className={styles.itemPrice}>
                          ${(parseFloat(item.product.price.amount) * item.quantity).toFixed(2)}
                        </span>
                      </div>
                      <p className={styles.quantity}>Qty: {item.quantity}</p>
                      <button
                        onClick={() => removeItem(item.product.id)}
                        className={styles.removeBtn}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className={styles.footer}>
                <div className={styles.totals}>
                  <span>Total</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
                <button
                  className={styles.checkoutBtn}
                  onClick={async () => {
                    // Check if it's mock data
                    if (items.some((item) => item.product.id.includes("Product/"))) {
                      alert("You are viewing mock products! Once you add real items to Shopify, this will redirect to checkout.");
                      return;
                    }

                    try {
                      const { handleCheckout } = await import('@/app/actions');
                      const cartItems = items.map(item => ({
                        variantId: (item.product as any).variantId || item.product.id,
                        quantity: item.quantity
                      }));
                      
                      const result = await handleCheckout(cartItems);
                      if (result.url) {
                        window.location.href = result.url;
                      } else {
                        alert("Failed to create checkout session.");
                      }
                    } catch (err) {
                      console.error("Checkout error:", err);
                    }
                  }}
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
