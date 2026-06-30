import { useEffect, useMemo } from "react";
import { products, Product } from "../data/products";

const KEY = "amara_recently_viewed";
const MAX = 8;

export function trackRecentlyViewed(productId: string): void {
  try {
    const stored: string[] = JSON.parse(localStorage.getItem(KEY) || "[]");
    const updated = [productId, ...stored.filter((id) => id !== productId)].slice(0, MAX);
    localStorage.setItem(KEY, JSON.stringify(updated));
  } catch {}
}

export function useRecentlyViewed(excludeId?: string): Product[] {
  return useMemo(() => {
    try {
      const stored: string[] = JSON.parse(localStorage.getItem(KEY) || "[]");
      return stored
        .filter((id) => id !== excludeId)
        .map((id) => products.find((p) => p.id === id))
        .filter((p): p is Product => Boolean(p))
        .slice(0, MAX);
    } catch {
      return [];
    }
  }, [excludeId]);
}

export function useTrackAndGetRecentlyViewed(productId: string | undefined): Product[] {
  useEffect(() => {
    if (productId) trackRecentlyViewed(productId);
  }, [productId]);

  return useRecentlyViewed(productId);
}
