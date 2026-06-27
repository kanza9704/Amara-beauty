import { useState } from "react";
import { Link } from "wouter";
import { Heart, ShoppingBag } from "lucide-react";
import { Product } from "../data/products";
import { useCart } from "../contexts/CartContext";
import { useWishlist } from "../contexts/WishlistContext";
import { useToast } from "@/hooks/use-toast";

interface ProductCardProps {
  product: Product;
}

function getBadge(product: Product): { label: string; bg: string } | null {
  if (product.isNew && product.isBestSeller) return { label: "Nyheter", bg: "#1a1a1a" };
  if (product.isNew) return { label: "Nyheter", bg: "#1a1a1a" };
  if (product.isBestSeller) return { label: "Exklusivt i appen", bg: "#1a1a1a" };
  return null;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [hovered, setHovered] = useState(false);
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { toast } = useToast();

  const badge = getBadge(product);
  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    toast({
      title: "Added to Bag",
      description: `${product.name} has been added to your bag.`,
    });
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <div
      style={{ background: "#fff", position: "relative", cursor: "pointer" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image area */}
      <Link
        href={`/product/${product.id}`}
        style={{
          display: "block", position: "relative", overflow: "hidden",
          background: "#f5f5f5", aspectRatio: "3/4",
        }}
      >
        {/* Badge — top left, small black rectangle */}
        {badge && (
          <span style={{
            position: "absolute", top: "10px", left: "10px", zIndex: 2,
            background: badge.bg, color: "#fff",
            fontSize: "10px", fontWeight: 700,
            padding: "4px 7px",
            letterSpacing: "0.03em",
            textTransform: "uppercase",
            lineHeight: 1.2,
            whiteSpace: "nowrap",
          }}>
            {badge.label}
          </span>
        )}

        {/* Wishlist — top right */}
        <button
          onClick={handleWishlist}
          aria-label="Add to wishlist"
          style={{
            position: "absolute", top: "10px", right: "10px", zIndex: 2,
            width: "34px", height: "34px", borderRadius: "50%",
            background: "rgba(255,255,255,0.95)", border: "1px solid #e0e0e0",
            display: "flex", alignItems: "center", justifyContent: "center",
            cursor: "pointer",
          }}
        >
          <Heart style={{
            width: "15px", height: "15px",
            color: inWishlist ? "#c00" : "#333",
            fill: inWishlist ? "#c00" : "none",
          }} />
        </button>

        {/* Product image */}
        <img
          src={product.image}
          alt={product.name}
          style={{
            width: "100%", height: "100%",
            objectFit: "contain",
            padding: "32px 28px",
            transform: hovered ? "scale(1.05)" : "scale(1)",
            transition: "transform 0.45s ease",
          }}
          onError={(e) => {
            const el = e.target as HTMLImageElement;
            el.onerror = null;
            el.src = product.category === "Skincare"
              ? "/images/type-serum.png"
              : product.category === "Perfume"
              ? "/images/perf-bottle.png"
              : "/images/type-foundation.png";
          }}
        />

        {/* Add to Bag — grey Sephora-style, slides up on hover */}
        <button
          onClick={handleAddToCart}
          style={{
            position: "absolute", bottom: 0, left: 0, right: 0,
            height: "48px",
            background: "#e8e8e8",
            color: "#1a1a1a",
            border: "none", cursor: "pointer",
            fontSize: "12px", fontWeight: 700,
            letterSpacing: "0.06em", textTransform: "uppercase",
            display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
            transform: hovered ? "translateY(0)" : "translateY(100%)",
            transition: "transform 0.22s ease",
          }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "#d0d0d0"; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "#e8e8e8"; }}
        >
          <ShoppingBag style={{ width: "14px", height: "14px" }} />
          Lägg till i varukorgen
        </button>
      </Link>

      {/* Product info */}
      <div style={{ padding: "14px 0 16px" }}>
        {/* Brand — bold uppercase charcoal */}
        <p style={{
          fontSize: "11px", fontWeight: 700,
          color: "#1a1a1a", letterSpacing: "0.05em",
          textTransform: "uppercase", margin: "0 0 4px",
          lineHeight: 1.2,
        }}>
          {product.brand}
        </p>

        {/* Name */}
        <Link href={`/product/${product.id}`} style={{ textDecoration: "none" }}>
          <p style={{
            fontSize: "13px", fontWeight: 400, color: "#3a3a3a",
            margin: "0 0 3px", lineHeight: 1.4,
            display: "-webkit-box", WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical", overflow: "hidden",
          }}>
            {product.name}
          </p>
        </Link>

        {/* Subcategory descriptor */}
        {product.subcategory && (
          <p style={{ fontSize: "12px", color: "#999", margin: "0 0 8px", lineHeight: 1.3 }}>
            {product.subcategory}
          </p>
        )}

        {/* Rating row */}
        <div style={{ display: "flex", alignItems: "center", gap: "3px", marginBottom: "10px" }}>
          {[1, 2, 3, 4, 5].map((i) => (
            <span key={i} style={{
              fontSize: "12px",
              color: i <= Math.round(product.rating) ? "#f4a200" : "#ddd",
              lineHeight: 1,
            }}>★</span>
          ))}
          <span style={{ fontSize: "11px", color: "#aaa", marginLeft: "3px" }}>
            ({product.reviews?.toLocaleString()})
          </span>
        </div>

        {/* Price — deep red/burgundy, Sephora SE spec */}
        <div>
          <p style={{ fontSize: "15px", fontWeight: 700, color: "#b12704", margin: "0 0 2px" }}>
            ${product.price.toFixed(2)}
          </p>
          <p style={{ fontSize: "11px", color: "#888", margin: 0, letterSpacing: "0.01em" }}>
            Lägsta pris
          </p>
        </div>
      </div>
    </div>
  );
}
