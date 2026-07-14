import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useCart } from "../contexts/CartContext";
import { Upload, CheckCircle, Smartphone, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "../contexts/LanguageContext";

const FREE_SHIPPING_THRESHOLD = 75;
const getShippingCost = (subtotal: number) => subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 8;

const PAYMENT_METHODS = [
  { id: "zaad", name: "ZAAD" },
  { id: "edahab", name: "eDahab" },
  { id: "dahabshiil", name: "Dahabshiil Mastercard" },
  { id: "salaam", name: "Salaam Bank Mastercard" },
  { id: "cod", name: "Cash on Delivery" },
];

export default function Checkout() {
  const { items, totalPrice, clearCart } = useCart();
  const shipping = getShippingCost(totalPrice);
  const orderTotal = totalPrice + shipping;
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const { t } = useLanguage();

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

  const [stkState, setStkState] = useState<"idle" | "sending" | "sent" | "confirmed">("idle");
  const [stkPhone, setStkPhone] = useState("+252");
  const [stkCountdown, setStkCountdown] = useState(30);

  useEffect(() => {
    if (stkState === "idle" && formData.phone) {
      if (!formData.phone.startsWith("+252")) {
        setStkPhone("+252" + formData.phone.replace(/^0+/, ""));
      } else {
        setStkPhone(formData.phone);
      }
    }
  }, [formData.phone, stkState]);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (stkState === "sent" && stkCountdown > 0) {
      timer = setInterval(() => {
        setStkCountdown(c => c - 1);
      }, 1000);
    } else if (stkState === "sent" && stkCountdown === 0) {
      setStkState("idle");
    }
    return () => clearInterval(timer);
  }, [stkState, stkCountdown]);

  useEffect(() => {
    setStkState("idle");
    setStkCountdown(30);
  }, [paymentMethod]);

  const handleSendPush = () => {
    setStkState("sending");
    setTimeout(() => {
      setStkState("sent");
      setStkCountdown(30);
    }, 2000);
  };

  const handleConfirmPush = () => {
    setStkState("confirmed");
  };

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
    if (paymentMethod !== "cod" && paymentMethod !== "zaad" && paymentMethod !== "edahab" && !receiptImage) {
      toast({
        title: t("receiptRequired"),
        description: t("receiptRequiredDesc"),
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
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
        <h1 className="text-4xl font-serif text-foreground mb-4">{t("orderConfirmed")}</h1>
        <p className="text-muted-foreground mb-8 max-w-lg">
          {t("thankYouForShopping")}
        </p>
        <button
          onClick={() => setLocation("/")}
          className="bg-primary text-primary-foreground px-8 py-4 uppercase tracking-widest font-semibold text-sm hover:bg-primary/90 transition-colors"
        >
          {t("returnToHome")}
        </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-32">
      <h1 className="text-4xl font-serif text-foreground mb-12">{t("checkout")}</h1>

      <form onSubmit={handleSubmit} className="flex flex-col lg:flex-row gap-12">
        <div className="flex-1 flex flex-col gap-10">
          {/* Shipping Info */}
          <section>
            <h2 className="text-2xl font-serif text-foreground mb-6 pb-2 border-b border-border">{t("shippingInfo")}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">{t("fullName")}</label>
                <input required type="text" className="bg-background border border-border p-3 text-foreground focus:outline-none focus:border-primary" value={formData.fullName} onChange={e => setFormData({...formData, fullName: e.target.value})} />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">{t("phoneNumber")}</label>
                <input required type="tel" className="bg-background border border-border p-3 text-foreground focus:outline-none focus:border-primary" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
              </div>
              <div className="flex flex-col gap-2 md:col-span-2">
                <label className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">{t("email")}</label>
                <input required type="email" className="bg-background border border-border p-3 text-foreground focus:outline-none focus:border-primary" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">{t("city")}</label>
                <select className="bg-background border border-border p-3 text-foreground focus:outline-none focus:border-primary" value={formData.city} onChange={e => setFormData({...formData, city: e.target.value})}>
                  <option value="Hargeisa">Hargeisa</option>
                  <option value="Mogadishu">Mogadishu</option>
                </select>
              </div>
              <div className="flex flex-col gap-2 md:col-span-2">
                <label className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">{t("addressDetails")}</label>
                <textarea required rows={3} className="bg-background border border-border p-3 text-foreground focus:outline-none focus:border-primary" value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} />
              </div>
            </div>
          </section>

          {/* Payment Method */}
          <section>
            <h2 className="text-2xl font-serif text-foreground mb-6 pb-2 border-b border-border">{t("paymentMethod")}</h2>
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
                {(paymentMethod === "zaad" || paymentMethod === "edahab") ? (
                  <div className="flex flex-col gap-6">
                    <div className="flex items-center gap-3 mb-2">
                      <span className={`px-3 py-1 text-xs font-bold uppercase tracking-widest text-white ${paymentMethod === "zaad" ? "bg-[#22c55e]" : "bg-[#f97316]"}`}>
                        {paymentMethod === "zaad" ? "ZAAD" : "eDahab"}
                      </span>
                      <span className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">{t("mobileMoney")}</span>
                    </div>

                    {stkState === "idle" && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col gap-4">
                        <div className="flex flex-col gap-2">
                          <label className="text-[10px] font-semibold uppercase tracking-widest text-primary">{t("mobileNumber")}</label>
                          <input
                            type="text"
                            className="bg-[#111] border border-border focus:border-primary focus:outline-none px-4 py-3 text-foreground w-full transition-colors"
                            value={stkPhone}
                            onChange={e => setStkPhone(e.target.value)}
                            data-testid="input-stk-phone"
                          />
                        </div>
                        <div className="text-center my-2">
                          <span className="text-3xl font-serif text-foreground">Total: ${orderTotal.toFixed(2)} USD</span>
                        </div>
                        <p className="text-sm text-center text-muted-foreground mb-2 italic">
                          Riix badhanka si aad u ogaato codsiga lacag bixinta
                        </p>
                        <button
                          type="button"
                          onClick={handleSendPush}
                          className="w-full bg-primary text-primary-foreground h-12 flex items-center justify-center uppercase tracking-widest text-sm font-semibold hover:bg-primary/90 transition-colors"
                          data-testid="button-send-push"
                        >
                          {t("sendPaymentRequest")}
                        </button>
                      </motion.div>
                    )}

                    {stkState === "sending" && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center py-8 gap-4">
                        <Loader2 className="w-10 h-10 text-primary animate-spin" />
                        <p className="text-sm font-medium uppercase tracking-widest text-primary animate-pulse">{t("sendingRequest")}</p>
                      </motion.div>
                    )}

                    {stkState === "sent" && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center text-center gap-6 py-4">
                        <div className="relative">
                          <div className="absolute inset-0 rounded-full border-2 border-primary animate-ping opacity-75"></div>
                          <div className="bg-[#111] border border-primary/30 p-4 rounded-full relative z-10">
                            <Smartphone className="w-8 h-8 text-primary" />
                          </div>
                        </div>
                        <div>
                          <h3 className="text-xl font-serif text-foreground mb-2">{t("checkYourPhone")}</h3>
                          <p className="text-sm text-muted-foreground mb-4 max-w-xs">
                            {t("paymentSentDesc")}
                          </p>
                        </div>
                        <div className="w-full max-w-xs flex flex-col gap-2">
                          <div className="flex justify-between text-xs font-medium uppercase tracking-widest text-primary mb-1">
                            <span>{t("timeRemaining")}</span>
                            <span>0:{stkCountdown.toString().padStart(2, '0')}</span>
                          </div>
                          <div className="w-full h-1 bg-[#111] mb-4">
                            <div className="h-full bg-primary transition-all duration-1000 ease-linear" style={{ width: `${(stkCountdown / 30) * 100}%` }} />
                          </div>
                          <button
                            type="button"
                            onClick={handleConfirmPush}
                            className="w-full bg-primary text-primary-foreground h-12 flex items-center justify-center uppercase tracking-widest text-sm font-semibold hover:bg-primary/90 transition-colors"
                            data-testid="button-confirm-push"
                          >
                            {t("iConfirmedPayment")}
                          </button>
                          <button
                            type="button"
                            onClick={handleSendPush}
                            className="w-full bg-transparent text-foreground border border-border h-12 flex items-center justify-center uppercase tracking-widest text-sm font-semibold hover:border-primary transition-colors mt-2"
                            data-testid="button-resend-push"
                          >
                            {t("resendRequest")}
                          </button>
                        </div>
                      </motion.div>
                    )}

                    {stkState === "confirmed" && (
                      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center text-center gap-4 py-8">
                        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200, damping: 20 }}>
                          <CheckCircle className="w-16 h-16 text-primary" />
                        </motion.div>
                        <h3 className="text-2xl font-serif text-foreground">{t("paymentConfirmedTitle")}</h3>
                        <p className="text-sm text-muted-foreground">
                          Your {paymentMethod === "zaad" ? "ZAAD" : "eDahab"} payment of ${orderTotal.toFixed(2)} has been verified.
                        </p>
                      </motion.div>
                    )}
                  </div>
                ) : (
                  <div className="flex flex-col gap-4">
                    <p className="text-primary font-medium italic">
                      "Fadlan lacagta ku dir ZAAD, eDahab, Dahabshiil Mastercard ama Salaam Bank Mastercard kadibna soo geli sawirka rasiidka si aan u xaqiijino dalabkaaga."
                    </p>
                    <div className="flex items-center justify-center w-full">
                      <label className="flex flex-col items-center justify-center w-full h-40 border-2 border-border border-dashed bg-background hover:bg-muted/50 transition-colors cursor-pointer relative overflow-hidden">
                        {receiptImage ? (
                          <img src={receiptImage} alt="Receipt Preview" className="absolute inset-0 w-full h-full object-contain p-2" />
                        ) : (
                          <div className="flex flex-col items-center justify-center pt-5 pb-6">
                            <Upload className="w-8 h-8 text-muted-foreground mb-3" />
                            <p className="mb-2 text-sm text-muted-foreground">
                              <span className="font-semibold text-primary">{t("clickToUpload")}</span> {t("orDragAndDrop")}
                            </p>
                            <p className="text-xs text-muted-foreground">PNG, JPG or PDF</p>
                          </div>
                        )}
                        <input type="file" className="hidden" accept="image/*,.pdf" onChange={handleImageUpload} />
                      </label>
                    </div>
                  </div>
                )}
              </div>
            )}
          </section>
        </div>

        {/* Order Summary */}
        <div className="lg:w-96 flex-shrink-0">
          <div className="bg-card border border-border p-6 sticky top-24">
            <h2 className="text-xl font-serif text-foreground mb-6 pb-4 border-b border-border">{t("orderSummary")}</h2>

            <div className="flex flex-col gap-4 mb-6 max-h-60 overflow-y-auto pr-2">
              {items.map(item => (
                <div key={item.product.id} className="flex gap-4">
                  <img src={item.product.image} className="w-16 h-20 object-cover bg-muted" onError={(e) => { (e.target as HTMLImageElement).src = "/images/product-1.png"; }} />
                  <div className="flex flex-col justify-center">
                    <span className="text-sm font-serif text-foreground line-clamp-2">{item.product.name}</span>
                    <span className="text-xs text-muted-foreground">{t("qty")}: {item.quantity}</span>
                    <span className="text-sm font-medium text-foreground mt-1">${(item.product.price * item.quantity).toFixed(2)}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-border pt-4 mb-8">
              <div className="flex justify-between items-center mb-2 text-muted-foreground text-sm">
                <span>{t("subtotal")}</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center mb-4 text-muted-foreground text-sm">
                <span>{t("shipping")}</span>
                <span className={shipping === 0 ? "text-green-600 font-medium" : ""}>{shipping === 0 ? "Free" : `${shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-lg text-foreground font-medium">{t("total")}</span>
                <span className="text-2xl text-foreground font-serif">${orderTotal.toFixed(2)}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting || ((paymentMethod === "zaad" || paymentMethod === "edahab") && stkState !== "confirmed")}
              className="w-full bg-primary text-primary-foreground h-14 flex items-center justify-center uppercase tracking-widest font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50"
            >
              {isSubmitting
                ? t("processing")
                : ((paymentMethod === "zaad" || paymentMethod === "edahab") && stkState === "confirmed"
                  ? t("completeOrder")
                  : t("placeOrder"))}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
