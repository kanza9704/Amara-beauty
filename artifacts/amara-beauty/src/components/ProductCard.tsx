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
  if (product.isNew && product.isBestSeller) return { label: "Hot on Social", bg: "#e63946" };
  if (product.isNew) return { label: "New", bg: "#1a1a1a" };
  if (product.isBestSeller) return { label: "Bestseller", bg: "#1a1a1a" };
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
        style={{ display: "block", position: "relative", overflow: "hidden", background: "#f8f8f8", aspectRatio: "3/4" }}
      >
        {/* Badge — top left */}
        {badge && (
          <span style={{
            position: "absolute", top: "10px", left: "10px", zIndex: 2,
            background: badge.bg, color: "#fff",
            fontSize: "10px", fontWeight: 700,
            padding: "3px 8px", letterSpacing: "0.05em", textTransform: "uppercase",
            borderRadius: "2px",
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
            width: "32px", height: "32px", borderRadius: "50%",
            background: "rgba(255,255,255,0.92)", border: "1px solid #e8e8e8",
            display: "flex", alignItems: "center", justifyContent: "center",
            cursor: "pointer", transition: "border-color 0.15s",
          }}
        >
          <Heart style={{
            width: "14px", height: "14px",
            color: inWishlist ? "#e63946" : "#444",
            fill: inWishlist ? "#e63946" : "none",
          }} />
        </button>

        {/* Product image */}
        <img
          src={product.image}
          alt={product.name}
          style={{
            width: "100%", height: "100%",
            objectFit: "contain",
            padding: "20px",
            transform: hovered ? "scale(1.04)" : "scale(1)",
            transition: "transform 0.4s ease",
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

        {/* Add to Bag — slides up on hover */}
        <button
          onClick={handleAddToCart}
          style={{
            position: "absolute", bottom: 0, left: 0, right: 0,
            height: "48px",
            background: "#1a1a1a", color: "#fff",
            border: "none", cursor: "pointer",
            fontSize: "12px", fontWeight: 700,
            letterSpacing: "0.08em", textTransform: "uppercase",
            display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
            transform: hovered ? "translateY(0)" : "translateY(100%)",
            transition: "transform 0.22s ease",
            borderRadius: "0 0 0 0",
          }}
        >
          <ShoppingBag style={{ width: "14px", height: "14px" }} />
          Add to Bag
        </button>
      </Link>

      {/* Product info */}
      <div style={{ padding: "12px 4px 20px" }}>
        {/* Brand */}
        <p style={{
          fontSize: "11px", fontWeight: 700,
          color: "#888", letterSpacing: "0.08em",
          textTransform: "uppercase", margin: "0 0 4px",
        }}>
          {product.brand}
        </p>

        {/* Name */}
        <Link href={`/product/${product.id}`} style={{ textDecoration: "none" }}>
          <p style={{
            fontSize: "14px", color: "#1a1a1a",
            margin: "0 0 4px", lineHeight: 1.4,
            display: "-webkit-box", WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical", overflow: "hidden",
          }}>
            {product.name}
          </p>
        </Link>

        {/* Subcategory descriptor */}
        {product.subcategory && (
          <p style={{ fontSize: "12px", color: "#aaa", margin: "0 0 8px" }}>
            {product.subcategory}
          </p>
        )}

        {/* Rating row */}
        <div style={{ display: "flex", alignItems: "center", gap: "4px", marginBottom: "8px" }}>
          {[1, 2, 3, 4, 5].map((i) => (
            <span key={i} style={{
              fontSize: "11px",
              color: i <= Math.round(product.rating) ? "#f4a200" : "#ddd",
            }}>★</span>
          ))}
          <span style={{ fontSize: "11px", color: "#aaa", marginLeft: "2px" }}>
            ({product.reviews?.toLocaleString()})
          </span>
        </div>

        {/* Price */}
        <p style={{ fontSize: "14px", fontWeight: 600, color: "#1a1a1a", margin: 0 }}>
          ${product.price.toFixed(2)}
        </p>
      </div>
    </div>
  );
}
