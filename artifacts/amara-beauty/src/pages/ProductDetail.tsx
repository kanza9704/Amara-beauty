import { useState } from "react";
import { useParams } from "wouter";
import { products, getProductsByCategory } from "../data/products";
import { useCart } from "../contexts/CartContext";
import { useWishlist } from "../contexts/WishlistContext";
import { Star, Heart, Minus, Plus, Truck, RotateCcw, ShieldCheck } from "lucide-react";
import ProductCard from "../components/ProductCard";
import { useToast } from "@/hooks/use-toast";

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { toast } = useToast();

  const [quantity, setQuantity] = useState(1);
  const [selectedShade, setSelectedShade] = useState(product?.shades?.[0] || "");
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  if (!product) {
    return <div className="py-40 text-center text-xl text-muted-foreground">Product not found.</div>;
  }

  const gallery = product.images && product.images.length > 0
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

  return (
    <div className="container mx-auto px-4 py-32">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 mb-24">

        {/* ── Image Gallery ─────────────────────────────────────── */}
        <div className="flex gap-3">
          {/* Thumbnail column — only shown when there are multiple images */}
          {gallery.length > 1 && (
            <div className="flex flex-col gap-2 w-16 flex-shrink-0">
              {gallery.map((src, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImageIndex(i)}
                  className={`aspect-square border-2 overflow-hidden bg-muted transition-all ${
                    selectedImageIndex === i
                      ? "border-primary"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  <img
                    src={src}
                    alt={`${product.name} view ${i + 1}`}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "/images/fenty-eaze-drop.png";
                    }}
                  />
                </button>
              ))}
            </div>
          )}

          {/* Main image */}
          <div className="flex-1 relative aspect-[4/5] bg-card border border-border overflow-hidden">
            <img
              src={gallery[selectedImageIndex]}
              alt={product.name}
              className="w-full h-full object-cover transition-opacity duration-300"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "/images/fenty-eaze-drop.png";
              }}
            />
            {product.isNew && (
              <span className="absolute top-4 left-4 bg-background/90 backdrop-blur-sm text-foreground text-xs font-bold uppercase tracking-widest px-3 py-1.5 border border-primary/30">
                New
              </span>
            )}
          </div>
        </div>

        {/* ── Product Info ──────────────────────────────────────── */}
        <div className="flex flex-col gap-5">

          {/* Brand + Title — Sephora layout */}
          <div className="flex flex-col gap-1">
            <span className="text-primary font-bold tracking-[0.2em] uppercase text-sm">
              {product.brand}
            </span>
            <h1 className="text-3xl md:text-4xl font-serif text-foreground leading-tight">
              {product.name}
            </h1>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < Math.round(product.rating)
                      ? "fill-primary text-primary"
                      : "text-border fill-border"
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-foreground font-semibold">{product.rating}/5</span>
            <span className="text-sm text-muted-foreground">({product.reviews} reviews)</span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3">
            <span className="text-3xl text-foreground font-semibold">${product.price.toFixed(2)}</span>
          </div>

          {/* Description */}
          <p className="text-muted-foreground leading-relaxed">{product.description}</p>

          {/* ── Shade Selector ─────────────────────────────────── */}
          {product.shades && product.shades.length > 0 && (
            <div className="flex flex-col gap-3">
              {/* Selected shade label — Sephora style */}
              <div className="flex items-center gap-2 border border-border bg-card px-4 py-3">
                {product.shadeColors?.[selectedShade] && (
                  <span
                    className="w-5 h-5 rounded-full border border-border flex-shrink-0"
                    style={{ background: product.shadeColors[selectedShade] }}
                  />
                )}
                <span className="text-sm font-bold uppercase tracking-widest text-foreground flex-1">
                  {selectedShade}
                </span>
              </div>

              {/* Color bubbles */}
              <div className="flex items-center gap-3 flex-wrap">
                {product.shades.map((shade) => {
                  const hexColor = product.shadeColors?.[shade];
                  const isSelected = selectedShade === shade;

                  return (
                    <button
                      key={shade}
                      onClick={() => setSelectedShade(shade)}
                      title={shade}
                      className={`relative w-10 h-10 rounded-full border-2 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                        isSelected
                          ? "border-primary scale-110 shadow-md"
                          : "border-border hover:border-primary/60 hover:scale-105"
                      }`}
                      style={hexColor ? { background: hexColor } : undefined}
                    >
                      {!hexColor && (
                        <span className="text-[8px] font-bold leading-tight px-0.5 text-center">
                          {shade.split(" ")[0]}
                        </span>
                      )}
                      {isSelected && (
                        <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-primary rounded-full border-2 border-background" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* ── Actions ────────────────────────────────────────── */}
          <div className="flex flex-col sm:flex-row gap-3 mt-2">
            <div className="flex items-center border border-border bg-card w-full sm:w-32 h-14">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="flex-1 flex justify-center text-foreground hover:text-primary transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-10 text-center font-semibold text-foreground">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="flex-1 flex justify-center text-foreground hover:text-primary transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              onClick={handleAddToCart}
              className="flex-1 bg-primary text-primary-foreground h-14 uppercase tracking-widest font-bold hover:bg-primary/90 transition-colors text-sm"
            >
              Add to Cart
            </button>

            <button
              onClick={() => toggleWishlist(product)}
              className="w-14 h-14 border border-border bg-card flex items-center justify-center text-foreground hover:text-primary transition-colors flex-shrink-0"
            >
              <Heart className={`w-5 h-5 ${isInWishlist(product.id) ? "fill-primary text-primary" : ""}`} />
            </button>
          </div>

          {/* ── Trust Guarantees ──────────────────────────────── */}
          <div className="flex flex-col gap-3 pt-6 border-t border-border">
            <div className="flex items-center gap-3 text-muted-foreground text-sm">
              <ShieldCheck className="w-4 h-4 text-primary flex-shrink-0" />
              <span>100% Authentic Original Product</span>
            </div>
            <div className="flex items-center gap-3 text-muted-foreground text-sm">
              <Truck className="w-4 h-4 text-primary flex-shrink-0" />
              <span>Fast Delivery across East Africa</span>
            </div>
            <div className="flex items-center gap-3 text-muted-foreground text-sm">
              <RotateCcw className="w-4 h-4 text-primary flex-shrink-0" />
              <span>Easy Returns within 7 days</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Related Products ──────────────────────────────────────── */}
      {relatedProducts.length > 0 && (
        <div className="pt-20 border-t border-border">
          <h2 className="text-3xl font-serif text-foreground mb-8 text-center">You May Also Like</h2>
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
