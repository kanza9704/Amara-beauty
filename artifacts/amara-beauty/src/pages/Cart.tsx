import { useState } from "react";
import { Link } from "wouter";
import { useCart } from "../contexts/CartContext";
import { getBestSellers } from "../data/products";
import { Minus, Plus, X, ArrowRight, Tag, Check, ShoppingBag } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

const FREE_SHIPPING_THRESHOLD = 75;
  const getShippingCost = (subtotal: number) => subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 8;
const PROMO_CODES: Record<string, number> = {
  AMARA10: 10,
  BEAUTY15: 15,
  WELCOME20: 20,
};

export default function Cart() {
  const { items, updateQuantity, removeFromCart, totalPrice } = useCart();
  const { t } = useLanguage();

  const [promoCode, setPromoCode] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<{ code: string; discount: number } | null>(null);
  const [promoError, setPromoError] = useState("");

  const handleApplyPromo = () => {
    const upper = promoCode.trim().toUpperCase();
    if (PROMO_CODES[upper]) {
      setAppliedPromo({ code: upper, discount: PROMO_CODES[upper] });
      setPromoError("");
    } else {
      setPromoError(t("invalidPromoCode"));
      setAppliedPromo(null);
    }
  };

  const discountAmount = appliedPromo ? (totalPrice * appliedPromo.discount) / 100 : 0;
  const finalTotal = totalPrice - discountAmount;
    const shippingCost = getShippingCost(finalTotal);
    const estimatedTotal = finalTotal + shippingCost;
  const shippingProgress = Math.min((finalTotal / FREE_SHIPPING_THRESHOLD) * 100, 100);
  const amountToFree = Math.max(FREE_SHIPPING_THRESHOLD - finalTotal, 0);

  const cartProductIds = new Set(items.map(i => i.product.id));
  const crossSell = getBestSellers().filter(p => !cartProductIds.has(p.id)).slice(0, 4);

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-40 text-center flex flex-col items-center">
        <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mb-6">
          <ShoppingBag className="w-8 h-8 text-muted-foreground" />
        </div>
        <h1 className="text-4xl font-serif text-foreground mb-4">{t("yourCartIsEmpty")}</h1>
        <p className="text-muted-foreground mb-8 max-w-sm">
          {t("cartEmptyDesc")}
        </p>
        <Link
          href="/shop"
          className="bg-primary text-primary-foreground px-10 py-4 uppercase tracking-widest font-semibold text-sm hover:bg-primary/90 transition-colors inline-block"
        >
          {t("startShopping")}
        </Link>
      </div>
    );
  }

  const totalQty = items.reduce((s, i) => s + i.quantity, 0);

  return (
    <div className="container mx-auto px-4 py-32">
      <h1 className="text-4xl font-serif text-foreground mb-2">{t("yourBag")}</h1>
      <p className="text-sm text-muted-foreground mb-10">
        {totalQty} {t("items")}
      </p>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* ── Left: items ────────────────────────── */}
        <div className="flex-1 flex flex-col gap-0">
          {items.map((item, idx) => (
            <div
              key={item.product.id}
              className="flex gap-4 md:gap-6 py-6"
              style={{ borderTop: idx === 0 ? "1px solid #e5e5e5" : undefined, borderBottom: "1px solid #e5e5e5" }}
            >
              <Link href={`/product/${item.product.id}`} className="w-24 h-32 md:w-28 md:h-36 bg-[#f8f8f8] flex-shrink-0">
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-full h-full object-contain p-2"
                  onError={(e) => { (e.target as HTMLImageElement).src = "/images/product-1.png"; }}
                />
              </Link>

              <div className="flex flex-col justify-between flex-1 py-1">
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <span className="text-xs text-muted-foreground font-bold uppercase tracking-widest block mb-1">
                      {item.product.brand}
                    </span>
                    <Link href={`/product/${item.product.id}`} className="text-base md:text-lg font-serif text-foreground hover:text-primary transition-colors line-clamp-2">
                      {item.product.name}
                    </Link>
                    {item.product.category && (
                      <span className="text-xs text-muted-foreground mt-1 block">{item.product.category}</span>
                    )}
                  </div>
                  <button
                    onClick={() => removeFromCart(item.product.id)}
                    className="text-muted-foreground hover:text-destructive transition-colors flex-shrink-0"
                    aria-label={t("removeItem")}
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex justify-between items-end mt-4">
                  <div className="flex items-center border border-border bg-background">
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                      className="w-9 h-9 flex justify-center items-center text-foreground hover:text-primary transition-colors"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-8 text-center text-sm font-medium text-foreground">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                      className="w-9 h-9 flex justify-center items-center text-foreground hover:text-primary transition-colors"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                  <span className="text-lg font-semibold text-foreground">
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ── Right: order summary ──────────────── */}
        <div className="lg:w-96 flex-shrink-0">
          <div className="bg-card border border-border p-6 sticky top-24">

            {/* Shipping progress */}
            <div className="mb-6 pb-6 border-b border-border">
              {amountToFree <= 0 ? (
                <p className="text-xs font-semibold text-green-700 text-center mb-3">
                  {t("freeShippingUnlocked")}
                </p>
              ) : (
                <p className="text-xs text-muted-foreground text-center mb-3">
                  <span className="font-semibold text-foreground">${amountToFree.toFixed(2)}</span>{" "}
                  {t("awayFromFreeShipping")}
                </p>
              )}
              <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-foreground rounded-full transition-all duration-500"
                  style={{ width: `${shippingProgress}%` }}
                />
              </div>
            </div>

            <h2 className="text-xl font-serif text-foreground mb-5">{t("orderSummary")}</h2>

            {/* Promo code */}
            <div className="mb-5">
              {appliedPromo ? (
                <div className="flex items-center gap-2 p-3 bg-green-50 border border-green-200 rounded-sm">
                  <Check className="w-3.5 h-3.5 text-green-600 flex-shrink-0" />
                  <span className="text-xs text-green-700 font-semibold">
                    {appliedPromo.code} — {appliedPromo.discount}% off applied
                  </span>
                  <button
                    onClick={() => { setAppliedPromo(null); setPromoCode(""); }}
                    className="ml-auto text-muted-foreground hover:text-foreground"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ) : (
                <div>
                  <div className="flex border border-border">
                    <div className="flex items-center pl-3 flex-shrink-0">
                      <Tag className="w-3.5 h-3.5 text-muted-foreground" />
                    </div>
                    <input
                      type="text"
                      placeholder={t("promoCode")}
                      value={promoCode}
                      onChange={(e) => { setPromoCode(e.target.value); setPromoError(""); }}
                      onKeyDown={(e) => e.key === "Enter" && handleApplyPromo()}
                      className="flex-1 px-2 py-2.5 text-sm bg-transparent outline-none text-foreground placeholder:text-muted-foreground uppercase tracking-wider"
                    />
                    <button
                      onClick={handleApplyPromo}
                      className="px-4 bg-foreground text-background text-xs font-bold tracking-widest uppercase flex-shrink-0 hover:bg-foreground/90 transition-colors"
                    >
                      {t("apply")}
                    </button>
                  </div>
                  {promoError && (
                    <p className="text-xs text-destructive mt-1.5">{promoError}</p>
                  )}
                </div>
              )}
            </div>

            {/* Totals */}
            <div className="flex flex-col gap-3 text-sm text-muted-foreground mb-5">
              <div className="flex justify-between">
                <span>{t("subtotal")}</span>
                <span className="text-foreground">${totalPrice.toFixed(2)}</span>
              </div>
              {appliedPromo && (
                <div className="flex justify-between text-green-600">
                  <span>{t("discount")} ({appliedPromo.discount}%)</span>
                  <span>−${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>{t("shipping")}</span>
                <span className={amountToFree <= 0 ? "text-green-600 font-medium" : ""}>
                  {amountToFree <= 0 ? t("free") : t("calculatedAtCheckout")}
                </span>
              </div>
            </div>

            <div className="flex justify-between items-center border-t border-border pt-4 mb-4">
              <span className="text-base font-semibold text-foreground">{t("estimatedTotal")}</span>
              <span className="text-2xl text-foreground font-serif">${estimatedTotal.toFixed(2)}</span>
            </div>

            {/* Amara Rewards points preview */}
            {items.length > 0 && (
              <div style={{ background: "#fffbf0", border: "1px solid #f0e0b0", borderRadius: "6px", padding: "12px 16px", marginBottom: "16px", display: "flex", alignItems: "center", gap: "10px" }}>
                <span style={{ fontSize: "18px" }}>⭐</span>
                <div>
                  <p style={{ fontSize: "12px", fontWeight: 700, color: "#8a6200", margin: 0 }}>
                    You will earn {Math.floor(finalTotal)} Amara Points
                  </p>
                  <p style={{ fontSize: "11px", color: "#b8891a", margin: "2px 0 0" }}>
                    Redeemable on your next order · <a href="/rewards" style={{ color: "#b8891a", fontWeight: 600 }}>View Rewards</a>
                  </p>
                </div>
              </div>
            )}

            <Link
              href="/checkout"
              className="w-full bg-primary text-primary-foreground h-14 flex items-center justify-center uppercase tracking-widest font-semibold hover:bg-primary/90 transition-colors gap-2 text-sm"
            >
              {t("proceedToCheckout")} <ArrowRight className="w-4 h-4" />
            </Link>

            <p className="text-xs text-muted-foreground text-center mt-4">
              {t("securePay")}
            </p>
          </div>
        </div>
      </div>

      {/* ── You May Also Like ─────────────────────── */}
      {crossSell.length > 0 && (
        <div className="mt-20 pt-14 border-t border-border">
          <h2 className="text-2xl font-serif text-foreground text-center mb-8">{t("youMayAlsoLike")}</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {crossSell.map(p => (
              <Link
                key={p.id}
                href={`/product/${p.id}`}
                className="group block text-left"
              >
                <div className="bg-[#f8f8f8] aspect-[3/4] mb-3 overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => { (e.target as HTMLImageElement).src = "/images/product-1.png"; }}
                  />
                </div>
                <p className="text-xs text-muted-foreground font-bold uppercase tracking-wider mb-1">{p.brand}</p>
                <p className="text-sm text-foreground font-medium line-clamp-2 mb-1">{p.name}</p>
                <p className="text-sm font-semibold text-foreground">${p.price}</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
