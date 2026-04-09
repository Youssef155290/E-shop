"use server";

import { createCartAndCheckout } from "@/lib/shopify";

export async function handleCheckout(items: { variantId: string; quantity: number }[]) {
  try {
    const url = await createCartAndCheckout(items);
    return { url, error: null };
  } catch (error) {
    console.error("Checkout error:", error);
    return { url: null, error: "Failed to create checkout" };
  }
}
