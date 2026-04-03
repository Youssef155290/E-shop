"use client";

import Link from "next/link";
import styles from "./logo.module.css";

export default function Logo({ className = "" }: { className?: string }) {
  // If className has scale/origin from parent Tailwind injected, keep it or replace that logic.
  // But let's pass down className directly for scaling. 
  // Wait, I stripped tailwind completely including scale-75, origin-left, so I need to remove that from parent Header.tsx too or apply it via inline style.
  // Since style is isolated, inline style is better for dynamic scaling.
  
  return (
    <Link href="/" className={`${styles.logoLink} ${className}`}>
      <span className={styles.logoText}>
        Menlux
      </span>
      <div className={styles.logoUnderline} />
    </Link>
  );
}
