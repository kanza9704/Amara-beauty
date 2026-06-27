import { Link } from "wouter";
import { useWishlist } from "../contexts/WishlistContext";
import { useCart } from "../contexts/CartContext";
import ProductCard from "../components/ProductCard";
import { Heart, ShoppingBag, ArrowRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Wishlist() {
  const { items, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { toast } = useToast();

  const handleMoveToCart = (product: (typeof items)[0]) => {
    addToCart(product, 1);
    toggleWishlist(product);
    toast({ title: "Moved to bag", description: product.name });
  };

  return (
    <div style={{ background: "#fff", minHeight: "100vh" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "80px 24px 80px" }}>

        {/* Header */}
        <div style={{ borderBottom: "1px solid #e5e5e5", paddingBottom: "24px", marginBottom: "40px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "6px" }}>
            <Heart style={{ width: "20px", height: "20px", color: "#1a1a1a" }} />
            <h1 style={{ fontSize: "24px", fontWeight: 400, color: "#1a1a1a", margin: 0, fontFamily: "Georgia, serif" }}>
              My Wishlist
            </h1>
          </div>
          <p style={{ fontSize: "13px", color: "#888", margin: 0 }}>
            {items.length === 0
              ? "Your wishlist is empty."
              : `${items.length} item${items.length === 1 ? "" : "s"} saved`}
          </p>
        </div>

        {/* Empty state */}
        {items.length === 0 && (
          <div style={{
            display: "flex", flexDirection: "column", alignItems: "center",
            gap: "20px", padding: "80px 0", textAlign: "center",
          }}>
            <div style={{
              width: "80px", height: "80px", borderRadius: "50%",
              background: "#f5f5f5", display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <Heart style={{ width: "32px", height: "32px", color: "#ccc" }} />
            </div>
            <div>
              <p style={{ fontSize: "18px", fontWeight: 400, color: "#1a1a1a", margin: "0 0 8px", fontFamily: "Georgia, serif" }}>
                Nothing saved yet
              </p>
              <p style={{ fontSize: "14px", color: "#888", margin: 0 }}>
                Tap the heart icon on any product to save it here.
              </p>
            </div>
            <Link
              href="/shop"
              style={{
                display: "inline-flex", alignItems: "center", gap: "8px",
                background: "#1a1a1a", color: "#fff",
                padding: "14px 28px", fontSize: "12px",
                fontWeight: 700, letterSpacing: "0.08em",
                textTransform: "uppercase", textDecoration: "none",
                marginTop: "8px",
              }}
            >
              Start Shopping <ArrowRight style={{ width: "14px", height: "14px" }} />
            </Link>
          </div>
        )}

        {/* Product grid */}
        {items.length > 0 && (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
              {items.map((product) => (
                <div key={product.id} style={{ position: "relative" }}>
                  <ProductCard product={product} />
                  {/* Move to bag CTA under card */}
                  <button
                    onClick={() => handleMoveToCart(product)}
                    style={{
                      width: "100%", marginTop: "8px",
                      height: "38px", background: "#fff",
                      border: "1px solid #1a1a1a", color: "#1a1a1a",
                      fontSize: "11px", fontWeight: 700,
                      letterSpacing: "0.06em", textTransform: "uppercase",
                      cursor: "pointer", display: "flex",
                      alignItems: "center", justifyContent: "center", gap: "6px",
                      transition: "background 0.15s, color 0.15s",
                    }}
                    onMouseEnter={(e) => {
                      const btn = e.currentTarget as HTMLButtonElement;
                      btn.style.background = "#1a1a1a";
                      btn.style.color = "#fff";
                    }}
                    onMouseLeave={(e) => {
                      const btn = e.currentTarget as HTMLButtonElement;
                      btn.style.background = "#fff";
                      btn.style.color = "#1a1a1a";
                    }}
                  >
                    <ShoppingBag style={{ width: "13px", height: "13px" }} />
                    Move to Bag
                  </button>
                </div>
              ))}
            </div>

            {/* Bottom CTA */}
            <div style={{ marginTop: "64px", textAlign: "center", borderTop: "1px solid #f0f0f0", paddingTop: "48px" }}>
              <p style={{ fontSize: "14px", color: "#888", margin: "0 0 20px" }}>
                Want to discover more?
              </p>
              <Link
                href="/shop"
                style={{
                  display: "inline-flex", alignItems: "center", gap: "8px",
                  fontSize: "12px", fontWeight: 700, color: "#1a1a1a",
                  letterSpacing: "0.06em", textDecoration: "none",
                  textTransform: "uppercase",
                  borderBottom: "1px solid #1a1a1a", paddingBottom: "2px",
                }}
              >
                Continue Shopping <ArrowRight style={{ width: "12px", height: "12px" }} />
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
