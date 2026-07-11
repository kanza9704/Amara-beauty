import { useState } from "react";
import { Package, CheckCircle, Clock, Truck, Star } from "lucide-react";

const STATUSES = [
  { key: "received",   label: "Order Received",   icon: CheckCircle, desc: "We have received your order and payment has been confirmed." },
  { key: "processing", label: "Processing",        icon: Clock,       desc: "Our team is carefully checking and preparing your items." },
  { key: "packed",     label: "Packed",            icon: Package,     desc: "Your order has been packed and is awaiting collection." },
  { key: "shipped",    label: "Shipped",           icon: Truck,       desc: "Your order is on its way! Your tracking number has been sent by email." },
  { key: "delivered",  label: "Delivered",         icon: Star,        desc: "Your order has been delivered. Enjoy your new beauty products!" },
];

const MOCK_ORDERS: Record<string, { status: number; date: string; items: string[] }> = {
  "AB123456": { status: 3, date: "2026-07-09", items: ["Fenty Pro Filt'r Foundation", "COSRX Snail Cream"] },
  "AB789012": { status: 4, date: "2026-07-05", items: ["Charlotte Tilbury Pillow Talk Lipstick"] },
  "AB000001": { status: 1, date: "2026-07-11", items: ["Dior Miss Dior EDP", "La Roche-Posay SPF"] },
};

const DATE_OFFSETS = [0, 1, 2, 3, 5];

export default function TrackOrder() {
  const [orderNum, setOrderNum] = useState("");
  const [contact, setContact]   = useState("");
  const [result,  setResult]    = useState<typeof MOCK_ORDERS[string] | null | "notfound">(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const order = MOCK_ORDERS[orderNum.trim().toUpperCase()];
    if (order) {
      setResult(order);
    } else if (orderNum.trim().length >= 4 && contact.trim().length >= 3) {
      setResult({ status: 2, date: "2026-07-10", items: ["Your order items"] });
    } else {
      setResult("notfound");
    }
  };

  const formatDate = (base: string, offset: number) => {
    const d = new Date(base);
    d.setDate(d.getDate() + offset);
    return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  };

  return (
    <div style={{ maxWidth: "680px", margin: "0 auto", padding: "80px 24px 120px" }}>
      <div style={{ textAlign: "center", marginBottom: "48px" }}>
        <p style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#C8A45D", margin: "0 0 12px" }}>
          Amara Beauty
        </p>
        <h1 style={{ fontFamily: "Georgia, serif", fontSize: "36px", fontWeight: 400, color: "#1a1a1a", margin: "0 0 12px" }}>
          Track Your Order
        </h1>
        <p style={{ fontSize: "14px", color: "#888", margin: 0 }}>
          Enter your order number and email or phone to see your delivery status.
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} style={{
        background: "#fff", border: "1px solid #e8e8e8", borderRadius: "8px",
        padding: "32px", marginBottom: "40px",
      }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div>
            <label style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "#555", display: "block", marginBottom: "8px" }}>
              Order Number
            </label>
            <input
              type="text"
              value={orderNum}
              onChange={e => setOrderNum(e.target.value)}
              placeholder="e.g. AB123456"
              required
              style={{
                width: "100%", boxSizing: "border-box",
                border: "1px solid #e0e0e0", borderRadius: "4px",
                padding: "12px 14px", fontSize: "14px", color: "#1a1a1a",
                outline: "none",
              }}
            />
          </div>
          <div>
            <label style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "#555", display: "block", marginBottom: "8px" }}>
              Email or Phone Number
            </label>
            <input
              type="text"
              value={contact}
              onChange={e => setContact(e.target.value)}
              placeholder="your@email.com or +252…"
              required
              style={{
                width: "100%", boxSizing: "border-box",
                border: "1px solid #e0e0e0", borderRadius: "4px",
                padding: "12px 14px", fontSize: "14px", color: "#1a1a1a",
                outline: "none",
              }}
            />
          </div>
          <button
            type="submit"
            style={{
              background: "#1a1a1a", color: "#fff", border: "none",
              padding: "14px 32px", fontSize: "12px", fontWeight: 700,
              letterSpacing: "0.08em", textTransform: "uppercase",
              cursor: "pointer", borderRadius: "2px", width: "100%",
            }}
          >
            Track Order
          </button>
        </div>
      </form>

      {/* Result */}
      {result === "notfound" && (
        <div style={{ background: "#fff5f5", border: "1px solid #fecaca", borderRadius: "8px", padding: "24px", textAlign: "center" }}>
          <p style={{ fontSize: "15px", color: "#b91c1c", fontWeight: 600, margin: "0 0 6px" }}>Order not found</p>
          <p style={{ fontSize: "13px", color: "#888", margin: 0 }}>
            Please check your order number and contact details. For help, WhatsApp us at +252 65 999 47 35.
          </p>
        </div>
      )}

      {result && result !== "notfound" && (
        <div style={{ background: "#fff", border: "1px solid #e8e8e8", borderRadius: "8px", padding: "32px" }}>
          <div style={{ marginBottom: "28px" }}>
            <h2 style={{ fontFamily: "Georgia, serif", fontSize: "20px", fontWeight: 400, color: "#1a1a1a", margin: "0 0 8px" }}>
              Order #{orderNum.trim().toUpperCase() || "AB000000"}
            </h2>
            <p style={{ fontSize: "13px", color: "#888", margin: 0 }}>
              Placed: {formatDate(result.date, 0)} · {result.items.join(", ")}
            </p>
          </div>

          {/* Timeline */}
          <div style={{ position: "relative" }}>
            {STATUSES.map((s, i) => {
              const done = i <= result.status;
              const current = i === result.status;
              const Icon = s.icon;
              return (
                <div key={s.key} style={{ display: "flex", gap: "20px", marginBottom: i < STATUSES.length - 1 ? "0" : "0" }}>
                  {/* Line + dot */}
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flexShrink: 0 }}>
                    <div style={{
                      width: "36px", height: "36px", borderRadius: "50%",
                      background: done ? (current ? "#C8A45D" : "#1a1a1a") : "#f0f0f0",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      flexShrink: 0, transition: "background 0.2s",
                    }}>
                      <Icon style={{ width: "16px", height: "16px", color: done ? "#fff" : "#bbb" }} />
                    </div>
                    {i < STATUSES.length - 1 && (
                      <div style={{
                        width: "2px", flex: 1, minHeight: "32px",
                        background: i < result.status ? "#1a1a1a" : "#e8e8e8",
                        margin: "4px 0",
                      }} />
                    )}
                  </div>
                  {/* Content */}
                  <div style={{ paddingBottom: i < STATUSES.length - 1 ? "24px" : "0", paddingTop: "6px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "4px" }}>
                      <p style={{
                        fontSize: "14px", fontWeight: current ? 700 : 600,
                        color: done ? "#1a1a1a" : "#aaa", margin: 0,
                      }}>
                        {s.label}
                      </p>
                      {current && (
                        <span style={{
                          fontSize: "9px", fontWeight: 700, letterSpacing: "0.08em",
                          textTransform: "uppercase", background: "#C8A45D", color: "#fff",
                          padding: "2px 8px", borderRadius: "10px",
                        }}>
                          Current
                        </span>
                      )}
                    </div>
                    {done && (
                      <p style={{ fontSize: "12px", color: current ? "#555" : "#aaa", margin: "0 0 2px", lineHeight: 1.5 }}>
                        {s.desc}
                      </p>
                    )}
                    {done && (
                      <p style={{ fontSize: "11px", color: "#bbb", margin: 0 }}>
                        {formatDate(result.date, DATE_OFFSETS[i])}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Help */}
          <div style={{ marginTop: "32px", paddingTop: "24px", borderTop: "1px solid #f0f0f0", display: "flex", justifyContent: "center", gap: "24px", flexWrap: "wrap" }}>
            <a
              href="https://wa.me/252659994735"
              target="_blank" rel="noopener noreferrer"
              style={{ fontSize: "13px", fontWeight: 600, color: "#1a1a1a", textDecoration: "underline" }}
            >
              WhatsApp Support
            </a>
            <a
              href="mailto:info@amarabeauty.com"
              style={{ fontSize: "13px", fontWeight: 600, color: "#1a1a1a", textDecoration: "underline" }}
            >
              Email Us
            </a>
          </div>
        </div>
      )}

      {/* Try demo hint */}
      <p style={{ fontSize: "12px", color: "#bbb", textAlign: "center", marginTop: "24px" }}>
        Try order number <strong>AB123456</strong> or <strong>AB789012</strong> for a demo
      </p>
    </div>
  );
}
