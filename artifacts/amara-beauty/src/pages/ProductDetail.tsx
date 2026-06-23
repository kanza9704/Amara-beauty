import { useState } from "react";
import { useParams } from "wouter";
import { products, getProductsByCategory } from "../data/products";
import { useCart } from "../contexts/CartContext";
import { useWishlist } from "../contexts/WishlistContext";
import { Heart, Star, ChevronDown, ChevronUp, RotateCcw } from "lucide-react";
import ProductCard from "../components/ProductCard";
import { useToast } from "@/hooks/use-toast";

type Tab = "description" | "howToUse" | "ingredients" | "reviews";

const GALLERY_LABELS = ["Bottle", "Packaging", "Swatches", "Texture", "Angle", "Lifestyle"];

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

  const gallery: string[] = (() => {
    if (product.shadeImages && selectedShade && product.shadeImages[selectedShade]) {
      return product.shadeImages[selectedShade];
    }
    return product.images && product.images.length > 0 ? product.images : [product.image];
  })();

  const relatedProducts = getProductsByCategory(product.category)
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast({
      title: "Added to Basket",
      description: `${quantity}x ${product.name} added.`,
      className: "bg-card text-foreground border-border",
    });
  };

  const handleShadeSelect = (shade: string) => {
    setSelectedShade(shade);
    setSelectedImageIndex(0);
  };

  const shadeDesc = product.shadeDescriptions?.[selectedShade];
  const shadeCount = product.shades?.length ?? 0;

  const tabs: { key: Tab; label: string; content: string | undefined }[] = [
    { key: "description", label: "Details",      content: product.description },
    { key: "howToUse",    label: "How to Use",   content: product.howToUse },
    { key: "ingredients", label: "Ingredients",  content: product.ingredients },
    { key: "reviews",     label: `Reviews (${product.reviews})`, content: undefined },
  ];

  return (
    <div style={{ background: "#fff", minHeight: "100vh" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "90px 20px 60px" }}>

        {/* ── Breadcrumb — dynamic from product data ── */}
        <nav style={{ fontSize: "12px", color: "#888", marginBottom: "20px", display: "flex", gap: "5px", alignItems: "center" }}>
          <a href="/" style={{ color: "#888", textDecoration: "none" }}>Home</a>
          <span>/</span>
          <a
            href={`/shop?category=${encodeURIComponent(product.category)}`}
            style={{ color: "#888", textDecoration: "none" }}
          >
            {product.category}
          </a>
          <span>/</span>
          <a
            href={`/shop?category=${encodeURIComponent(product.category)}&subcategory=${encodeURIComponent(product.subcategory ?? "")}`}
            style={{ color: "#888", textDecoration: "none" }}
          >
            {product.subcategory}
          </a>
        </nav>

        {/* ── Main 2-col grid ──────────────────────────────── */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "56px", alignItems: "start" }}>

          {/* LEFT — Gallery */}
          <div style={{ display: "flex", gap: "10px" }}>

            {/* Thumbnail strip */}
            {gallery.length > 1 && (
              <div style={{ display: "flex", flexDirection: "column", gap: "6px", width: "68px", flexShrink: 0 }}>
                {gallery.map((src, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImageIndex(i)}
                    title={GALLERY_LABELS[i] ?? `View ${i + 1}`}
                    style={{
                      width: "68px",
                      height: "68px",
                      padding: 0,
                      background: "#f8f8f8",
                      cursor: "pointer",
                      overflow: "hidden",
                      border: selectedImageIndex === i ? "2px solid #1a1a1a" : "1px solid #e0e0e0",
                      transition: "border-color 0.12s",
                      flexShrink: 0,
                      display: "block",
                      position: "relative",
                    }}
                  >
                    <img
                      src={src}
                      alt={GALLERY_LABELS[i] ?? `View ${i + 1}`}
                      style={{ width: "100%", height: "100%", objectFit: "contain", display: "block", padding: "4px" }}
                      onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Hero image */}
            <div style={{
              flex: 1,
              aspectRatio: "4/5",
              background: "#f8f8f8",
              overflow: "hidden",
              position: "relative",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}>
              <img
                src={gallery[selectedImageIndex]}
                alt={product.name}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                  display: "block",
                  padding: "12px",
                }}
                onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
              />

              {/* Wishlist button */}
              <button
                onClick={() => toggleWishlist(product)}
                style={{
                  position: "absolute", top: "12px", right: "12px",
                  width: "38px", height: "38px",
                  background: "#fff", border: "none",
                  borderRadius: "50%", cursor: "pointer",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  boxShadow: "0 1px 4px rgba(0,0,0,0.12)",
                }}
              >
                <Heart style={{
                  width: "16px", height: "16px",
                  fill: isInWishlist(product.id) ? "#e63946" : "none",
                  color: isInWishlist(product.id) ? "#e63946" : "#333",
                }} />
              </button>

              {/* Image label badge */}
              {gallery.length > 1 && (
                <span style={{
                  position: "absolute", bottom: "10px", left: "10px",
                  fontSize: "10px", fontWeight: 600, letterSpacing: "0.06em",
                  textTransform: "uppercase", color: "#888",
                  background: "rgba(255,255,255,0.85)",
                  padding: "3px 8px", backdropFilter: "blur(4px)",
                }}>
                  {GALLERY_LABELS[selectedImageIndex] ?? `${selectedImageIndex + 1} / ${gallery.length}`}
                </span>
              )}
            </div>
          </div>

          {/* RIGHT — Product info */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>

            {/* Brand */}
            <p style={{
              fontSize: "13px", fontWeight: 700,
              letterSpacing: "0.08em", textTransform: "uppercase",
              color: "#1a1a1a", margin: 0,
            }}>
              {product.brand}
            </p>

            {/* Product name */}
            <h1 style={{
              fontSize: "24px", fontWeight: 400, lineHeight: 1.25,
              color: "#1a1a1a", margin: 0,
              fontFamily: "inherit",
            }}>
              {product.name}
            </h1>

            {/* Rating row */}
            <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
              <div style={{ display: "flex", gap: "2px" }}>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} style={{
                    width: "14px", height: "14px",
                    fill: i < Math.floor(product.rating) ? "#c9a84c"
                         : i < product.rating ? "#c9a84c"
                         : "#e0e0e0",
                    color: i < product.rating ? "#c9a84c" : "#e0e0e0",
                  }} />
                ))}
              </div>
              <span style={{ fontSize: "13px", fontWeight: 600, color: "#1a1a1a" }}>{product.rating}</span>
              <span style={{ fontSize: "13px", color: "#888" }}>{product.reviews}</span>
              <span style={{ color: "#ddd" }}>|</span>
              <span style={{ fontSize: "13px", color: "#555" }}>Ask a question</span>
            </div>

            {/* Price */}
            <div>
              <p style={{ fontSize: "20px", fontWeight: 700, color: "#1a1a1a", margin: "0 0 2px 0" }}>
                ${product.price.toFixed(2)}
              </p>
              <p style={{ fontSize: "12px", color: "#888", margin: 0 }}>Price includes VAT</p>
            </div>

            {/* ── Shade Selector ── */}
            {product.shades && product.shades.length > 0 && (
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>

                {/* "Color: [shade] — [descriptor]" */}
                <p style={{ fontSize: "13px", color: "#1a1a1a", margin: 0 }}>
                  <span style={{ fontWeight: 400 }}>Color: </span>
                  <span style={{ fontWeight: 600 }}>
                    {selectedShade}{shadeDesc ? ` — ${shadeDesc}` : ""}
                  </span>
                </p>

                {/* Shade count — curated copy */}
                <p style={{ fontSize: "12px", color: "#888", margin: 0 }}>
                  {shadeCount} curated shade{shadeCount !== 1 ? "s" : ""} available
                </p>

                {/* Shade circles */}
                <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
                  {product.shades.map((shade) => {
                    const hex = product.shadeColors?.[shade] ?? "#ccc";
                    const isSelected = selectedShade === shade;
                    const desc = product.shadeDescriptions?.[shade];
                    return (
                      <button
                        key={shade}
                        title={desc ? `${shade} — ${desc}` : shade}
                        onClick={() => handleShadeSelect(shade)}
                        style={{
                          display: "flex", flexDirection: "column",
                          alignItems: "center", gap: "5px",
                          background: "none", border: "none",
                          cursor: "pointer", padding: 0,
                        }}
                      >
                        <span style={{
                          display: "block",
                          width: "40px", height: "40px",
                          borderRadius: "50%",
                          background: hex,
                          boxShadow: isSelected
                            ? "0 0 0 2px #fff, 0 0 0 3.5px #1a1a1a"
                            : "0 0 0 1px #ddd",
                          transform: isSelected ? "scale(1.06)" : "scale(1)",
                          transition: "box-shadow 0.15s, transform 0.15s",
                        }} />
                        <span style={{
                          fontSize: "10px",
                          color: isSelected ? "#1a1a1a" : "#888",
                          fontWeight: isSelected ? 600 : 400,
                          textAlign: "center",
                          maxWidth: "52px",
                          lineHeight: 1.2,
                        }}>
                          {shade}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Quantity + Add to basket */}
            <div style={{ display: "flex", gap: "10px", alignItems: "stretch", marginTop: "4px" }}>
              <div style={{
                position: "relative", display: "flex", alignItems: "center",
                border: "1px solid #ccc", height: "48px", flexShrink: 0,
              }}>
                <select
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  style={{
                    appearance: "none", WebkitAppearance: "none",
                    background: "none", border: "none",
                    padding: "0 32px 0 14px", height: "100%",
                    fontSize: "14px", color: "#1a1a1a",
                    cursor: "pointer", outline: "none", minWidth: "70px",
                  }}
                >
                  {[1,2,3,4,5,6].map((n) => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
                <ChevronDown style={{
                  position: "absolute", right: "8px", top: "50%",
                  transform: "translateY(-50%)",
                  width: "14px", height: "14px", color: "#555",
                  pointerEvents: "none",
                }} />
              </div>

              <button
                onClick={handleAddToCart}
                style={{
                  flex: 1, height: "48px",
                  background: "#1a1a1a", color: "#fff",
                  border: "none", fontSize: "13px",
                  fontWeight: 700, letterSpacing: "0.06em",
                  textTransform: "uppercase", cursor: "pointer",
                  transition: "background 0.15s",
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "#333"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "#1a1a1a"; }}
              >
                Add to Basket
              </button>
            </div>

            {/* Online only + Free returns */}
            <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginTop: "2px" }}>
              <p style={{ fontSize: "12px", color: "#1a1a1a", margin: 0, fontWeight: 500 }}>
                Online only
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <RotateCcw style={{ width: "13px", height: "13px", color: "#555" }} />
                <p style={{ fontSize: "12px", color: "#555", margin: 0 }}>
                  Free returns on all orders.{" "}
                  <span style={{ textDecoration: "underline", cursor: "pointer" }}>See details</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ── Accordion Tabs ───────────────────────────────── */}
        <div style={{ marginTop: "56px", borderTop: "1px solid #e5e5e5" }}>
          {tabs.map(({ key, label, content }) => {
            const isOpen = openTab === key;
            const hasContent = key === "reviews" || !!content;
            if (!hasContent) return null;
            return (
              <div key={key} style={{ borderBottom: "1px solid #e5e5e5" }}>
                <button
                  onClick={() => setOpenTab(isOpen ? "description" : key)}
                  style={{
                    width: "100%", display: "flex",
                    justifyContent: "space-between", alignItems: "center",
                    padding: "16px 0", background: "none", border: "none",
                    cursor: "pointer", fontSize: "14px", fontWeight: 600,
                    color: "#1a1a1a", textAlign: "left",
                  }}
                >
                  {label}
                  {isOpen
                    ? <ChevronUp style={{ width: "15px", height: "15px", flexShrink: 0 }} />
                    : <ChevronDown style={{ width: "15px", height: "15px", flexShrink: 0 }} />}
                </button>
                {isOpen && (
                  <div style={{ paddingBottom: "18px" }}>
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
                        <span style={{ fontSize: "13px", color: "#888" }}>Based on {product.reviews} reviews</span>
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

        {/* ── Related Products ────────────────────────────── */}
        {relatedProducts.length > 0 && (
          <div style={{ marginTop: "80px", paddingTop: "56px", borderTop: "1px solid #e5e5e5" }}>
            <h2 style={{
              fontSize: "20px", fontWeight: 400, color: "#1a1a1a",
              marginBottom: "28px", textAlign: "center", letterSpacing: "0.02em",
            }}>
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
