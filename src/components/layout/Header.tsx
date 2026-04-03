"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Search, ShoppingBag, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Logo from "@/components/ui/Logo";
import styles from "./header.module.css";
import { useCart } from "@/context/CartContext";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { cartCount, setIsCartOpen } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`${styles.header} ${
        isScrolled ? styles.headerGlass : styles.headerTransparent
      }`}
    >
      <div className={`luxury-container ${styles.container}`}>
        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(true)}
          className={styles.mobileMenuBtn}
          aria-label="Open menu"
        >
          <Menu className="w-6 h-6" strokeWidth={1.5} />
        </button>

        {/* Desktop Navigation (Left) */}
        <nav className={styles.desktopNav}>
          <Link href="/collections/suits" className={styles.navLink}>
            Suits
          </Link>
          <Link href="/collections/accessories" className={styles.navLink}>
            Accessories
          </Link>
          <Link href="/collections/shoes" className={styles.navLink}>
            Footwear
          </Link>
        </nav>

        {/* Logo (Center) */}
        <div className={styles.logoContainer}>
          <Logo />
        </div>

        {/* Icons (Right) */}
        <div className={styles.iconGroup}>
          <button className={`${styles.iconBtn} ${styles.desktopIcon}`} aria-label="Search" onClick={() => alert('Search coming soon!')}>
            <Search className="w-5 h-5" strokeWidth={1.5} />
          </button>
          <button className={styles.iconBtn} aria-label="Cart" onClick={() => setIsCartOpen(true)}>
            <ShoppingBag className="w-5 h-5" strokeWidth={1.5} />
            {cartCount > 0 && (
              <span className={styles.cartBadge}>
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className={styles.drawerOverlay}
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.4, ease: "easeInOut" }}
              className={styles.drawer}
            >
              <div className={styles.drawerHeader}>
                <div style={{ transform: "scale(0.75)", transformOrigin: "left center" }}>
                  <Logo />
                </div>
                <button onClick={() => setMobileMenuOpen(false)} className={styles.closeBtn}>
                  <X className="w-6 h-6" strokeWidth={1.5} />
                </button>
              </div>

              <nav className={styles.drawerNav}>
                <Link href="/collections/suits" onClick={() => setMobileMenuOpen(false)} className={styles.drawerNavLink}>
                  Suits
                </Link>
                <Link href="/collections/accessories" onClick={() => setMobileMenuOpen(false)} className={styles.drawerNavLink}>
                  Accessories
                </Link>
                <Link href="/collections/shoes" onClick={() => setMobileMenuOpen(false)} className={styles.drawerNavLink}>
                  Footwear
                </Link>
                <Link href="/about" onClick={() => setMobileMenuOpen(false)} className={styles.drawerNavLink}>
                  Le Maison
                </Link>
              </nav>

              <div className={styles.drawerFooter}>
                <Link href="/account" className={styles.drawerFooterLink}>My Account</Link>
                <button className={styles.drawerFooterLink}>
                  <Search className="w-4 h-4" /> <span>Search</span>
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
