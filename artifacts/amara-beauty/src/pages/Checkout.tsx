import { useState, useEffect, useRef } from "react";
import { useLocation } from "wouter";
import { useCart } from "../contexts/CartContext";
import { Upload, CheckCircle, Smartphone, Loader2, ChevronRight, Package, Truck, MapPin, CreditCard, Star } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";

const FREE_SHIPPING_THRESHOLD = 75;

const DELIVERY_OPTIONS = [
  { id: "standard", label: "Standard Delivery", desc: "3–5 business days", price: (sub: number) => sub >= FREE_SHIPPING_THRESHOLD ? 0 : 8, badge: (sub: number) => sub >= FREE_SHIPPING_THRESHOLD ? "Free" : "$8" },
  { id: "express",  label: "Express Delivery",  desc: "24–48 hours",       price: () => 15, badge: () => "$15" },
  { id: "sameday",  label: "Same-Day Delivery", desc: "Hargeisa only — order before 12pm", price: () => 20, badge: () => "$20" },
];

const PAYMENT_METHODS = [
  { id: "zaad",        name: "ZAAD",                   color: "#22c55e" },
  { id: "edahab",      name: "eDahab",                 color: "#f97316" },
  { id: "dahabshiil", name: "Dahabshiil Mastercard",  color: "#1a1a1a" },
  { id: "salaam",      name: "Salaam Bank Mastercard", color: "#0ea5e9" },
  { id: "cod",         name: "Cash on Delivery",       color: "#888" },
];

const CITIES = ["Hargeisa", "Mogadishu", "Berbera", "Bosaso", "Kismayo", "Garowe", "Galkayo", "Djibouti City", "Nairobi", "Addis Ababa"];

const ORDER_STATUSES = [
  { key: "confirmed",    label: "Confirmed",        icon: CheckCircle, desc: "Payment verified. Order confirmed." },
  { key: "packed",       label: "Packed",           icon: Package,     desc: "Items carefully packed and sealed." },
  { key: "shipped",      label: "Shipped",          icon: Truck,       desc: "Your order is on its way!" },
  { key: "outdelivery",  label: "Out for Delivery", icon: MapPin,      desc: "Driver is heading to your address." },
  { key: "delivered",    label: "Delivered",        icon: Star,        desc: "Enjoy your Amara Beauty products!" },
];

const STEPS = [
  { id: 1, label: "Shipping",  icon: MapPin },
  { id: 2, label: "Delivery",  icon: Truck },
  { id: 3, label: "Payment",   icon: CreditCard },
  { id: 4, label: "Review",    icon: CheckCircle },
];

function generateOrderId() {
  return "AB" + Math.random().toString(36).slice(2, 8).toUpperCase();
}

export default function Checkout() {
  const { items, totalPrice, clearCart } = useCart();
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderId] = useState(generateOrderId);
  const [orderStep, setOrderStep] = useState(-1);
  const [isSuccess, setIsSuccess] = useState(false);
  const [promoCode, setPromoCode] = useState("");
  const [promoDiscount, setPromoDiscount] = useState(0);

  const [shipping, setShipping] = useState({ fullName: "", phone: "", email: "" });
  const [delivery, setDelivery] = useState({ city: "Hargeisa", address: "", option: "standard" });
  const [paymentMethod, setPaymentMethod] = useState("zaad");
  const [receiptImage, setReceiptImage] = useState<string | null>(null);
  const [stkState, setStkState] = useState<"idle" | "sending" | "sent" | "confirmed">("idle");
  const [stkPhone, setStkPhone] = useState("+252");
  const [stkCountdown, setStkCountdown] = useState(30);

  const selectedDelivery = DELIVERY_OPTIONS.find(d => d.id === delivery.option)!;
  const deliveryCost = selectedDelivery.price(totalPrice);
  const orderTotal = totalPrice + deliveryCost - promoDiscount;

  const PROMO_CODES: Record<string, number> = {
    AMARA10: 0.10, BEAUTY15: 0.15, WELCOME20: 0.20,
  };

  const applyPromo = () => {
    const rate = PROMO_CODES[promoCode.toUpperCase()];
    if (rate) {
      setPromoDiscount(totalPrice * rate);
      toast({ title: `Promo applied! ${(rate * 100).toFixed(0)}% off`, className: "bg-card text-foreground border-border" });
    } else {
      toast({ title: "Invalid promo code", variant: "destructive" });
    }
  };

  useEffect(() => {
    if (shipping.phone && !stkPhone.includes(shipping.phone.replace(/^0+/, ""))) {
      setStkPhone("+252" + shipping.phone.replace(/^\+252|^0+/, ""));
    }
  }, [shipping.phone]);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (stkState === "sent" && stkCountdown > 0) {
      timer = setInterval(() => setStkCountdown(c => c - 1), 1000);
    } else if (stkState === "sent" && stkCountdown === 0) {
      setStkState("idle");
    }
    return () => clearInterval(timer);
  }, [stkState, stkCountdown]);

  useEffect(() => { setStkState("idle"); setStkCountdown(30); }, [paymentMethod]);

  useEffect(() => {
    if (isSuccess && orderStep < ORDER_STATUSES.length - 1) {
      const t = setTimeout(() => setOrderStep(s => s + 1), 900);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [isSuccess, orderStep]);

  if (items.length === 0 && !isSuccess) {
    setLocation("/shop");
    return null;
  }

  const handlePlaceOrder = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setOrderStep(0);
      clearCart();
    }, 1500);
  };

  if (isSuccess) {
    return (
      <div style={{ maxWidth: "640px", margin: "0 auto", padding: "80px 24px 120px", textAlign: "center" }}>
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200, damping: 20 }}>
          <CheckCircle style={{ width: 64, height: 64, color: "#C8A45D", margin: "0 auto 24px" }} />
        </motion.div>
        <p style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#C8A45D", margin: "0 0 8px" }}>Order Confirmed</p>
        <h1 style={{ fontFamily: "Georgia, serif", fontSize: "32px", fontWeight: 400, color: "#1a1a1a", margin: "0 0 8px" }}>Thank You, {shipping.fullName.split(" ")[0]}!</h1>
        <p style={{ fontSize: "14px", color: "#888", margin: "0 0 8px" }}>Order <strong style={{ color: "#1a1a1a" }}>{orderId}</strong></p>
        <p style={{ fontSize: "13px", color: "#aaa", margin: "0 0 48px" }}>A confirmation has been sent to {shipping.email}</p>

        {/* Animated Order Status Timeline */}
        <div style={{ background: "#fff", border: "1px solid #f0f0f0", borderRadius: "12px", padding: "32px", marginBottom: "40px", textAlign: "left" }}>
          <p style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#888", margin: "0 0 24px" }}>Live Order Tracking</p>
          {ORDER_STATUSES.map((status, idx) => {
            const Icon = status.icon;
            const isActive = idx <= orderStep;
            const isCurrent = idx === orderStep;
            return (
              <motion.div
                key={status.key}
                initial={{ opacity: 0, x: -20 }}
                animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0.25, x: 0 }}
                transition={{ duration: 0.4, delay: isActive ? idx * 0.1 : 0 }}
                style={{ display: "flex", alignItems: "flex-start", gap: "16px", marginBottom: idx < ORDER_STATUSES.length - 1 ? "0" : "0", position: "relative" }}
              >
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
                    background: isActive ? "#C8A45D" : "#f0f0f0",
                    border: isCurrent ? "3px solid #C8A45D" : "2px solid transparent",
                    boxShadow: isCurrent ? "0 0 0 4px rgba(200,164,93,0.2)" : "none",
                    transition: "all 0.4s",
                    flexShrink: 0,
                  }}>
                    <Icon style={{ width: 18, height: 18, color: isActive ? "#fff" : "#bbb" }} />
                  </div>
                  {idx < ORDER_STATUSES.length - 1 && (
                    <div style={{ width: 2, height: 32, background: isActive && idx < orderStep ? "#C8A45D" : "#f0f0f0", transition: "background 0.4s" }} />
                  )}
                </div>
                <div style={{ paddingTop: "8px", paddingBottom: idx < ORDER_STATUSES.length - 1 ? "0" : "0" }}>
                  <p style={{ fontSize: "14px", fontWeight: 600, color: isActive ? "#1a1a1a" : "#bbb", margin: "0 0 2px", transition: "color 0.4s" }}>{status.label}</p>
                  {isActive && <p style={{ fontSize: "12px", color: "#888", margin: 0 }}>{status.desc}</p>}
                </div>
              </motion.div>
            );
          })}
        </div>

        <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
          <button
            onClick={() => setLocation("/track-order")}
            style={{ background: "#C8A45D", color: "#fff", padding: "14px 28px", border: "none", cursor: "pointer", fontSize: "12px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" }}
          >
            Track Order
          </button>
          <button
            onClick={() => setLocation("/")}
            style={{ background: "transparent", color: "#1a1a1a", padding: "14px 28px", border: "1px solid #e0e0e0", cursor: "pointer", fontSize: "12px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" }}
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  const canProceedStep1 = shipping.fullName.trim() && shipping.phone.trim() && shipping.email.trim();
  const canProceedStep2 = delivery.city && delivery.address.trim();
  const canProceedStep3 = paymentMethod === "cod" || (paymentMethod === "zaad" || paymentMethod === "edahab") ? stkState === "confirmed" : !!receiptImage;

  return (
    <div style={{ maxWidth: "1120px", margin: "0 auto", padding: "80px 24px 120px" }}>
      {/* Step Indicator */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "56px", gap: 0 }}>
        {STEPS.map((s, idx) => {
          const Icon = s.icon;
          const isComplete = step > s.id;
          const isCurrent = step === s.id;
          return (
            <div key={s.id} style={{ display: "flex", alignItems: "center" }}>
              <button
                onClick={() => isComplete && setStep(s.id)}
                style={{
                  display: "flex", flexDirection: "column", alignItems: "center", gap: "6px",
                  background: "none", border: "none", cursor: isComplete ? "pointer" : "default",
                  padding: "0 8px",
                }}
              >
                <div style={{
                  width: 40, height: 40, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
                  background: isComplete ? "#C8A45D" : isCurrent ? "#1a1a1a" : "#f0f0f0",
                  transition: "all 0.3s",
                }}>
                  {isComplete
                    ? <CheckCircle style={{ width: 18, height: 18, color: "#fff" }} />
                    : <Icon style={{ width: 16, height: 16, color: isCurrent ? "#fff" : "#bbb" }} />
                  }
                </div>
                <span style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: isCurrent ? "#1a1a1a" : isComplete ? "#C8A45D" : "#bbb" }}>
                  {s.label}
                </span>
              </button>
              {idx < STEPS.length - 1 && (
                <div className="checkout-step-connector" style={{ width: "48px", height: 2, background: step > s.id ? "#C8A45D" : "#f0f0f0", margin: "0 0 20px", transition: "background 0.3s" }} />
              )}
            </div>
          );
        })}
      </div>

      <div className="checkout-layout" style={{ display: "flex", gap: "48px", alignItems: "flex-start" }}>
        {/* Left: Step Content */}
        <div style={{ flex: 1 }}>
          <AnimatePresence mode="wait">

            {/* ── STEP 1: SHIPPING ── */}
            {step === 1 && (
              <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.25 }}>
                <h2 style={{ fontFamily: "Georgia, serif", fontSize: "26px", fontWeight: 400, color: "#1a1a1a", margin: "0 0 32px" }}>Shipping Information</h2>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                  <div style={{ gridColumn: "1 / -1" }}>
                    <label style={labelStyle}>Full Name</label>
                    <input style={inputStyle} type="text" placeholder="Amina Hassan" value={shipping.fullName} onChange={e => setShipping(p => ({ ...p, fullName: e.target.value }))} />
                  </div>
                  <div>
                    <label style={labelStyle}>Phone Number</label>
                    <input style={inputStyle} type="tel" placeholder="+252 63 000 0000" value={shipping.phone} onChange={e => setShipping(p => ({ ...p, phone: e.target.value }))} />
                  </div>
                  <div>
                    <label style={labelStyle}>Email Address</label>
                    <input style={inputStyle} type="email" placeholder="amina@example.com" value={shipping.email} onChange={e => setShipping(p => ({ ...p, email: e.target.value }))} />
                  </div>
                </div>
                <button
                  onClick={() => setStep(2)}
                  disabled={!canProceedStep1}
                  style={{ ...btnPrimary, marginTop: "32px", opacity: canProceedStep1 ? 1 : 0.4 }}
                >
                  Continue to Delivery <ChevronRight style={{ width: 16, height: 16, marginLeft: 6, display: "inline" }} />
                </button>
              </motion.div>
            )}

            {/* ── STEP 2: DELIVERY ── */}
            {step === 2 && (
              <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.25 }}>
                <h2 style={{ fontFamily: "Georgia, serif", fontSize: "26px", fontWeight: 400, color: "#1a1a1a", margin: "0 0 32px" }}>Delivery Details</h2>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "28px" }}>
                  <div>
                    <label style={labelStyle}>City</label>
                    <select style={inputStyle} value={delivery.city} onChange={e => setDelivery(p => ({ ...p, city: e.target.value }))}>
                      {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div style={{ gridColumn: "1 / -1" }}>
                    <label style={labelStyle}>Delivery Address</label>
                    <textarea style={{ ...inputStyle, height: "80px", resize: "none" }} placeholder="Street, district or landmark..." value={delivery.address} onChange={e => setDelivery(p => ({ ...p, address: e.target.value }))} />
                  </div>
                </div>

                <label style={labelStyle}>Delivery Option</label>
                <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "32px" }}>
                  {DELIVERY_OPTIONS.map(opt => {
                    const price = opt.price(totalPrice);
                    const badge = opt.badge(totalPrice);
                    const isSelected = delivery.option === opt.id;
                    return (
                      <div
                        key={opt.id}
                        onClick={() => setDelivery(p => ({ ...p, option: opt.id }))}
                        style={{
                          display: "flex", alignItems: "center", justifyContent: "space-between",
                          padding: "16px 20px", border: `1.5px solid ${isSelected ? "#C8A45D" : "#e0e0e0"}`,
                          background: isSelected ? "#fffbf0" : "#fff", cursor: "pointer",
                          borderRadius: "4px", transition: "all 0.2s",
                        }}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                          <div style={{ width: 18, height: 18, borderRadius: "50%", border: `2px solid ${isSelected ? "#C8A45D" : "#ccc"}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                            {isSelected && <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#C8A45D" }} />}
                          </div>
                          <div>
                            <p style={{ fontSize: "14px", fontWeight: 600, color: "#1a1a1a", margin: "0 0 2px" }}>{opt.label}</p>
                            <p style={{ fontSize: "12px", color: "#888", margin: 0 }}>{opt.desc}</p>
                          </div>
                        </div>
                        <span style={{ fontSize: "14px", fontWeight: 700, color: price === 0 ? "#16a34a" : "#1a1a1a" }}>{price === 0 ? "Free" : badge}</span>
                      </div>
                    );
                  })}
                </div>

                <div style={{ display: "flex", gap: "12px" }}>
                  <button onClick={() => setStep(1)} style={btnSecondary}>← Back</button>
                  <button onClick={() => setStep(3)} disabled={!canProceedStep2} style={{ ...btnPrimary, flex: 1, opacity: canProceedStep2 ? 1 : 0.4 }}>
                    Continue to Payment <ChevronRight style={{ width: 16, height: 16, marginLeft: 6, display: "inline" }} />
                  </button>
                </div>
              </motion.div>
            )}

            {/* ── STEP 3: PAYMENT ── */}
            {step === 3 && (
              <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.25 }}>
                <h2 style={{ fontFamily: "Georgia, serif", fontSize: "26px", fontWeight: 400, color: "#1a1a1a", margin: "0 0 32px" }}>Payment Method</h2>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginBottom: "24px" }}>
                  {PAYMENT_METHODS.map(m => (
                    <div
                      key={m.id}
                      onClick={() => setPaymentMethod(m.id)}
                      style={{
                        padding: "14px 16px", border: `1.5px solid ${paymentMethod === m.id ? "#C8A45D" : "#e0e0e0"}`,
                        background: paymentMethod === m.id ? "#fffbf0" : "#fff",
                        cursor: "pointer", borderRadius: "4px", display: "flex", alignItems: "center", gap: "10px", transition: "all 0.2s",
                      }}
                    >
                      <div style={{ width: 10, height: 10, borderRadius: "50%", background: m.color, flexShrink: 0 }} />
                      <span style={{ fontSize: "13px", fontWeight: 600, color: "#1a1a1a" }}>{m.name}</span>
                    </div>
                  ))}
                </div>

                {/* Payment Details */}
                {(paymentMethod === "zaad" || paymentMethod === "edahab") && (
                  <div style={{ background: "#f9f9f9", border: "1px solid #e0e0e0", borderRadius: "8px", padding: "24px", marginBottom: "24px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
                      <span style={{ background: paymentMethod === "zaad" ? "#22c55e" : "#f97316", color: "#fff", fontSize: "11px", fontWeight: 700, padding: "3px 10px", letterSpacing: "0.08em" }}>
                        {paymentMethod === "zaad" ? "ZAAD" : "eDahab"}
                      </span>
                      <span style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#888" }}>Mobile Money</span>
                    </div>

                    {stkState === "idle" && (
                      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                        <div>
                          <label style={labelStyle}>Mobile Number</label>
                          <input style={inputStyle} type="text" value={stkPhone} onChange={e => setStkPhone(e.target.value)} />
                        </div>
                        <div style={{ textAlign: "center", padding: "12px 0" }}>
                          <span style={{ fontFamily: "Georgia, serif", fontSize: "28px", color: "#1a1a1a" }}>Total: ${orderTotal.toFixed(2)}</span>
                        </div>
                        <p style={{ fontSize: "12px", color: "#888", textAlign: "center", fontStyle: "italic" }}>Riix badhanka si aad u ogaato codsiga lacag bixinta</p>
                        <button type="button" onClick={() => { setStkState("sending"); setTimeout(() => { setStkState("sent"); setStkCountdown(30); }, 2000); }} style={btnPrimary}>
                          Send Payment Request
                        </button>
                      </div>
                    )}

                    {stkState === "sending" && (
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "32px 0", gap: "16px" }}>
                        <Loader2 style={{ width: 40, height: 40, color: "#C8A45D", animation: "spin 1s linear infinite" }} />
                        <p style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#C8A45D" }}>Sending Request…</p>
                      </div>
                    )}

                    {stkState === "sent" && (
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "20px", padding: "16px 0" }}>
                        <div style={{ position: "relative" }}>
                          <div style={{ width: 56, height: 56, borderRadius: "50%", border: "2px solid #C8A45D", display: "flex", alignItems: "center", justifyContent: "center", background: "#fff" }}>
                            <Smartphone style={{ width: 28, height: 28, color: "#C8A45D" }} />
                          </div>
                        </div>
                        <div style={{ textAlign: "center" }}>
                          <h3 style={{ fontFamily: "Georgia, serif", fontSize: "20px", color: "#1a1a1a", margin: "0 0 8px" }}>Check Your Phone</h3>
                          <p style={{ fontSize: "13px", color: "#888", margin: 0 }}>Approve the payment on your {paymentMethod === "zaad" ? "ZAAD" : "eDahab"} app</p>
                        </div>
                        <div style={{ width: "100%", maxWidth: "280px" }}>
                          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "11px", fontWeight: 700, color: "#C8A45D", marginBottom: "6px" }}>
                            <span>TIME REMAINING</span>
                            <span>0:{stkCountdown.toString().padStart(2, "0")}</span>
                          </div>
                          <div style={{ height: 4, background: "#f0f0f0", borderRadius: 2 }}>
                            <div style={{ height: "100%", width: `${(stkCountdown / 30) * 100}%`, background: "#C8A45D", borderRadius: 2, transition: "width 1s linear" }} />
                          </div>
                        </div>
                        <button type="button" onClick={() => setStkState("confirmed")} style={btnPrimary}>I Confirmed the Payment</button>
                        <button type="button" onClick={() => { setStkState("sending"); setTimeout(() => { setStkState("sent"); setStkCountdown(30); }, 2000); }} style={{ ...btnSecondary, width: "100%" }}>Resend Request</button>
                      </div>
                    )}

                    {stkState === "confirmed" && (
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "12px", padding: "24px 0" }}>
                        <CheckCircle style={{ width: 48, height: 48, color: "#C8A45D" }} />
                        <h3 style={{ fontFamily: "Georgia, serif", fontSize: "20px", color: "#1a1a1a", margin: 0 }}>Payment Confirmed</h3>
                        <p style={{ fontSize: "13px", color: "#888", margin: 0 }}>${orderTotal.toFixed(2)} via {paymentMethod === "zaad" ? "ZAAD" : "eDahab"}</p>
                      </div>
                    )}
                  </div>
                )}

                {(paymentMethod === "dahabshiil" || paymentMethod === "salaam") && (
                  <div style={{ background: "#f9f9f9", border: "1px solid #e0e0e0", borderRadius: "8px", padding: "24px", marginBottom: "24px" }}>
                    <p style={{ fontSize: "13px", color: "#555", fontStyle: "italic", marginBottom: "16px" }}>
                      Fadlan lacagta ku dir {paymentMethod === "dahabshiil" ? "Dahabshiil Mastercard" : "Salaam Bank Mastercard"} kadibna soo geli sawirka rasiidka.
                    </p>
                    <label style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", width: "100%", height: "140px", border: "2px dashed #d0d0d0", borderRadius: "8px", cursor: "pointer", background: receiptImage ? "none" : "#fafafa", position: "relative", overflow: "hidden" }}>
                      {receiptImage
                        ? <img src={receiptImage} alt="Receipt" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "contain", padding: "8px" }} />
                        : <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
                            <Upload style={{ width: 28, height: 28, color: "#bbb" }} />
                            <span style={{ fontSize: "13px", color: "#888" }}>Upload receipt (PNG, JPG, PDF)</span>
                          </div>
                      }
                      <input type="file" style={{ display: "none" }} accept="image/*,.pdf" onChange={e => { const f = e.target.files?.[0]; if (f) setReceiptImage(URL.createObjectURL(f)); }} />
                    </label>
                  </div>
                )}

                {paymentMethod === "cod" && (
                  <div style={{ background: "#f9f9f9", border: "1px solid #e0e0e0", borderRadius: "8px", padding: "20px", marginBottom: "24px" }}>
                    <p style={{ fontSize: "13px", color: "#555", margin: 0 }}>💵 Pay in cash when your order is delivered. Our courier will collect <strong>${orderTotal.toFixed(2)}</strong> at your door.</p>
                  </div>
                )}

                <div style={{ display: "flex", gap: "12px" }}>
                  <button onClick={() => setStep(2)} style={btnSecondary}>← Back</button>
                  <button
                    onClick={() => setStep(4)}
                    disabled={!canProceedStep3}
                    style={{ ...btnPrimary, flex: 1, opacity: canProceedStep3 ? 1 : 0.4 }}
                  >
                    Review Order <ChevronRight style={{ width: 16, height: 16, marginLeft: 6, display: "inline" }} />
                  </button>
                </div>
              </motion.div>
            )}

            {/* ── STEP 4: REVIEW ── */}
            {step === 4 && (
              <motion.div key="step4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.25 }}>
                <h2 style={{ fontFamily: "Georgia, serif", fontSize: "26px", fontWeight: 400, color: "#1a1a1a", margin: "0 0 32px" }}>Review Your Order</h2>

                {/* Summary blocks */}
                {[
                  { label: "Shipping To", content: `${shipping.fullName} · ${shipping.phone}`, sub: shipping.email },
                  { label: "Delivery Address", content: `${delivery.city}`, sub: delivery.address },
                  { label: "Delivery Method", content: selectedDelivery.label, sub: selectedDelivery.desc },
                  { label: "Payment", content: PAYMENT_METHODS.find(m => m.id === paymentMethod)?.name ?? "", sub: "" },
                ].map((block, i) => (
                  <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", padding: "16px 0", borderBottom: "1px solid #f0f0f0" }}>
                    <div>
                      <p style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#888", margin: "0 0 4px" }}>{block.label}</p>
                      <p style={{ fontSize: "14px", color: "#1a1a1a", fontWeight: 500, margin: "0 0 2px" }}>{block.content}</p>
                      {block.sub && <p style={{ fontSize: "12px", color: "#aaa", margin: 0 }}>{block.sub}</p>}
                    </div>
                    <button onClick={() => setStep(i < 2 ? (i === 0 ? 1 : 2) : i === 2 ? 2 : 3)} style={{ background: "none", border: "none", fontSize: "12px", color: "#C8A45D", cursor: "pointer", fontWeight: 600, letterSpacing: "0.06em" }}>Edit</button>
                  </div>
                ))}

                {/* Items */}
                <div style={{ margin: "24px 0" }}>
                  <p style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#888", margin: "0 0 16px" }}>Items ({items.length})</p>
                  {items.map(item => (
                    <div key={item.product.id} style={{ display: "flex", gap: "16px", marginBottom: "16px" }}>
                      <img src={item.product.image} alt={item.product.name} style={{ width: 56, height: 72, objectFit: "cover", background: "#f5f5f5" }} onError={e => { (e.target as HTMLImageElement).src = "/images/product-1.png"; }} />
                      <div style={{ flex: 1 }}>
                        <p style={{ fontSize: "13px", fontWeight: 600, color: "#1a1a1a", margin: "0 0 2px" }}>{item.product.name}</p>
                        <p style={{ fontSize: "12px", color: "#888", margin: 0 }}>Qty: {item.quantity}</p>
                      </div>
                      <p style={{ fontSize: "14px", fontWeight: 600, color: "#1a1a1a" }}>${(item.product.price * item.quantity).toFixed(2)}</p>
                    </div>
                  ))}
                </div>

                {/* Promo Code */}
                <div style={{ display: "flex", gap: "10px", marginBottom: "24px" }}>
                  <input
                    style={{ ...inputStyle, flex: 1 }}
                    type="text"
                    placeholder="Promo code (AMARA10, BEAUTY15, WELCOME20)"
                    value={promoCode}
                    onChange={e => setPromoCode(e.target.value.toUpperCase())}
                  />
                  <button type="button" onClick={applyPromo} style={{ ...btnSecondary, whiteSpace: "nowrap" }}>Apply</button>
                </div>

                <div style={{ display: "flex", gap: "12px" }}>
                  <button onClick={() => setStep(3)} style={btnSecondary}>← Back</button>
                  <button
                    onClick={handlePlaceOrder}
                    disabled={isSubmitting}
                    style={{ ...btnPrimary, flex: 1 }}
                  >
                    {isSubmitting ? "Placing Order…" : "Place Order →"}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right: Order Summary (sticky) */}
        <div className="checkout-sidebar" style={{ width: "320px", flexShrink: 0 }}>
          <div style={{ background: "#fff", border: "1px solid #f0f0f0", borderRadius: "8px", padding: "24px", position: "sticky", top: "100px" }}>
            <h3 style={{ fontFamily: "Georgia, serif", fontSize: "18px", fontWeight: 400, color: "#1a1a1a", margin: "0 0 20px", paddingBottom: "16px", borderBottom: "1px solid #f0f0f0" }}>Order Summary</h3>

            <div style={{ display: "flex", flexDirection: "column", gap: "12px", maxHeight: "200px", overflowY: "auto", marginBottom: "20px" }}>
              {items.map(item => (
                <div key={item.product.id} style={{ display: "flex", gap: "12px" }}>
                  <img src={item.product.image} alt={item.product.name} style={{ width: 48, height: 60, objectFit: "cover", background: "#f5f5f5" }} onError={e => { (e.target as HTMLImageElement).src = "/images/product-1.png"; }} />
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: "12px", color: "#1a1a1a", fontWeight: 500, margin: "0 0 2px", lineHeight: 1.4 }}>{item.product.name}</p>
                    <p style={{ fontSize: "11px", color: "#888", margin: 0 }}>×{item.quantity}</p>
                  </div>
                  <p style={{ fontSize: "13px", fontWeight: 600, color: "#1a1a1a" }}>${(item.product.price * item.quantity).toFixed(2)}</p>
                </div>
              ))}
            </div>

            <div style={{ borderTop: "1px solid #f0f0f0", paddingTop: "16px", display: "flex", flexDirection: "column", gap: "10px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: "#888" }}>
                <span>Subtotal</span><span>${totalPrice.toFixed(2)}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: "#888" }}>
                <span>Delivery</span>
                <span style={{ color: deliveryCost === 0 ? "#16a34a" : "#1a1a1a", fontWeight: deliveryCost === 0 ? 600 : 400 }}>
                  {deliveryCost === 0 ? "Free" : `$${deliveryCost.toFixed(2)}`}
                </span>
              </div>
              {promoDiscount > 0 && (
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: "#16a34a", fontWeight: 600 }}>
                  <span>Promo Discount</span><span>−${promoDiscount.toFixed(2)}</span>
                </div>
              )}
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "18px", fontFamily: "Georgia, serif", color: "#1a1a1a", borderTop: "1px solid #f0f0f0", paddingTop: "12px" }}>
                <span>Total</span><span>${orderTotal.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const labelStyle: React.CSSProperties = {
  display: "block", fontSize: "10px", fontWeight: 700, letterSpacing: "0.12em",
  textTransform: "uppercase", color: "#888", marginBottom: "8px",
};

const inputStyle: React.CSSProperties = {
  width: "100%", padding: "12px 14px", border: "1px solid #e0e0e0",
  background: "#fff", fontSize: "14px", color: "#1a1a1a",
  outline: "none", boxSizing: "border-box",
};

const btnPrimary: React.CSSProperties = {
  background: "#1a1a1a", color: "#fff", padding: "14px 28px",
  border: "none", cursor: "pointer", fontSize: "11px", fontWeight: 700,
  letterSpacing: "0.12em", textTransform: "uppercase", display: "inline-flex",
  alignItems: "center", justifyContent: "center",
};

const btnSecondary: React.CSSProperties = {
  background: "transparent", color: "#1a1a1a", padding: "14px 20px",
  border: "1px solid #e0e0e0", cursor: "pointer", fontSize: "11px", fontWeight: 700,
  letterSpacing: "0.12em", textTransform: "uppercase",
};
