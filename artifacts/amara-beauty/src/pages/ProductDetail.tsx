import { useState } from "react";
import { useParams } from "wouter";
import { products, getProductsByCategory } from "../data/products";
import { useCart } from "../contexts/CartContext";
import { useWishlist } from "../contexts/WishlistContext";
import { Heart, Minus, Plus, Star, ChevronDown, ChevronUp, Truck, RotateCcw, ShieldCheck } from "lucide-react";
import ProductCard from "../components/ProductCard";
import { useToast } from "@/hooks/use-toast";

type Tab = "description" | "howToUse" | "ingredients" | "reviews";

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { toast } = useToast();

  const [quantity, setQuantity] = useState(1);
  const [selectedShade, setSelectedShade] = useState(product?.shades?.[0] ?? "");
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [openTab, setOpenTab] = useState<Tab>("description");

  if (!product) {
    return (
      <div style={{ paddingTop: "160px", textAlign: "center", color: "#666", fontSize: "18px" }}>
        Product not found.
      </div>
    );
  }

  const gallery =
    product.images && product.images.length > 0 ? product.images : [product.image];

  const relatedProducts = getProductsByCategory(product.category)
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast({
      title: "Added to Cart",
      description: `${quantity}x ${product.name} added.`,
      className: "bg-card text-foreground border-border",
    });
  };

  const handleShadeSelect = (shade: string) => {
    setSelectedShade(shade);
    setSelectedImageIndex(0);
  };

  const tabs: { key: Tab; label: string; content: string | undefined }[] = [
    { key: "description", label: "Description", content: product.description },
    { key: "howToUse",    label: "How to Use",  content: product.howToUse },
    { key: "ingredients", label: "Ingredients", content: product.ingredients },
    { key: "reviews",     label: `Reviews (${product.reviews})`, content: undefined },
  ];

  return (
    <div style={{ background: "#fff", minHeight: "100vh" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "100px 24px 60px" }}>

        {/* ── Breadcrumb ─────────────────────────────────────── */}
        <nav style={{ fontSize: "13px", color: "#888", marginBottom: "24px", display: "flex", gap: "6px", alignItems: "center" }}>
          <a href="/" style={{ color: "#888", textDecoration: "none" }}>Home</a>
          <span>/</span>
          <a href={`/shop?category=${product.category}`} style={{ color: "#888", textDecoration: "none" }}>{product.category}</a>
          <span>/</span>
          <span style={{ color: "#222" }}>{product.name}</span>
        </nav>

        {/* ── Main grid ──────────────────────────────────────── */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "64px", alignItems: "start" }}>

          {/* LEFT — Gallery */}
          <div style={{ display: "flex", gap: "12px" }}>

            {/* Thumbnail strip */}
            {gallery.length > 1 && (
              <div style={{ display: "flex", flexDirection: "column", gap: "8px", width: "72px", flexShrink: 0 }}>
                {gallery.map((src, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImageIndex(i)}
                    style={{
                      width: "72px",
                      height: "72px",
                      padding: 0,
                      background: "#f9f9f9",
                      cursor: "pointer",
                      overflow: "hidden",
                      border: selectedImageIndex === i ? "2px solid #000" : "1px solid #e5e5e5",
                      transition: "border-color 0.15s",
                      flexShrink: 0,
                    }}
                  >
                    <img
                      src={src}
                      alt={`View ${i + 1}`}
                      style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                      onError={(e) => { (e.target as HTMLImageElement).src = "/images/fenty-eaze-drop.png"; }}
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Hero image */}
            <div style={{ flex: 1, aspectRatio: "4/5", background: "#f9f9f9", overflow: "hidden" }}>
              <img
                src={gallery[selectedImageIndex]}
                alt={product.name}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: selectedImageIndex === gallery.length - 1 && gallery.length > 2 ? "contain" : "cover",
                  display: "block",
                  background: "#f9f9f9",
                }}
                onError={(e) => { (e.target as HTMLImageElement).src = "/images/fenty-eaze-drop.png"; }}
              />
            </div>
          </div>

          {/* RIGHT — Product info */}
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>

            {/* Brand */}
            <p style={{
              fontSize: "13px",
              fontWeight: 700,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#1a1a1a",
              margin: 0,
            }}>
              {product.brand}
            </p>

            {/* Product name */}
            <h1 style={{
              fontSize: "26px",
              fontWeight: 400,
              lineHeight: 1.25,
              color: "#1a1a1a",
              margin: 0,
              fontFamily: "inherit",
            }}>
              {product.name}
            </h1>

            {/* Rating */}
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <div style={{ display: "flex", gap: "2px" }}>
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    style={{
                      width: "14px",
                      height: "14px",
                      fill: i < Math.round(product.rating) ? "#c9a84c" : "#e0e0e0",
                      color: i < Math.round(product.rating) ? "#c9a84c" : "#e0e0e0",
                    }}
                  />
                ))}
              </div>
              <span style={{ fontSize: "13px", color: "#1a1a1a", fontWeight: 600 }}>{product.rating}</span>
              <span style={{ fontSize: "13px", color: "#888" }}>({product.reviews})</span>
            </div>

            {/* Price */}
            <p style={{ fontSize: "22px", fontWeight: 700, color: "#1a1a1a", margin: 0 }}>
              ${product.price.toFixed(2)}
            </p>

            {/* Shade selector */}
            {product.shades && product.shades.length > 0 && (
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>

                {/* Label row */}
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <span style={{ fontSize: "13px", color: "#888", fontWeight: 400 }}>Color:</span>
                  <span style={{ fontSize: "13px", color: "#1a1a1a", fontWeight: 600 }}>{selectedShade}</span>
                </div>

                {/* Bubbles */}
                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                  {product.shades.map((shade) => {
                    const hex = product.shadeColors?.[shade] ?? "#ccc";
                    const isSelected = selectedShade === shade;
                    return (
                      <button
                        key={shade}
                        title={shade}
                        onClick={() => handleShadeSelect(shade)}
                        style={{
                          width: "36px",
                          height: "36px",
                          borderRadius: "50%",
                          background: hex,
                          border: isSelected ? "2px solid #000" : "1px solid #ddd",
                          transform: isSelected ? "scale(1.1)" : "scale(1)",
                          cursor: "pointer",
                          padding: 0,
                          outline: "none",
                          transition: "transform 0.15s ease, border 0.15s ease",
                          boxShadow: isSelected ? "0 0 0 2px #fff, 0 0 0 3px #000" : "none",
                        }}
                        onMouseEnter={(e) => {
                          if (!isSelected) (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.08)";
                        }}
                        onMouseLeave={(e) => {
                          if (!isSelected) (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)";
                        }}
                      />
                    );
                  })}
                </div>
              </div>
            )}

            {/* Quantity + Add to basket */}
            <div style={{ display: "flex", gap: "10px", alignItems: "stretch" }}>
              {/* Qty */}
              <div style={{
                display: "flex",
                alignItems: "center",
                border: "1px solid #e0e0e0",
                width: "110px",
                height: "52px",
                flexShrink: 0,
              }}>
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  style={{ flex: 1, height: "100%", background: "none", border: "none", cursor: "pointer", fontSize: "18px", color: "#1a1a1a" }}
                >
                  <Minus style={{ width: "14px", height: "14px", margin: "auto", display: "block" }} />
                </button>
                <span style={{ width: "30px", textAlign: "center", fontWeight: 600, fontSize: "15px", color: "#1a1a1a" }}>{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  style={{ flex: 1, height: "100%", background: "none", border: "none", cursor: "pointer", fontSize: "18px", color: "#1a1a1a" }}
                >
                  <Plus style={{ width: "14px", height: "14px", margin: "auto", display: "block" }} />
                </button>
              </div>

              {/* Add to basket */}
              <button
                onClick={handleAddToCart}
                style={{
                  flex: 1,
                  height: "52px",
                  background: "#1a1a1a",
                  color: "#fff",
                  border: "none",
                  fontSize: "13px",
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  cursor: "pointer",
                  transition: "background 0.15s",
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "#333"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "#1a1a1a"; }}
              >
                Add to Basket
              </button>

              {/* Wishlist */}
              <button
                onClick={() => toggleWishlist(product)}
                style={{
                  width: "52px",
                  height: "52px",
                  border: "1px solid #e0e0e0",
                  background: "#fff",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  transition: "border-color 0.15s",
                }}
              >
                <Heart style={{
                  width: "18px",
                  height: "18px",
                  fill: isInWishlist(product.id) ? "#e63946" : "none",
                  color: isInWishlist(product.id) ? "#e63946" : "#1a1a1a",
                }} />
              </button>
            </div>

            {/* Trust signals */}
            <div style={{ borderTop: "1px solid #f0f0f0", paddingTop: "16px", display: "flex", flexDirection: "column", gap: "10px" }}>
              {[
                { Icon: ShieldCheck, text: "100% Authentic Product" },
                { Icon: Truck,       text: "Fast Delivery across East Africa" },
                { Icon: RotateCcw,   text: "Easy Returns within 7 days" },
              ].map(({ Icon, text }) => (
                <div key={text} style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "13px", color: "#555" }}>
                  <Icon style={{ width: "15px", height: "15px", flexShrink: 0, color: "#888" }} />
                  {text}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Accordion Tabs ────────────────────────────────────── */}
        <div style={{ marginTop: "60px", borderTop: "1px solid #e5e5e5" }}>
          {tabs.map(({ key, label, content }) => {
            const isOpen = openTab === key;
            const hasContent = key === "reviews" || !!content;
            if (!hasContent) return null;
            return (
              <div key={key} style={{ borderBottom: "1px solid #e5e5e5" }}>
                <button
                  onClick={() => setOpenTab(isOpen ? "description" : key)}
                  style={{
                    width: "100%",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "18px 0",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    fontSize: "14px",
                    fontWeight: 600,
                    color: "#1a1a1a",
                    letterSpacing: "0.04em",
                    textAlign: "left",
                  }}
                >
                  {label}
                  {isOpen
                    ? <ChevronUp style={{ width: "16px", height: "16px", flexShrink: 0 }} />
                    : <ChevronDown style={{ width: "16px", height: "16px", flexShrink: 0 }} />
                  }
                </button>
                {isOpen && (
                  <div style={{ paddingBottom: "20px" }}>
                    {key === "reviews" ? (
                      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                        <div style={{ display: "flex", gap: "3px" }}>
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} style={{
                              width: "16px", height: "16px",
                              fill: i < Math.round(product.rating) ? "#c9a84c" : "#e0e0e0",
                              color: i < Math.round(product.rating) ? "#c9a84c" : "#e0e0e0",
                            }} />
                          ))}
                        </div>
                        <span style={{ fontSize: "15px", fontWeight: 700, color: "#1a1a1a" }}>{product.rating} / 5</span>
                        <span style={{ fontSize: "14px", color: "#888" }}>Based on {product.reviews} reviews</span>
                      </div>
                    ) : (
                      <p style={{ fontSize: "14px", lineHeight: 1.75, color: "#555", margin: 0 }}>{content}</p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* ── Related Products ─────────────────────────────────── */}
        {relatedProducts.length > 0 && (
          <div style={{ marginTop: "80px", paddingTop: "60px", borderTop: "1px solid #e5e5e5" }}>
            <h2 style={{ fontSize: "22px", fontWeight: 400, color: "#1a1a1a", marginBottom: "32px", textAlign: "center", letterSpacing: "0.02em" }}>
              You May Also Like
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
