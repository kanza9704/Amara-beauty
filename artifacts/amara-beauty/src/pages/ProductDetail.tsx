import { useState } from "react";
import { useParams } from "wouter";
import { products, getProductsByCategory } from "../data/products";
import { useCart } from "../contexts/CartContext";
import { useWishlist } from "../contexts/WishlistContext";
import { Heart, Minus, Plus, Truck, RotateCcw, ShieldCheck, Star } from "lucide-react";
import ProductCard from "../components/ProductCard";
import { useToast } from "@/hooks/use-toast";

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { toast } = useToast();

  const [quantity, setQuantity] = useState(1);
  const [selectedShade, setSelectedShade] = useState(product?.shades?.[0] ?? "");
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  if (!product) {
    return (
      <div className="py-40 text-center text-xl text-muted-foreground">
        Product not found.
      </div>
    );
  }

  const gallery =
    product.images && product.images.length > 0
      ? product.images
      : [product.image];

  const relatedProducts = getProductsByCategory(product.category)
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast({
      title: "Added to Cart",
      description: `${quantity}x ${product.name} has been added.`,
      className: "bg-card text-foreground border-primary",
    });
  };

  const handleShadeSelect = (shade: string) => {
    setSelectedShade(shade);
    setSelectedImageIndex(0);
  };

  return (
    <div className="container mx-auto px-4 py-32">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 mb-24">

        {/* ── Image Gallery ────────────────────────────────────────── */}
        <div className="flex gap-3">
          {/* Left thumbnail strip */}
          {gallery.length > 1 && (
            <div className="flex flex-col gap-2 w-[72px] flex-shrink-0">
              {gallery.map((src, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImageIndex(i)}
                  style={{
                    border:
                      selectedImageIndex === i
                        ? "2px solid #000"
                        : "1px solid #E5E5E5",
                    padding: 0,
                    background: "#fff",
                    cursor: "pointer",
                    overflow: "hidden",
                    aspectRatio: "1 / 1",
                    display: "block",
                    transition: "border 0.15s",
                  }}
                >
                  <img
                    src={src}
                    alt={`${product.name} view ${i + 1}`}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        "/images/fenty-eaze-drop.png";
                    }}
                  />
                </button>
              ))}
            </div>
          )}

          {/* Main hero image */}
          <div
            className="flex-1 overflow-hidden bg-white"
            style={{ aspectRatio: "4 / 5" }}
          >
            <img
              src={gallery[selectedImageIndex]}
              alt={product.name}
              style={{
                width: "100%",
                height: "100%",
                objectFit:
                  /* arm swatch (index 3) uses contain so nothing is cropped */
                  selectedImageIndex === gallery.length - 1 &&
                  gallery.length > 2
                    ? "contain"
                    : "cover",
                objectPosition: "center",
                display: "block",
                background: "#fff",
                transition: "opacity 0.2s",
              }}
              onError={(e) => {
                (e.target as HTMLImageElement).src =
                  "/images/fenty-eaze-drop.png";
              }}
            />
          </div>
        </div>

        {/* ── Product Info ──────────────────────────────────────────── */}
        <div className="flex flex-col" style={{ gap: "20px" }}>

          {/* Brand + Title — exact Sephora hierarchy */}
          <div>
            <p
              style={{
                fontSize: "14px",
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                marginBottom: "6px",
                color: "var(--primary)",
                fontFamily: "inherit",
              }}
            >
              {product.brand}
            </p>
            <h1
              style={{
                fontSize: "28px",
                fontWeight: 400,
                lineHeight: 1.2,
                color: "var(--foreground)",
                fontFamily: "var(--font-serif, Georgia, serif)",
                margin: 0,
              }}
            >
              {product.name}
            </h1>
          </div>

          {/* Star rating */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < Math.round(product.rating)
                      ? "fill-primary text-primary"
                      : "fill-border text-border"
                  }`}
                />
              ))}
            </div>
            <span className="text-sm font-semibold text-foreground">
              {product.rating}/5
            </span>
            <span className="text-sm text-muted-foreground">
              ({product.reviews} reviews)
            </span>
          </div>

          {/* Price */}
          <p
            style={{
              fontSize: "24px",
              fontWeight: 600,
              color: "var(--foreground)",
              margin: 0,
            }}
          >
            ${product.price.toFixed(2)}
          </p>

          {/* Description */}
          <p className="text-muted-foreground leading-relaxed text-sm">
            {product.description}
          </p>

          {/* ── Shade Selector ──────────────────────────────────────── */}
          {product.shades && product.shades.length > 0 && (
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>

              {/* Selected shade label row */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  border: "1px solid #E5E5E5",
                  padding: "10px 14px",
                  background: "#fff",
                }}
              >
                {product.shadeColors?.[selectedShade] && (
                  <span
                    style={{
                      width: "20px",
                      height: "20px",
                      borderRadius: "50%",
                      background: product.shadeColors[selectedShade],
                      border: "1px solid #E5E5E5",
                      flexShrink: 0,
                      display: "inline-block",
                    }}
                  />
                )}
                <span
                  style={{
                    fontSize: "13px",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                    color: "var(--foreground)",
                  }}
                >
                  {selectedShade}
                </span>
              </div>

              {/* Color bubbles */}
              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                {product.shades.map((shade) => {
                  const hex = product.shadeColors?.[shade];
                  const isSelected = selectedShade === shade;

                  return (
                    <button
                      key={shade}
                      title={shade}
                      onClick={() => handleShadeSelect(shade)}
                      style={{
                        width: "38px",
                        height: "38px",
                        borderRadius: "50%",
                        background: hex ?? "#ccc",
                        border: isSelected ? "2px solid #000" : "1px solid #E5E5E5",
                        transform: isSelected ? "scale(1.08)" : "scale(1)",
                        cursor: "pointer",
                        padding: 0,
                        transition: "transform 0.15s ease, border 0.15s ease",
                        outline: "none",
                      }}
                      onMouseEnter={(e) => {
                        if (!isSelected)
                          (e.currentTarget as HTMLButtonElement).style.transform =
                            "scale(1.08)";
                      }}
                      onMouseLeave={(e) => {
                        if (!isSelected)
                          (e.currentTarget as HTMLButtonElement).style.transform =
                            "scale(1)";
                      }}
                    />
                  );
                })}
              </div>
            </div>
          )}

          {/* ── Actions ─────────────────────────────────────────────── */}
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Quantity */}
            <div
              className="flex items-center border border-border bg-card"
              style={{ width: "120px", height: "52px", flexShrink: 0 }}
            >
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="flex-1 flex justify-center text-foreground hover:text-primary transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-10 text-center font-semibold text-foreground">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="flex-1 flex justify-center text-foreground hover:text-primary transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            {/* Add to Cart */}
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-primary text-primary-foreground uppercase tracking-widest font-bold hover:bg-primary/90 transition-colors text-sm"
              style={{ height: "52px" }}
            >
              Add to Cart
            </button>

            {/* Wishlist */}
            <button
              onClick={() => toggleWishlist(product)}
              className="border border-border bg-card flex items-center justify-center text-foreground hover:text-primary transition-colors"
              style={{ width: "52px", height: "52px", flexShrink: 0 }}
            >
              <Heart
                className={`w-5 h-5 ${
                  isInWishlist(product.id) ? "fill-primary text-primary" : ""
                }`}
              />
            </button>
          </div>

          {/* ── Trust Badges ─────────────────────────────────────────── */}
          <div
            className="border-t border-border"
            style={{
              paddingTop: "20px",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            {[
              { Icon: ShieldCheck, label: "100% Authentic Original Product" },
              { Icon: Truck, label: "Fast Delivery across East Africa" },
              { Icon: RotateCcw, label: "Easy Returns within 7 days" },
            ].map(({ Icon, label }) => (
              <div
                key={label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  color: "var(--muted-foreground)",
                  fontSize: "13px",
                }}
              >
                <Icon
                  style={{ width: "16px", height: "16px", flexShrink: 0 }}
                  className="text-primary"
                />
                {label}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Related Products ─────────────────────────────────────────── */}
      {relatedProducts.length > 0 && (
        <div className="pt-20 border-t border-border">
          <h2 className="text-3xl font-serif text-foreground mb-8 text-center">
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
  );
}
