"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import styles from "./hero.module.css";

export default function Hero() {
  return (
    <div className={styles.hero}>
      {/* Background Image */}
      <motion.div
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.8, ease: [0.33, 1, 0.68, 1] }}
        className={styles.bgWrapper}
      >
        <Image
          src="/images/bright_lux_hero_1775207758214.png"
          alt="Elegant Menlux styling"
          fill
          className={styles.bgImage}
          priority
        />
        <div className={styles.overlay} />
      </motion.div>

      {/* Content */}
      <div className={`${styles.content} luxury-container`}>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
          className={styles.subtitle}
        >
          The New Standard
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.7, ease: [0.25, 1, 0.5, 1] }}
          className={styles.title}
        >
          Your ultimate
          <br />
          <span className={styles.titleAccent}>style</span> destination
        </motion.h1>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1, ease: "easeOut" }}
        >
          <Link
            href="/collections/all"
            className={styles.shopButton}
          >
            <span className={styles.shopButtonText}>Shop the Collection</span>
          </Link>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className={styles.scrollIndicator}
      >
        <span className={styles.scrollText}>Discover</span>
        <div className={styles.scrollLine}>
          <motion.div
            animate={{ y: [0, 40] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            className={styles.scrollMovingLine}
          />
        </div>
      </motion.div>
    </div>
  );
}
