import { Link } from "wouter";
import { useCart } from "../contexts/CartContext";
import { Minus, Plus, X, ArrowRight } from "lucide-react";

export default function Cart() {
  const { items, updateQuantity, removeFromCart, totalPrice } = useCart();

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-40 text-center flex flex-col items-center">
        <h1 className="text-4xl font-serif text-foreground mb-6">Your Cart is Empty</h1>
        <p className="text-muted-foreground mb-8">Discover luxury beauty essentials to add to your collection.</p>
        <Link 
          href="/shop" 
          className="bg-primary text-primary-foreground px-8 py-4 uppercase tracking-widest font-semibold text-sm hover:bg-primary/90 transition-colors inline-block"
        >
          Return to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-32">
      <h1 className="text-4xl font-serif text-foreground mb-12">Your Cart</h1>

      <div className="flex flex-col lg:flex-row gap-12">
        <div className="flex-1 flex flex-col gap-6">
          {items.map((item) => (
            <div key={item.product.id} className="flex gap-4 md:gap-6 border border-border bg-card p-4">
              <Link href={`/product/${item.product.id}`} className="w-24 h-32 md:w-32 md:h-40 bg-muted flex-shrink-0">
                <img 
                  src={item.product.image} 
                  alt={item.product.name} 
                  className="w-full h-full object-cover"
                  onError={(e) => { (e.target as HTMLImageElement).src = "/images/product-1.png"; }}
                />
              </Link>
              
              <div className="flex flex-col justify-between flex-1 py-2">
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <span className="text-xs text-primary font-bold uppercase tracking-widest block mb-1">
                      {item.product.brand}
                    </span>
                    <Link href={`/product/${item.product.id}`} className="text-lg font-serif text-foreground hover:text-primary transition-colors line-clamp-2">
                      {item.product.name}
                    </Link>
                  </div>
                  <button 
                    onClick={() => removeFromCart(item.product.id)}
                    className="text-muted-foreground hover:text-destructive transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="flex justify-between items-end">
                  <div className="flex items-center border border-border bg-background w-28 h-10">
                    <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)} className="flex-1 flex justify-center text-foreground hover:text-primary transition-colors">
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-8 text-center text-sm font-medium text-foreground">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)} className="flex-1 flex justify-center text-foreground hover:text-primary transition-colors">
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                  <span className="text-lg font-medium text-foreground">${(item.product.price * item.quantity).toFixed(2)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:w-96 flex-shrink-0">
          <div className="bg-card border border-border p-6 sticky top-24">
            <h2 className="text-xl font-serif text-foreground mb-6 pb-4 border-b border-border">Order Summary</h2>
            
            <div className="flex flex-col gap-4 text-sm text-muted-foreground mb-6">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-foreground">${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>Calculated at checkout</span>
              </div>
            </div>

            <div className="flex justify-between items-center border-t border-border pt-4 mb-8">
              <span className="text-lg text-foreground font-medium">Total</span>
              <span className="text-2xl text-foreground font-serif">${totalPrice.toFixed(2)}</span>
            </div>

            <Link 
              href="/checkout" 
              className="w-full bg-primary text-primary-foreground h-14 flex items-center justify-center uppercase tracking-widest font-semibold hover:bg-primary/90 transition-colors gap-2"
            >
              Proceed to Checkout <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}