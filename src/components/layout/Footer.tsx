import Link from "next/link";
import Logo from "@/components/ui/Logo";
import styles from "./footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`luxury-container ${styles.container}`}>
        <div className={styles.brand}>
          <Logo />
          <p className={styles.brandDescription}>
            Redefining modern luxury. Exquisite tailoring, premium materials, and unparalleled craftsmanship for the discerning gentleman.
          </p>
          <div className={styles.socials}>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="Instagram">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="Facebook">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="Twitter">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="YouTube">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 7.1C2.5 7.1 2 9.4 2 12s.5 4.9.5 4.9A2.4 2.4 0 0 0 4.2 18.6C6.5 19 12 19 12 19s5.5 0 7.8-.4a2.4 2.4 0 0 0 1.7-1.7C22 16.9 22 14.6 22 12s-.5-4.9-.5-4.9A2.4 2.4 0 0 0 19.8 5.4C17.5 5 12 5 12 5s-5.5 0-7.8.4A2.4 2.4 0 0 0 2.5 7.1z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/></svg>
            </a>
          </div>
        </div>

        <div className={styles.linkGroup}>
          <h3 className={styles.linkTitle}>Client Services</h3>
          <ul className={styles.linkList}>
            <li><Link href="/contact" className={styles.link}>Contact Us</Link></li>
            <li><Link href="/faq" className={styles.link}>FAQ</Link></li>
            <li><Link href="/shipping" className={styles.link}>Shipping & Returns</Link></li>
            <li><Link href="/track" className={styles.link}>Track Order</Link></li>
          </ul>
        </div>

        <div className={styles.linkGroup}>
          <h3 className={styles.linkTitle}>House of Menlux</h3>
          <ul className={styles.linkList}>
            <li><Link href="/about" className={styles.link}>Our Story</Link></li>
            <li><Link href="/sustainability" className={styles.link}>Sustainability</Link></li>
            <li><Link href="/careers" className={styles.link}>Careers</Link></li>
            <li><Link href="/bespoke" className={styles.link}>Bespoke Services</Link></li>
          </ul>
        </div>
      </div>

      <div className={`luxury-container ${styles.bottomBar}`}>
        <p className={styles.copyright}>&copy; {new Date().getFullYear()} Menlux. All rights reserved.</p>
        <div className={styles.legalLinks}>
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
