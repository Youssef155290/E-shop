"use client";

import { useCart } from "@/context/CartContext";
import { Product } from "@/lib/shopify/mockData";
import { motion } from "framer-motion";

export default function AddToCartButton({ 
  product, 
  className 
}: { 
  product: Product; 
  className?: string;
}) {
  const { addItem } = useCart();

  return (
    <motion.button 
      whileTap={{ scale: 0.95 }}
      whileHover={{ scale: 1.02 }}
      className={className}
      onClick={(e) => {
        e.preventDefault(); // In case it's inside a Link
        addItem(product);
      }}
    >
      Add to Cart
    </motion.button>
  );
}
