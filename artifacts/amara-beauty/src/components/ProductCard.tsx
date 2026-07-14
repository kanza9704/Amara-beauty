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

function getBadge(product: Product): { label: string; bg: string; color: string } | null {
  if (product.isNew && product.isBestSeller) return { label: "New · Bestseller", bg: "#1a1a1a", color: "#fff" };
  if (product.isNew) return { label: "New", bg: "#1a1a1a", color: "#fff" };
  if (product.isBestSeller) return { label: "Bestseller", bg: "#f5f0e8", color: "#8b6914" };
  return null;
}

const FALLBACK_SRC = "/images/product-placeholder.svg";

export default function ProductCard({ product, onQuickView }: ProductCardProps) {
  const [hovered, setHovered] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [hoverImgError, setHoverImgError] = useState(false);
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { addToCompare, removeFromCompare, isInCompare } = useCompare();
  const { toast } = useToast();
  const { t } = useLanguage();

  const badge = getBadge(product);
  const inWishlist = isInWishlist(product.id);
  const inCompare = isInCompare(product.id);
  const shadeCount = product.shades?.length ?? 0;

  // Find first image that is different from the hero — Sephora hover pattern
  const hoverImage = product.images?.find(
    (src) => typeof src === "string" && src.trim().length > 0 && src !== product.image
  ) ?? null;
  const hasHoverImage = !!hoverImage && !hoverImgError;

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
        background: "#fff",
        position: "relative",
        cursor: "pointer",
        transform: hovered ? "translateY(-3px)" : "translateY(0)",
        boxShadow: hovered ? "0 12px 32px rgba(0,0,0,0.09)" : "none",
        transition: "transform 0.28s ease, box-shadow 0.28s ease",
        display: "flex",
        flexDirection: "column",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* ── Image area ─────────────────────────────────────── */}
      <Link
        href={`/product/${product.id}`}
        style={{
          display: "block",
          position: "relative",
          overflow: "hidden",
          background: "#f7f7f7",
          aspectRatio: "4 / 5",
          flexShrink: 0,
        }}
      >
        {/* Badge — top left */}
        {badge && (
          <span style={{
            position: "absolute", top: "10px", left: "10px", zIndex: 3,
            background: badge.bg, color: badge.color,
            fontSize: "10px", fontWeight: 700,
            padding: "4px 8px",
            letterSpacing: "0.05em",
            textTransform: "uppercase",
            lineHeight: 1.2,
            whiteSpace: "nowrap",
          }}>
            {badge.label}
          </span>
        )}

        {/* Wishlist heart — top right */}
        <button
          onClick={handleWishlist}
          aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
          style={{
            position: "absolute", top: "10px", right: "10px", zIndex: 3,
            width: "32px", height: "32px", borderRadius: "50%",
            background: "rgba(255,255,255,0.95)", border: "1px solid #e8e8e8",
            display: "flex", alignItems: "center", justifyContent: "center",
            cursor: "pointer",
            transition: "transform 0.15s ease",
            transform: inWishlist ? "scale(1.1)" : "scale(1)",
          }}
        >
          <Heart style={{
            width: "14px", height: "14px",
            color: inWishlist ? "#c0392b" : "#333",
            fill: inWishlist ? "#c0392b" : "none",
            transition: "color 0.15s, fill 0.15s",
          }} />
        </button>

        {/* Primary image */}
        <img
          src={imgError ? FALLBACK_SRC : product.image}
          alt={product.name}
          loading="lazy"
          style={{
            position: "absolute", inset: 0,
            width: "100%", height: "100%",
            objectFit: "contain",
            padding: "28px 24px",
            opacity: (hovered && hasHoverImage) ? 0 : 1,
            transform: hovered ? "scale(1.04)" : "scale(1)",
            transition: "opacity 0.32s ease, transform 0.42s ease",
          }}
          onError={() => setImgError(true)}
        />

        {/* Hover image (second image — crossfade) */}
        {hoverImage && (
          <img
            src={hoverImage}
            alt={`${product.name} — alternate view`}
            loading="lazy"
            style={{
              position: "absolute", inset: 0,
              width: "100%", height: "100%",
              objectFit: "contain",
              padding: "28px 24px",
              opacity: (hovered && hasHoverImage) ? 1 : 0,
              transform: hovered ? "scale(1.04)" : "scale(1)",
              transition: "opacity 0.32s ease, transform 0.42s ease",
            }}
            onError={() => setHoverImgError(true)}
          />
        )}

        {/* Quick View — slides up on hover */}
        <div style={{
          position: "absolute",
          bottom: hovered ? "54px" : "44px",
          left: 0, right: 0,
          display: "flex", justifyContent: "center",
          opacity: hovered ? 1 : 0,
          transition: "opacity 0.2s ease 0.04s, bottom 0.22s ease",
          pointerEvents: hovered ? "auto" : "none",
          zIndex: 2,
        }}>
          <button
            onClick={handleQuickView}
            style={{
              display: "flex", alignItems: "center", gap: "5px",
              background: "rgba(255,255,255,0.94)",
              border: "1px solid #d0d0d0",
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
            height: "46px",
            background: "#1a1a1a",
            color: "#fff",
            border: "none", cursor: "pointer",
            fontSize: "10px", fontWeight: 700,
            letterSpacing: "0.08em", textTransform: "uppercase",
            display: "flex", alignItems: "center", justifyContent: "center", gap: "7px",
            transform: hovered ? "translateY(0)" : "translateY(100%)",
            transition: "transform 0.22s ease",
            zIndex: 2,
          }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "#333"; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "#1a1a1a"; }}
        >
          <ShoppingBag style={{ width: "13px", height: "13px" }} />
          {t("addToBag")}
        </button>
      </Link>

      {/* ── Product info ────────────────────────────────────── */}
      <div style={{ padding: "11px 0 14px", flex: 1, display: "flex", flexDirection: "column", gap: "2px" }}>
        {/* Brand */}
        <p style={{
          fontSize: "10px", fontWeight: 700,
          color: "#999", letterSpacing: "0.07em",
          textTransform: "uppercase", margin: 0,
          lineHeight: 1.2,
        }}>
          {product.brand}
        </p>

        {/* Name */}
        <Link href={`/product/${product.id}`} style={{ textDecoration: "none" }}>
          <p style={{
            fontSize: "13px", fontWeight: 500, color: "#1a1a1a",
            margin: "3px 0 0", lineHeight: 1.4,
            display: "-webkit-box", WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical", overflow: "hidden",
          }}>
            {product.name}
          </p>
        </Link>

        {/* Subcategory */}
        {product.subcategory && (
          <p style={{ fontSize: "11px", color: "#b0b0b0", margin: "1px 0 0", lineHeight: 1.3 }}>
            {product.subcategory}
          </p>
        )}

        {/* Rating row */}
        <div style={{ display: "flex", alignItems: "center", gap: "3px", marginTop: "5px" }}>
          {[1, 2, 3, 4, 5].map((i) => (
            <span key={i} style={{
              fontSize: "11px",
              color: i <= Math.round(product.rating) ? "#c8960c" : "#e0e0e0",
              lineHeight: 1,
            }}>★</span>
          ))}
          <span style={{ fontSize: "11px", color: "#999", marginLeft: "3px" }}>
            {product.rating.toFixed(1)}
          </span>
          <span style={{ fontSize: "10px", color: "#ccc", marginLeft: "1px" }}>
            ({product.reviews?.toLocaleString()})
          </span>
        </div>

        {/* Price row */}
        <div style={{ display: "flex", alignItems: "center", gap: "7px", marginTop: "5px" }}>
          <p style={{ fontSize: "14px", fontWeight: 700, color: "#1a1a1a", margin: 0 }}>
            ${product.price.toFixed(2)}
          </p>
          {product.originalPrice && product.originalPrice > product.price && (
            <>
              <p style={{ fontSize: "12px", color: "#bbb", margin: 0, textDecoration: "line-through" }}>
                ${product.originalPrice.toFixed(2)}
              </p>
              <p style={{ fontSize: "11px", color: "#c0392b", margin: 0, fontWeight: 700 }}>
                -{Math.round((1 - product.price / product.originalPrice) * 100)}%
              </p>
            </>
          )}
        </div>

        {/* Shade count */}
        {shadeCount > 0 && (
          <p style={{ fontSize: "11px", color: "#888", margin: "2px 0 0" }}>
            {shadeCount} shade{shadeCount !== 1 ? "s" : ""}
          </p>
        )}

        {/* Ethics badges */}
        {(product.vegan || product.crueltyFree || product.hasSPF) && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: "4px", marginTop: "5px" }}>
            {product.vegan && (
              <span style={{
                fontSize: "9px", fontWeight: 700, letterSpacing: "0.04em",
                color: "#2d7a4a", border: "1px solid #2d7a4a",
                padding: "2px 5px", borderRadius: "2px", textTransform: "uppercase",
              }}>Vegan</span>
            )}
            {product.crueltyFree && (
              <span style={{
                fontSize: "9px", fontWeight: 700, letterSpacing: "0.04em",
                color: "#5c3d7a", border: "1px solid #5c3d7a",
                padding: "2px 5px", borderRadius: "2px", textTransform: "uppercase",
              }}>Cruelty Free</span>
            )}
            {product.hasSPF && (
              <span style={{
                fontSize: "9px", fontWeight: 700, letterSpacing: "0.04em",
                color: "#1a5f7a", border: "1px solid #1a5f7a",
                padding: "2px 5px", borderRadius: "2px", textTransform: "uppercase",
              }}>SPF</span>
            )}
          </div>
        )}

        {/* Compare */}
        <button
          onClick={handleCompare}
          style={{
            marginTop: "6px",
            display: "flex", alignItems: "center", gap: "5px",
            background: "none", border: "none", cursor: "pointer", padding: 0,
            fontSize: "10px", fontWeight: 600, letterSpacing: "0.04em",
            textTransform: "uppercase",
            color: inCompare ? "#C8A45D" : "#bbb",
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
