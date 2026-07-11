import { useState, useEffect } from "react";
import { Gift, Star, Zap, Crown, ChevronRight, ShoppingBag } from "lucide-react";
import { Link } from "wouter";
import { useCart } from "../contexts/CartContext";

interface Tier {
  name: string;
  min: number;
  max: number | null;
  multiplier: number;
  color: string;
  bg: string;
  icon: React.ComponentType<{ style?: React.CSSProperties }>;
  perks: string[];
}

const TIERS: Tier[] = [
  {
    name: "Silver",
    min: 0, max: 499,
    multiplier: 1,
    color: "#888",
    bg: "#f8f8f8",
    icon: Star,
    perks: ["1 point per $1 spent", "Birthday reward", "Member-only offers"],
  },
  {
    name: "Gold",
    min: 500, max: 1499,
    multiplier: 1.25,
    color: "#C8A45D",
    bg: "#fffbf0",
    icon: Zap,
    perks: ["1.25 points per $1 spent", "Early access to new arrivals", "Birthday reward", "Priority customer support"],
  },
  {
    name: "Platinum",
    min: 1500, max: null,
    multiplier: 1.5,
    color: "#1a1a1a",
    bg: "#f5f5f5",
    icon: Crown,
    perks: ["1.5 points per $1 spent", "Free shipping on every order", "Exclusive gifts with purchase", "VIP early access", "Personal beauty advisor"],
  },
];

function getCurrentTier(points: number): Tier {
  return TIERS.find(t => points >= t.min && (t.max === null || points <= t.max)) ?? TIERS[0];
}

function getNextTier(points: number): Tier | null {
  const idx = TIERS.findIndex(t => points >= t.min && (t.max === null || points <= t.max));
  return idx < TIERS.length - 1 ? TIERS[idx + 1] : null;
}

const HISTORY = [
  { desc: "Earned on order #AB123456",    pts: 40,  date: "9 Jul 2026" },
  { desc: "Welcome bonus",                pts: 100, date: "1 Jun 2026" },
  { desc: "Birthday reward applied",      pts: -50, date: "15 May 2026" },
  { desc: "Earned on order #AB789012",    pts: 28,  date: "30 Apr 2026" },
];

export default function Rewards() {
  const [points, setPoints] = useState<number>(() => {
    try { return parseInt(localStorage.getItem("amara_rewards_points") ?? "168", 10) || 168; }
    catch { return 168; }
  });
  const [demoAdded, setDemoAdded] = useState(false);
  const { totalPrice } = useCart();

  const tier = getCurrentTier(points);
  const nextTier = getNextTier(points);
  const TierIcon = tier.icon;
  const progress = nextTier ? Math.round(((points - tier.min) / (nextTier.min - tier.min)) * 100) : 100;
  const pendingFromCart = Math.floor(totalPrice * tier.multiplier);

  const addDemoPoints = () => {
    const newPoints = points + 250;
    setPoints(newPoints);
    localStorage.setItem("amara_rewards_points", String(newPoints));
    setDemoAdded(true);
  };

  useEffect(() => {
    localStorage.setItem("amara_rewards_points", String(points));
  }, [points]);

  return (
    <div style={{ maxWidth: "860px", margin: "0 auto", padding: "80px 24px 120px" }}>

      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "56px" }}>
        <p style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#C8A45D", margin: "0 0 12px" }}>
          Loyalty Programme
        </p>
        <h1 style={{ fontFamily: "Georgia, serif", fontSize: "40px", fontWeight: 400, color: "#1a1a1a", margin: "0 0 14px" }}>
          Amara Rewards
        </h1>
        <p style={{ fontSize: "15px", color: "#777", margin: 0, maxWidth: "500px", marginLeft: "auto", marginRight: "auto", lineHeight: 1.6 }}>
          Earn points with every purchase and unlock exclusive benefits. The more you shop, the more you're rewarded.
        </p>
      </div>

      {/* Points card */}
      <div style={{
        background: "linear-gradient(135deg, #1a1a1a 0%, #333 100%)",
        borderRadius: "16px", padding: "40px", marginBottom: "40px", color: "#fff",
        position: "relative", overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: "-40px", right: "-40px",
          width: "180px", height: "180px", borderRadius: "50%",
          background: "rgba(200,164,93,0.15)",
        }} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "24px" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
              <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: tier.color, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <TierIcon style={{ width: "18px", height: "18px", color: "#fff" } as React.CSSProperties} />
              </div>
              <span style={{ fontSize: "13px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: tier.color }}>
                {tier.name} Member
              </span>
            </div>
            <div style={{ fontSize: "56px", fontWeight: 700, lineHeight: 1, color: "#fff", fontFamily: "Georgia, serif" }}>
              {points.toLocaleString()}
            </div>
            <div style={{ fontSize: "14px", color: "rgba(255,255,255,0.6)", marginTop: "6px" }}>
              Amara Points
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            {pendingFromCart > 0 && (
              <div style={{ background: "rgba(200,164,93,0.2)", borderRadius: "8px", padding: "12px 16px", marginBottom: "12px" }}>
                <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.7)", margin: "0 0 4px" }}>Pending from cart</p>
                <p style={{ fontSize: "18px", fontWeight: 700, color: "#C8A45D", margin: 0 }}>+{pendingFromCart} pts</p>
              </div>
            )}
            {!demoAdded ? (
              <button
                onClick={addDemoPoints}
                style={{
                  background: "#C8A45D", border: "none", color: "#1a1a1a",
                  padding: "10px 20px", borderRadius: "4px", fontSize: "11px",
                  fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase",
                  cursor: "pointer",
                }}
              >
                + Demo: Add 250 pts
              </button>
            ) : (
              <span style={{ fontSize: "12px", color: "#C8A45D" }}>✓ 250 points added!</span>
            )}
          </div>
        </div>

        {/* Progress bar */}
        {nextTier && (
          <div style={{ marginTop: "32px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", color: "rgba(255,255,255,0.6)", marginBottom: "8px" }}>
              <span>{tier.name}: {tier.min.toLocaleString()} pts</span>
              <span>{nextTier.name}: {nextTier.min.toLocaleString()} pts</span>
            </div>
            <div style={{ background: "rgba(255,255,255,0.15)", borderRadius: "4px", height: "6px" }}>
              <div style={{
                background: "#C8A45D", borderRadius: "4px", height: "100%",
                width: `${progress}%`, transition: "width 0.6s ease",
              }} />
            </div>
            <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.5)", marginTop: "8px", textAlign: "right" }}>
              {(nextTier.min - points).toLocaleString()} more points to {nextTier.name}
            </p>
          </div>
        )}
        {!nextTier && (
          <p style={{ fontSize: "13px", color: "#C8A45D", marginTop: "20px", fontWeight: 600 }}>
            🎉 You've reached our highest tier — Platinum!
          </p>
        )}
      </div>

      {/* Tiers grid */}
      <h2 style={{ fontFamily: "Georgia, serif", fontSize: "24px", fontWeight: 400, color: "#1a1a1a", margin: "0 0 24px" }}>
        Membership Tiers
      </h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "16px", marginBottom: "56px" }}>
        {TIERS.map((t) => {
          const Icon = t.icon;
          const isCurrent = tier.name === t.name;
          return (
            <div key={t.name} style={{
              background: isCurrent ? t.bg : "#fff",
              border: `1.5px solid ${isCurrent ? t.color : "#e8e8e8"}`,
              borderRadius: "12px", padding: "28px",
              position: "relative",
            }}>
              {isCurrent && (
                <span style={{
                  position: "absolute", top: "14px", right: "14px",
                  fontSize: "9px", fontWeight: 700, letterSpacing: "0.08em",
                  textTransform: "uppercase", background: t.color, color: "#fff",
                  padding: "3px 8px", borderRadius: "10px",
                }}>
                  Your Tier
                </span>
              )}
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
                <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: t.color, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Icon style={{ width: "18px", height: "18px", color: "#fff" } as React.CSSProperties} />
                </div>
                <div>
                  <h3 style={{ fontSize: "16px", fontWeight: 700, color: "#1a1a1a", margin: 0 }}>{t.name}</h3>
                  <p style={{ fontSize: "11px", color: "#888", margin: 0 }}>
                    {t.min.toLocaleString()}{t.max ? `–${t.max.toLocaleString()}` : "+"} points
                  </p>
                </div>
              </div>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "8px" }}>
                {t.perks.map(perk => (
                  <li key={perk} style={{ display: "flex", gap: "8px", fontSize: "13px", color: "#555", alignItems: "flex-start" }}>
                    <span style={{ color: t.color, fontWeight: 700, flexShrink: 0, marginTop: "1px" }}>✓</span>
                    {perk}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      {/* Point history */}
      <h2 style={{ fontFamily: "Georgia, serif", fontSize: "24px", fontWeight: 400, color: "#1a1a1a", margin: "0 0 20px" }}>
        Points History
      </h2>
      <div style={{ border: "1px solid #e8e8e8", borderRadius: "8px", overflow: "hidden", marginBottom: "40px" }}>
        {HISTORY.map((h, i) => (
          <div key={i} style={{
            display: "flex", justifyContent: "space-between", alignItems: "center",
            padding: "16px 20px",
            borderBottom: i < HISTORY.length - 1 ? "1px solid #f0f0f0" : "none",
          }}>
            <div>
              <p style={{ fontSize: "14px", fontWeight: 500, color: "#1a1a1a", margin: "0 0 2px" }}>{h.desc}</p>
              <p style={{ fontSize: "12px", color: "#aaa", margin: 0 }}>{h.date}</p>
            </div>
            <span style={{ fontSize: "15px", fontWeight: 700, color: h.pts > 0 ? "#2d7a4a" : "#c0392b" }}>
              {h.pts > 0 ? "+" : ""}{h.pts} pts
            </span>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div style={{ background: "#fafafa", borderRadius: "12px", padding: "32px", textAlign: "center", border: "1px solid #f0f0f0" }}>
        <Gift style={{ width: "32px", height: "32px", color: "#C8A45D", margin: "0 auto 12px" }} />
        <h3 style={{ fontFamily: "Georgia, serif", fontSize: "20px", fontWeight: 400, color: "#1a1a1a", margin: "0 0 8px" }}>
          Start Earning Today
        </h3>
        <p style={{ fontSize: "14px", color: "#777", margin: "0 0 20px" }}>
          Every dollar you spend earns you points toward exclusive rewards.
        </p>
        <Link href="/shop">
          <button style={{
            background: "#1a1a1a", color: "#fff", border: "none",
            padding: "14px 36px", fontSize: "12px", fontWeight: 700,
            letterSpacing: "0.08em", textTransform: "uppercase",
            cursor: "pointer", borderRadius: "2px",
            display: "inline-flex", alignItems: "center", gap: "8px",
          }}>
            <ShoppingBag style={{ width: "14px", height: "14px" }} />
            Shop & Earn Points
          </button>
        </Link>
      </div>
    </div>
  );
}
