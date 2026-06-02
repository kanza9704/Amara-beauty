import { useState } from "react";
import { useLocation } from "wouter";
import { useCart } from "../contexts/CartContext";
import { Upload, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const PAYMENT_METHODS = [
  { id: "zaad", name: "ZAAD" },
  { id: "edahab", name: "eDahab" },
  { id: "dahabshiil", name: "Dahabshiil Mastercard" },
  { id: "salaam", name: "Salaam Bank Mastercard" },
  { id: "cod", name: "Cash on Delivery" },
];

export default function Checkout() {
  const { items, totalPrice, clearCart } = useCart();
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    city: "Hargeisa",
    address: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("zaad");
  const [receiptImage, setReceiptImage] = useState<string | null>(null);

  if (items.length === 0 && !isSuccess) {
    setLocation("/shop");
    return null;
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setReceiptImage(url);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (paymentMethod !== "cod" && !receiptImage) {
      toast({
        title: "Receipt Required",
        description: "Please upload your payment receipt to complete the order.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      clearCart();
    }, 1500);
  };

  if (isSuccess) {
    return (
      <div className="container mx-auto px-4 py-40 text-center flex flex-col items-center">
        <CheckCircle className="w-20 h-20 text-primary mb-6" />
        <h1 className="text-4xl font-serif text-foreground mb-4">Order Confirmed</h1>
        <p className="text-muted-foreground mb-8 max-w-lg">
          Thank you for shopping with Amara Beauty, Queen. Your order has been received and is being processed. We will contact you shortly.
        </p>
        <button 
          onClick={() => setLocation("/")}
          className="bg-primary text-primary-foreground px-8 py-4 uppercase tracking-widest font-semibold text-sm hover:bg-primary/90 transition-colors"
        >
          Return to Home
        </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-32">
      <h1 className="text-4xl font-serif text-foreground mb-12">Checkout</h1>

      <form onSubmit={handleSubmit} className="flex flex-col lg:flex-row gap-12">
        <div className="flex-1 flex flex-col gap-10">
          {/* Shipping Info */}
          <section>
            <h2 className="text-2xl font-serif text-foreground mb-6 pb-2 border-b border-border">Shipping Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">Full Name</label>
                <input required type="text" className="bg-background border border-border p-3 text-foreground focus:outline-none focus:border-primary" value={formData.fullName} onChange={e => setFormData({...formData, fullName: e.target.value})} />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">Phone Number</label>
                <input required type="tel" className="bg-background border border-border p-3 text-foreground focus:outline-none focus:border-primary" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
              </div>
              <div className="flex flex-col gap-2 md:col-span-2">
                <label className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">Email</label>
                <input required type="email" className="bg-background border border-border p-3 text-foreground focus:outline-none focus:border-primary" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">City</label>
                <select className="bg-background border border-border p-3 text-foreground focus:outline-none focus:border-primary" value={formData.city} onChange={e => setFormData({...formData, city: e.target.value})}>
                  <option value="Hargeisa">Hargeisa</option>
                  <option value="Mogadishu">Mogadishu</option>
                </select>
              </div>
              <div className="flex flex-col gap-2 md:col-span-2">
                <label className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">Address Details</label>
                <textarea required rows={3} className="bg-background border border-border p-3 text-foreground focus:outline-none focus:border-primary" value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} />
              </div>
            </div>
          </section>

          {/* Payment Method */}
          <section>
            <h2 className="text-2xl font-serif text-foreground mb-6 pb-2 border-b border-border">Payment Method</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              {PAYMENT_METHODS.map(method => (
                <div 
                  key={method.id}
                  onClick={() => setPaymentMethod(method.id)}
                  className={`border p-4 cursor-pointer transition-all ${paymentMethod === method.id ? 'border-primary bg-primary/5' : 'border-border bg-card hover:border-primary/50'}`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${paymentMethod === method.id ? 'border-primary' : 'border-muted-foreground'}`}>
                      {paymentMethod === method.id && <div className="w-2 h-2 rounded-full bg-primary" />}
                    </div>
                    <span className="font-medium text-foreground">{method.name}</span>
                  </div>
                </div>
              ))}
            </div>

            {paymentMethod !== "cod" && (
              <div className="bg-card border border-border p-6 mt-4">
                <p className="text-primary font-medium mb-4 italic">
                  "Fadlan lacagta ku dir ZAAD, eDahab, Dahabshiil Mastercard ama Salaam Bank Mastercard kadibna soo geli sawirka rasiidka si aan u xaqiijino dalabkaaga."
                </p>
                <div className="flex items-center justify-center w-full">
                  <label className="flex flex-col items-center justify-center w-full h-40 border-2 border-border border-dashed bg-background hover:bg-muted/50 transition-colors cursor-pointer relative overflow-hidden">
                    {receiptImage ? (
                      <img src={receiptImage} alt="Receipt Preview" className="absolute inset-0 w-full h-full object-contain p-2" />
                    ) : (
                      <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <Upload className="w-8 h-8 text-muted-foreground mb-3" />
                        <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold text-primary">Click to upload</span> or drag and drop</p>
                        <p className="text-xs text-muted-foreground">PNG, JPG or PDF</p>
                      </div>
                    )}
                    <input type="file" className="hidden" accept="image/*,.pdf" onChange={handleImageUpload} />
                  </label>
                </div>
              </div>
            )}
          </section>
        </div>

        {/* Order Summary */}
        <div className="lg:w-96 flex-shrink-0">
          <div className="bg-card border border-border p-6 sticky top-24">
            <h2 className="text-xl font-serif text-foreground mb-6 pb-4 border-b border-border">Order Summary</h2>
            
            <div className="flex flex-col gap-4 mb-6 max-h-60 overflow-y-auto pr-2">
              {items.map(item => (
                <div key={item.product.id} className="flex gap-4">
                  <img src={item.product.image} className="w-16 h-20 object-cover bg-muted" onError={(e) => { (e.target as HTMLImageElement).src = "/images/product-1.png"; }} />
                  <div className="flex flex-col justify-center">
                    <span className="text-sm font-serif text-foreground line-clamp-2">{item.product.name}</span>
                    <span className="text-xs text-muted-foreground">Qty: {item.quantity}</span>
                    <span className="text-sm font-medium text-foreground mt-1">${(item.product.price * item.quantity).toFixed(2)}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-border pt-4 mb-8">
              <div className="flex justify-between items-center mb-2 text-muted-foreground text-sm">
                <span>Subtotal</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center mb-4 text-muted-foreground text-sm">
                <span>Shipping</span>
                <span>$0.00</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-lg text-foreground font-medium">Total</span>
                <span className="text-2xl text-foreground font-serif">${totalPrice.toFixed(2)}</span>
              </div>
            </div>

            <button 
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-primary text-primary-foreground h-14 flex items-center justify-center uppercase tracking-widest font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50"
            >
              {isSubmitting ? "Processing..." : "Place Order"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}