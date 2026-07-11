import { useState, useCallback } from "react";
import { Link } from "wouter";
import { Heart, ShoppingBag, Eye, GitCompare } from "lucide-react";
import { Product } from "../data/products";
import { useCart } from "../contexts/CartContext";
import { useWishlist } from "../contexts/WishlistContext";
import { useCompare } from "../contexts/CompareContext";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "../contexts/LanguageContext";

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

function getBadge(product: Product): { label: string; bg: string } | null {
  if (product.isNew && product.isBestSeller) return { label: "New · Bestseller", bg: "#1a1a1a" };
  if (product.isNew) return { label: "New", bg: "#1a1a1a" };
  if (product.isBestSeller) return { label: "Bestseller", bg: "#5c3d2e" };
  return null;
}

export default function ProductCard({ product, onQuickView }: ProductCardProps) {
  const [hovered, setHovered] = useState(false);
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { addToCompare, removeFromCompare, isInCompare } = useCompare();
  const { toast } = useToast();
  const { t } = useLanguage();

  const badge = getBadge(product);
  const inWishlist = isInWishlist(product.id);
  const inCompare = isInCompare(product.id);
  const hoverImage = product.images?.[1];
  const hasHoverImage = !!hoverImage;

  const handleCompare = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (inCompare) {
      removeFromCompare(product.id);
    } else {
      const added = addToCompare(product);
      if (!added) {
        toast({ title: "Compare limit reached", description: "You can compare up to 4 products at once.", variant: "destructive" });
      } else {
        toast({ title: "Added to compare", description: `${product.name} added. View at /compare.` });
      }
    }
  }, [addToCompare, removeFromCompare, inCompare, product, toast]);

  const handleAddToCart = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    toast({
      title: t("addToBag"),
      description: `${product.name} has been added to your bag.`,
    });
  }, [addToCart, product, toast, t]);

  const handleWishlist = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  }, [toggleWishlist, product]);

  const handleQuickView = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onQuickView?.(product);
  }, [onQuickView, product]);

  return (
    <div
      style={{
        background: "#fff", position: "relative", cursor: "pointer",
        borderRadius: "4px",
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
        boxShadow: hovered ? "0 16px 40px rgba(0,0,0,0.1)" : "0 0 0 rgba(0,0,0,0)",
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* ── Image area ─────────────────────────────────────── */}
      <Link
        href={`/product/${product.id}`}
        style={{
          display: "block", position: "relative", overflow: "hidden",
          background: "#f5f5f5", aspectRatio: "3/4",
        }}
      >
        {/* Badge — top left */}
        {badge && (
          <span style={{
            position: "absolute", top: "10px", left: "10px", zIndex: 3,
            background: badge.bg, color: "#fff",
            fontSize: "10px", fontWeight: 700,
            padding: "4px 7px",
            letterSpacing: "0.04em",
            textTransform: "uppercase",
            lineHeight: 1.2,
            whiteSpace: "nowrap",
          }}>
            {badge.label}
          </span>
        )}

        {/* Wishlist heart — top right, always visible */}
        <button
          onClick={handleWishlist}
          aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
          style={{
            position: "absolute", top: "10px", right: "10px", zIndex: 3,
            width: "34px", height: "34px", borderRadius: "50%",
            background: "rgba(255,255,255,0.95)", border: "1px solid #e0e0e0",
            display: "flex", alignItems: "center", justifyContent: "center",
            cursor: "pointer",
            transition: "transform 0.15s ease",
            transform: inWishlist ? "scale(1.1)" : "scale(1)",
          }}
        >
          <Heart style={{
            width: "15px", height: "15px",
            color: inWishlist ? "#c0392b" : "#333",
            fill: inWishlist ? "#c0392b" : "none",
            transition: "color 0.15s, fill 0.15s",
          }} />
        </button>

        {/* Primary image */}
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          style={{
            position: "absolute", inset: 0,
            width: "100%", height: "100%",
            objectFit: "contain",
            padding: "32px 28px",
            opacity: (hovered && hasHoverImage) ? 0 : 1,
            transform: hovered ? "scale(1.04)" : "scale(1)",
            transition: "opacity 0.35s ease, transform 0.45s ease",
          }}
          onError={(e) => {
            const el = e.target as HTMLImageElement;
            el.onerror = null;
            el.src = product.category === "Skincare"
              ? "/images/type-foundation.png"
              : product.category === "Perfume"
              ? "/images/miss-dior-official.jpg"
              : "/images/type-foundation.png";
          }}
        />

        {/* Hover image (second image — crossfade) */}
        {hasHoverImage && (
          <img
            src={hoverImage}
            alt={`${product.name} — alternate view`}
            loading="lazy"
            style={{
              position: "absolute", inset: 0,
              width: "100%", height: "100%",
              objectFit: "contain",
              padding: "32px 28px",
              opacity: hovered ? 1 : 0,
              transform: hovered ? "scale(1.04)" : "scale(1)",
              transition: "opacity 0.35s ease, transform 0.45s ease",
            }}
            onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
          />
        )}

        {/* Quick View — appears above Add to Bag on hover */}
        <div style={{
          position: "absolute",
          bottom: hovered ? "58px" : "50px",
          left: 0, right: 0,
          display: "flex", justifyContent: "center",
          opacity: hovered ? 1 : 0,
          transition: "opacity 0.2s ease 0.05s, bottom 0.22s ease",
          pointerEvents: hovered ? "auto" : "none",
          zIndex: 2,
        }}>
          <button
            onClick={handleQuickView}
            style={{
              display: "flex", alignItems: "center", gap: "5px",
              background: "rgba(255,255,255,0.92)",
              border: "1px solid #ccc",
              padding: "6px 14px",
              fontSize: "10px", fontWeight: 700,
              letterSpacing: "0.07em", textTransform: "uppercase",
              cursor: "pointer",
              backdropFilter: "blur(4px)",
              color: "#1a1a1a",
              borderRadius: "2px",
            }}
          >
            <Eye style={{ width: "11px", height: "11px" }} />
            {t("quickView")}
          </button>
        </div>

        {/* Add to Bag — slides up on hover */}
        <button
          onClick={handleAddToCart}
          style={{
            position: "absolute", bottom: 0, left: 0, right: 0,
            height: "48px",
            background: "#1a1a1a",
            color: "#fff",
            border: "none", cursor: "pointer",
            fontSize: "11px", fontWeight: 700,
            letterSpacing: "0.08em", textTransform: "uppercase",
            display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
            transform: hovered ? "translateY(0)" : "translateY(100%)",
            transition: "transform 0.22s ease, background 0.15s ease",
            zIndex: 2,
          }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "#333"; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "#1a1a1a"; }}
        >
          <ShoppingBag style={{ width: "14px", height: "14px" }} />
          {t("addToBag")}
        </button>
      </Link>

      {/* ── Product info ────────────────────────────────────── */}
      <div style={{ padding: "12px 0 16px" }}>
        {/* Brand */}
        <p style={{
          fontSize: "10px", fontWeight: 700,
          color: "#888", letterSpacing: "0.06em",
          textTransform: "uppercase", margin: "0 0 4px",
          lineHeight: 1.2,
        }}>
          {product.brand}
        </p>

        {/* Name */}
        <Link href={`/product/${product.id}`} style={{ textDecoration: "none" }}>
          <p style={{
            fontSize: "13px", fontWeight: 500, color: "#1a1a1a",
            margin: "0 0 3px", lineHeight: 1.4,
            display: "-webkit-box", WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical", overflow: "hidden",
          }}>
            {product.name}
          </p>
        </Link>

        {/* Subcategory */}
        {product.subcategory && (
          <p style={{ fontSize: "11px", color: "#aaa", margin: "0 0 7px", lineHeight: 1.3 }}>
            {product.subcategory}
          </p>
        )}

        {/* Rating row */}
        <div style={{ display: "flex", alignItems: "center", gap: "3px", marginBottom: "9px" }}>
          {[1, 2, 3, 4, 5].map((i) => (
            <span key={i} style={{
              fontSize: "11px",
              color: i <= Math.round(product.rating) ? "#d4a017" : "#e0e0e0",
              lineHeight: 1,
            }}>★</span>
          ))}
          <span style={{ fontSize: "11px", color: "#aaa", marginLeft: "2px" }}>
            {product.rating.toFixed(1)}
          </span>
          <span style={{ fontSize: "10px", color: "#ccc", marginLeft: "1px" }}>
            ({product.reviews?.toLocaleString()})
          </span>
        </div>

        {/* Price row */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <p style={{ fontSize: "15px", fontWeight: 700, color: "#1a1a1a", margin: 0 }}>
            ${product.price.toFixed(2)}
          </p>
          {product.originalPrice && product.originalPrice > product.price && (
            <p style={{ fontSize: "13px", color: "#aaa", margin: 0, textDecoration: "line-through" }}>
              ${product.originalPrice.toFixed(2)}
            </p>
          )}
          {product.originalPrice && product.originalPrice > product.price && (
            <p style={{ fontSize: "11px", color: "#c0392b", margin: 0, fontWeight: 700 }}>
              -{Math.round((1 - product.price / product.originalPrice) * 100)}%
            </p>
          )}
        </div>

        {/* Filter badges row — Vegan / Cruelty Free / SPF */}
        {(product.vegan || product.crueltyFree || product.hasSPF) && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: "4px", marginTop: "7px" }}>
            {product.vegan && (
              <span style={{
                fontSize: "9px", fontWeight: 700, letterSpacing: "0.04em",
                color: "#2d7a4a", border: "1px solid #2d7a4a",
                padding: "2px 6px", borderRadius: "2px", textTransform: "uppercase",
              }}>Vegan</span>
            )}
            {product.crueltyFree && (
              <span style={{
                fontSize: "9px", fontWeight: 700, letterSpacing: "0.04em",
                color: "#5c3d7a", border: "1px solid #5c3d7a",
                padding: "2px 6px", borderRadius: "2px", textTransform: "uppercase",
              }}>Cruelty Free</span>
            )}
            {product.hasSPF && (
              <span style={{
                fontSize: "9px", fontWeight: 700, letterSpacing: "0.04em",
                color: "#1a5f7a", border: "1px solid #1a5f7a",
                padding: "2px 6px", borderRadius: "2px", textTransform: "uppercase",
              }}>SPF</span>
            )}
          </div>
        )}

        {/* Compare button */}
        <button
          onClick={handleCompare}
          style={{
            marginTop: "8px",
            display: "flex", alignItems: "center", gap: "5px",
            background: "none", border: "none", cursor: "pointer", padding: 0,
            fontSize: "10px", fontWeight: 600, letterSpacing: "0.04em",
            textTransform: "uppercase",
            color: inCompare ? "#C8A45D" : "#aaa",
            transition: "color 0.15s",
          }}
        >
          <GitCompare style={{ width: "11px", height: "11px" }} />
          {inCompare ? "Added to Compare" : "Compare"}
        </button>
      </div>
    </div>
  );
}
