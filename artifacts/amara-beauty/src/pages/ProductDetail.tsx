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

  if (!product) {
    return <div className="py-40 text-center text-xl text-muted-foreground">Product not found.</div>;
  }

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
        {/* Image Gallery */}
        <div className="relative aspect-[4/5] bg-card border border-border p-4 flex items-center justify-center">
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover"
            onError={(e) => { (e.target as HTMLImageElement).src = "/images/product-1.png"; }}
          />
        </div>

        {/* Product Info */}
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <span className="text-primary font-bold tracking-widest uppercase text-sm">{product.brand}</span>
            <h1 className="text-3xl md:text-5xl font-serif text-foreground">{product.name}</h1>
            <div className="flex items-center gap-4">
              <span className="text-2xl text-foreground font-medium">${product.price.toFixed(2)}</span>
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-primary text-primary" />
                <span className="text-sm text-foreground">{product.rating}</span>
                <span className="text-sm text-muted-foreground">({product.reviews} reviews)</span>
              </div>
            </div>
          </div>

          <p className="text-muted-foreground text-lg leading-relaxed">{product.description}</p>

          {/* Shades */}
          {product.shades && product.shades.length > 0 && (
            <div className="flex flex-col gap-3">
              <span className="text-sm font-semibold uppercase tracking-widest text-foreground">
                Shade: <span className="text-muted-foreground">{selectedShade}</span>
              </span>
              <div className="flex flex-wrap gap-2">
                {product.shades.map((shade) => (
                  <button
                    key={shade}
                    onClick={() => setSelectedShade(shade)}
                    className={`w-12 h-12 rounded-full border-2 text-xs font-semibold flex items-center justify-center transition-all ${
                      selectedShade === shade ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:border-primary/50"
                    }`}
                  >
                    {shade}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <div className="flex items-center border border-border bg-card w-full sm:w-32 h-14">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="flex-1 flex justify-center text-foreground hover:text-primary transition-colors">
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-10 text-center font-medium text-foreground">{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)} className="flex-1 flex justify-center text-foreground hover:text-primary transition-colors">
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button 
              onClick={handleAddToCart}
              className="flex-1 bg-primary text-primary-foreground h-14 uppercase tracking-widest font-semibold hover:bg-primary/90 transition-colors"
            >
              Add to Cart
            </button>

            <button 
              onClick={() => toggleWishlist(product)}
              className="w-14 h-14 border border-border bg-card flex items-center justify-center text-foreground hover:text-primary transition-colors"
            >
              <Heart className={`w-5 h-5 ${isInWishlist(product.id) ? "fill-primary text-primary" : ""}`} />
            </button>
          </div>

          {/* Guarantees */}
          <div className="flex flex-col gap-4 mt-8 pt-8 border-t border-border">
            <div className="flex items-center gap-3 text-muted-foreground">
              <ShieldCheck className="w-5 h-5 text-primary" />
              <span>100% Authentic Original Product</span>
            </div>
            <div className="flex items-center gap-3 text-muted-foreground">
              <Truck className="w-5 h-5 text-primary" />
              <span>Fast Delivery across East Africa</span>
            </div>
            <div className="flex items-center gap-3 text-muted-foreground">
              <RotateCcw className="w-5 h-5 text-primary" />
              <span>Easy Returns within 7 days</span>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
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