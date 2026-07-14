import { useEffect, useState } from "react";
import { Link } from "wouter";
import { useCart } from "../contexts/CartContext";
import { getBestSellers } from "../data/products";
import { X, Minus, Plus, ShoppingBag, ArrowRight, Tag, Check } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "../contexts/LanguageContext";

const FREE_SHIPPING_THRESHOLD = 75;
  const getShippingCost = (subtotal: number) => subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 8;
const PROMO_CODES: Record<string, number> = {
  AMARA10: 10,
  BEAUTY15: 15,
  WELCOME20: 20,
};

export default function CartDrawer() {
  const { isCartOpen, closeCart, items, totalPrice, updateQuantity, removeFromCart } = useCart();
  const { t } = useLanguage();
  const [promoCode, setPromoCode] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<{ code: string; discount: number } | null>(null);
  const [promoError, setPromoError] = useState("");

  useEffect(() => {
    if (!isCartOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") closeCart(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isCartOpen, closeCart]);

  useEffect(() => {
    document.body.style.overflow = isCartOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isCartOpen]);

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
    const shippingProgress = Math.min((finalTotal / FREE_SHIPPING_THRESHOLD) * 100, 100);
  const amountToFree = Math.max(FREE_SHIPPING_THRESHOLD - finalTotal, 0);

  const cartProductIds = new Set(items.map(i => i.product.id));
  const crossSell = getBestSellers().filter(p => !cartProductIds.has(p.id)).slice(0, 3);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={closeCart}
            style={{
              position: "fixed", inset: 0, zIndex: 300,
              background: "rgba(0,0,0,0.45)",
            }}
          />

          <motion.div
            key="drawer"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.28, ease: [0.32, 0, 0.67, 0] }}
            style={{
              position: "fixed", top: 0, right: 0, bottom: 0,
              width: "min(440px, 100vw)",
              background: "#fff",
              zIndex: 301,
              display: "flex", flexDirection: "column",
              boxShadow: "-6px 0 32px rgba(0,0,0,0.14)",
            }}
          >
            {/* ── Header ─────────────────────────────────── */}
            <div style={{
              display: "flex", alignItems: "center", justifyContent: "space-between",
              padding: "18px 20px",
              borderBottom: "1px solid #e5e5e5",
              flexShrink: 0,
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <ShoppingBag style={{ width: "17px", height: "17px", color: "#1a1a1a" }} />
                <span style={{
                  fontSize: "12px", fontWeight: 700, color: "#1a1a1a",
                  letterSpacing: "0.1em", textTransform: "uppercase",
                }}>
                  {t("yourBag")}
                </span>
                {items.length > 0 && (
                  <span style={{
                    fontSize: "11px", fontWeight: 700, color: "#555",
                    background: "#f0f0f0", borderRadius: "10px",
                    padding: "2px 8px", lineHeight: 1.4,
                  }}>
                    {items.reduce((s, i) => s + i.quantity, 0)}
                  </span>
                )}
              </div>
              <button
                onClick={closeCart}
                style={{
                  background: "none", border: "none", cursor: "pointer",
                  padding: "4px", color: "#1a1a1a", lineHeight: 0,
                  borderRadius: "50%",
                }}
              >
                <X style={{ width: "20px", height: "20px" }} />
              </button>
            </div>

            {/* ── Empty state ─────────────────────────────── */}
            {items.length === 0 ? (
              <div style={{
                flex: 1, display: "flex", flexDirection: "column",
                alignItems: "center", justifyContent: "center",
                gap: "16px", padding: "40px 24px", textAlign: "center",
              }}>
                <div style={{
                  width: "64px", height: "64px", borderRadius: "50%",
                  background: "#f5f5f5", display: "flex",
                  alignItems: "center", justifyContent: "center",
                }}>
                  <ShoppingBag style={{ width: "26px", height: "26px", color: "#bbb" }} />
                </div>
                <div>
                  <p style={{ fontSize: "17px", fontWeight: 400, color: "#1a1a1a", margin: "0 0 8px", fontFamily: "Georgia, serif" }}>
                    {t("yourCartIsEmpty")}
                  </p>
                  <p style={{ fontSize: "13px", color: "#888", margin: 0, lineHeight: 1.5 }}>
                    Add some luxury beauty essentials<br />to get started.
                  </p>
                </div>
                <button
                  onClick={closeCart}
                  style={{
                    marginTop: "8px",
                    background: "#1a1a1a", color: "#fff",
                    border: "none", cursor: "pointer",
                    padding: "13px 28px",
                    fontSize: "11px", fontWeight: 700,
                    letterSpacing: "0.1em", textTransform: "uppercase",
                  }}
                >
                  {t("startShopping")}
                </button>
              </div>
            ) : (
              <>
                {/* ── Shipping progress ───────────────────── */}
                <div style={{
                  padding: "11px 20px 13px",
                  background: "#fafafa",
                  borderBottom: "1px solid #f0f0f0",
                  flexShrink: 0,
                }}>
                  {amountToFree <= 0 ? (
                    <p style={{ fontSize: "12px", color: "#1a6b45", fontWeight: 600, margin: "0 0 8px", textAlign: "center" }}>
                      {t("freeShippingUnlocked")}
                    </p>
                  ) : (
                    <p style={{ fontSize: "12px", color: "#555", margin: "0 0 8px", textAlign: "center" }}>
                      <strong style={{ color: "#1a1a1a" }}>${amountToFree.toFixed(2)}</strong> {t("awayFromFreeShipping")}
                    </p>
                  )}
                  <div style={{ height: "3px", background: "#e5e5e5", borderRadius: "2px", overflow: "hidden" }}>
                    <div style={{
                      height: "100%", background: amountToFree <= 0 ? "#1a6b45" : "#1a1a1a",
                      width: `${shippingProgress}%`,
                      borderRadius: "2px",
                      transition: "width 0.5s ease",
                    }} />
                  </div>
                </div>

                {/* ── Cart items ──────────────────────────── */}
                <div style={{ flex: 1, overflowY: "auto", padding: "0 20px" }}>
                  {items.map((item) => (
                    <div key={item.product.id} style={{
                      display: "flex", gap: "12px",
                      padding: "16px 0",
                      borderBottom: "1px solid #f0f0f0",
                    }}>
                      <Link
                        href={`/product/${item.product.id}`}
                        onClick={closeCart}
                        style={{
                          flexShrink: 0, width: "72px", height: "90px",
                          background: "#f8f8f8", display: "block", lineHeight: 0,
                        }}
                      >
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          style={{ width: "100%", height: "100%", objectFit: "contain", padding: "6px" }}
                          onError={(e) => { (e.target as HTMLImageElement).src = "/images/product-1.png"; }}
                        />
                      </Link>

                      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", minWidth: 0 }}>
                        <div>
                          <p style={{
                            fontSize: "10px", fontWeight: 700, color: "#999",
                            letterSpacing: "0.09em", textTransform: "uppercase",
                            margin: "0 0 3px",
                          }}>
                            {item.product.brand}
                          </p>
                          <Link
                            href={`/product/${item.product.id}`}
                            onClick={closeCart}
                            style={{ textDecoration: "none" }}
                          >
                            <p style={{
                              fontSize: "13px", color: "#1a1a1a", margin: 0,
                              lineHeight: 1.35,
                              display: "-webkit-box",
                              WebkitLineClamp: 2,
                              WebkitBoxOrient: "vertical",
                              overflow: "hidden",
                            }}>
                              {item.product.name}
                            </p>
                          </Link>
                        </div>

                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "10px" }}>
                          <div style={{ display: "flex", alignItems: "center", border: "1px solid #e0e0e0", height: "30px" }}>
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                              style={{
                                width: "30px", height: "100%",
                                background: "none", border: "none", cursor: "pointer",
                                display: "flex", alignItems: "center", justifyContent: "center",
                                color: "#555",
                              }}
                            >
                              <Minus style={{ width: "10px", height: "10px" }} />
                            </button>
                            <span style={{
                              width: "24px", textAlign: "center",
                              fontSize: "12px", fontWeight: 700, color: "#1a1a1a",
                            }}>
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                              style={{
                                width: "30px", height: "100%",
                                background: "none", border: "none", cursor: "pointer",
                                display: "flex", alignItems: "center", justifyContent: "center",
                                color: "#555",
                              }}
                            >
                              <Plus style={{ width: "10px", height: "10px" }} />
                            </button>
                          </div>
                          <span style={{ fontSize: "14px", fontWeight: 600, color: "#1a1a1a" }}>
                            ${(item.product.price * item.quantity).toFixed(2)}
                          </span>
                          <button
                            onClick={() => removeFromCart(item.product.id)}
                            style={{
                              background: "none", border: "none", cursor: "pointer",
                              color: "#bbb", padding: "4px", lineHeight: 0,
                              transition: "color 0.15s",
                            }}
                            onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "#e63946"; }}
                            onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "#bbb"; }}
                          >
                            <X style={{ width: "14px", height: "14px" }} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* ── Cross-sell ──────────────────────── */}
                  {crossSell.length > 0 && (
                    <div style={{ paddingTop: "20px", paddingBottom: "20px" }}>
                      <p style={{
                        fontSize: "10px", fontWeight: 700, color: "#999",
                        letterSpacing: "0.1em", textTransform: "uppercase",
                        margin: "0 0 14px",
                      }}>
                        {t("youMayAlsoLike")}
                      </p>
                      <div style={{ display: "flex", gap: "10px" }}>
                        {crossSell.map(p => (
                          <Link
                            key={p.id}
                            href={`/product/${p.id}`}
                            onClick={closeCart}
                            style={{ textDecoration: "none", flex: 1, minWidth: 0 }}
                          >
                            <div style={{
                              background: "#f8f8f8", aspectRatio: "1/1",
                              marginBottom: "7px", overflow: "hidden",
                              transition: "opacity 0.15s",
                            }}
                              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.opacity = "0.85"; }}
                              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.opacity = "1"; }}
                            >
                              <img
                                src={p.image} alt={p.name}
                                style={{ width: "100%", height: "100%", objectFit: "contain", padding: "8px" }}
                                onError={(e) => { (e.target as HTMLImageElement).src = "/images/product-1.png"; }}
                              />
                            </div>
                            <p style={{
                              fontSize: "11px", fontWeight: 500, color: "#1a1a1a",
                              margin: "0 0 3px", lineHeight: 1.3,
                              display: "-webkit-box", WebkitLineClamp: 2,
                              WebkitBoxOrient: "vertical", overflow: "hidden",
                            }}>
                              {p.name}
                            </p>
                            <p style={{ fontSize: "11px", color: "#555", margin: 0, fontWeight: 600 }}>
                              ${p.price}
                            </p>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* ── Footer ──────────────────────────────── */}
                <div style={{
                  flexShrink: 0,
                  borderTop: "1px solid #e5e5e5",
                  padding: "16px 20px 20px",
                  background: "#fff",
                }}>
                  {/* Promo code */}
                  <div style={{ marginBottom: "14px" }}>
                    {appliedPromo ? (
                      <div style={{
                        display: "flex", alignItems: "center", gap: "8px",
                        padding: "10px 12px",
                        background: "#f0fff4", border: "1px solid #86efac",
                        borderRadius: "2px",
                      }}>
                        <Check style={{ width: "13px", height: "13px", color: "#16a34a", flexShrink: 0 }} />
                        <span style={{ fontSize: "12px", color: "#16a34a", fontWeight: 600 }}>
                          {appliedPromo.code} — {appliedPromo.discount}% off applied
                        </span>
                        <button
                          onClick={() => { setAppliedPromo(null); setPromoCode(""); }}
                          style={{ marginLeft: "auto", background: "none", border: "none", cursor: "pointer", color: "#888", lineHeight: 0 }}
                        >
                          <X style={{ width: "12px", height: "12px" }} />
                        </button>
                      </div>
                    ) : (
                      <div>
                        <div style={{ display: "flex", border: "1px solid #e0e0e0" }}>
                          <div style={{ display: "flex", alignItems: "center", paddingLeft: "10px", flexShrink: 0 }}>
                            <Tag style={{ width: "13px", height: "13px", color: "#bbb" }} />
                          </div>
                          <input
                            type="text"
                            placeholder={t("promoCode")}
                            value={promoCode}
                            onChange={(e) => { setPromoCode(e.target.value); setPromoError(""); }}
                            onKeyDown={(e) => e.key === "Enter" && handleApplyPromo()}
                            style={{
                              flex: 1, border: "none", padding: "10px 8px",
                              fontSize: "13px", outline: "none", color: "#1a1a1a",
                              textTransform: "uppercase", letterSpacing: "0.05em",
                              background: "transparent",
                            }}
                          />
                          <button
                            onClick={handleApplyPromo}
                            style={{
                              padding: "10px 14px", flexShrink: 0,
                              background: "#1a1a1a", color: "#fff",
                              border: "none", cursor: "pointer",
                              fontSize: "11px", fontWeight: 700,
                              letterSpacing: "0.06em", textTransform: "uppercase",
                            }}
                          >
                            {t("apply")}
                          </button>
                        </div>
                        {promoError && (
                          <p style={{ fontSize: "11px", color: "#dc2626", margin: "5px 0 0 0" }}>{promoError}</p>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Totals */}
                  <div style={{ marginBottom: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span style={{ fontSize: "13px", color: "#888" }}>{t("subtotal")}</span>
                      <span style={{ fontSize: "13px", color: "#1a1a1a" }}>${totalPrice.toFixed(2)}</span>
                    </div>
                    {appliedPromo && (
                      <div style={{ display: "flex", justifyContent: "space-between" }}>
                        <span style={{ fontSize: "13px", color: "#16a34a" }}>{t("discount")} ({appliedPromo.discount}%)</span>
                        <span style={{ fontSize: "13px", color: "#16a34a" }}>−${discountAmount.toFixed(2)}</span>
                      </div>
                    )}
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span style={{ fontSize: "13px", color: "#888" }}>{t("shipping")}</span>
                      <span style={{ fontSize: "13px", color: amountToFree <= 0 ? "#1a6b45" : "#888" }}>
                        {amountToFree <= 0 ? t("free") : `${shippingCost.toFixed(2)}`}
                      </span>
                    </div>
                    <div style={{
                      display: "flex", justifyContent: "space-between",
                      paddingTop: "12px", borderTop: "1px solid #e5e5e5",
                    }}>
                      <span style={{ fontSize: "14px", fontWeight: 600, color: "#1a1a1a" }}>{t("estimatedTotal")}</span>
                      <span style={{ fontSize: "17px", fontWeight: 700, color: "#1a1a1a", fontFamily: "Georgia, serif" }}>
                        ${(finalTotal + shippingCost).toFixed(2)}
                      </span>
                    </div>
                  </div>

                  {/* CTAs */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                    <Link
                      href="/checkout"
                      onClick={closeCart}
                      style={{
                        display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
                        height: "50px", background: "#1a1a1a", color: "#fff",
                        textDecoration: "none", fontSize: "12px", fontWeight: 700,
                        letterSpacing: "0.1em", textTransform: "uppercase",
                      }}
                    >
                      {t("checkout")} <ArrowRight style={{ width: "14px", height: "14px" }} />
                    </Link>
                    <Link
                      href="/cart"
                      onClick={closeCart}
                      style={{
                        display: "flex", alignItems: "center", justifyContent: "center",
                        height: "42px", border: "1px solid #d0d0d0", color: "#555",
                        textDecoration: "none", fontSize: "11px", fontWeight: 600,
                        letterSpacing: "0.08em", textTransform: "uppercase",
                        background: "#fff", transition: "border-color 0.15s, color 0.15s",
                      }}
                      onMouseEnter={(e) => {
                        const el = e.currentTarget as HTMLElement;
                        el.style.borderColor = "#1a1a1a";
                        el.style.color = "#1a1a1a";
                      }}
                      onMouseLeave={(e) => {
                        const el = e.currentTarget as HTMLElement;
                        el.style.borderColor = "#d0d0d0";
                        el.style.color = "#555";
                      }}
                    >
                      {t("yourBag")}
                    </Link>
                  </div>

                  <p style={{ fontSize: "11px", color: "#aaa", margin: "12px 0 0", textAlign: "center" }}>
                    {t("securePay")}
                  </p>
                </div>
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
