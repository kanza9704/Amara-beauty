import { Link } from "wouter";
import { Heart, ShoppingBag, Star } from "lucide-react";
import { Product } from "../data/products";
import { useCart } from "../contexts/CartContext";
import { useWishlist } from "../contexts/WishlistContext";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { toast } = useToast();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product, 1);
    toast({
      title: "Added to Cart",
      description: `${product.name} has been added to your cart.`,
      className: "bg-card text-foreground border-primary",
    });
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    toggleWishlist(product);
  };

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="group flex flex-col gap-4 relative"
    >
      <Link href={`/product/${product.id}`} className="relative aspect-[3/4] overflow-hidden bg-muted block">
        {product.isNew && (
          <span className="absolute top-3 left-3 z-10 bg-background/80 backdrop-blur-sm text-foreground text-xs font-bold uppercase tracking-wider px-2 py-1 border border-primary/30">
            New
          </span>
        )}
        {product.isBestSeller && !product.isNew && (
          <span className="absolute top-3 left-3 z-10 bg-primary text-primary-foreground text-xs font-bold uppercase tracking-wider px-2 py-1">
            Best Seller
          </span>
        )}
        
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          onError={(e) => {
            const el = e.target as HTMLImageElement;
            el.onerror = null;
            el.src = product.category === "Skincare"
              ? "/images/type-moisturizer.png"
              : "/images/type-foundation.png";
          }}
        />

        <div className="absolute inset-0 bg-background/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

        <button
          onClick={handleWishlist}
          className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-background/50 backdrop-blur-md border border-border flex items-center justify-center text-foreground hover:text-primary transition-colors"
        >
          <Heart className={`w-4 h-4 ${isInWishlist(product.id) ? "fill-primary text-primary" : ""}`} />
        </button>

        <button
          onClick={handleAddToCart}
          className="absolute bottom-0 left-0 right-0 bg-primary text-primary-foreground py-3 font-semibold uppercase tracking-widest text-sm translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex items-center justify-center gap-2"
        >
          <ShoppingBag className="w-4 h-4" /> Add to Cart
        </button>
      </Link>

      <div className="flex flex-col gap-1">
        <div className="flex justify-between items-start">
          <span className="text-xs text-muted-foreground uppercase tracking-widest">{product.brand}</span>
          <div className="flex items-center gap-1 text-primary">
            <Star className="w-3 h-3 fill-primary" />
            <span className="text-xs text-foreground font-medium">{product.rating}</span>
          </div>
        </div>
        <Link href={`/product/${product.id}`} className="font-serif text-lg text-foreground hover:text-primary transition-colors line-clamp-1">
          {product.name}
        </Link>
        <span className="text-foreground font-medium">${product.price.toFixed(2)}</span>
      </div>
    </motion.div>
  );
}