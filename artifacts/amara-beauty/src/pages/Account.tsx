import { useState, useEffect } from "react";
import { useLocation, Link } from "wouter";
import { useAuth } from "../contexts/AuthContext";
import { useWishlist } from "../contexts/WishlistContext";
import { User, Package, Gift, Heart, Settings, LogOut, ChevronRight, Star, Crown, Zap, MapPin, Edit2, Camera } from "lucide-react";
import { motion } from "framer-motion";

const MOCK_ORDERS = [
  { id: "AB123456", date: "9 Jul 2026", status: "Delivered",   statusColor: "#16a34a", items: ["Fenty Pro Filt'r Foundation", "COSRX Snail Cream"],           total: 82.00 },
  { id: "AB789012", date: "5 Jul 2026", status: "Shipped",     statusColor: "#C8A45D", items: ["Charlotte Tilbury Pillow Talk Lipstick"],                       total: 38.00 },
  { id: "AB000001", date: "1 Jul 2026", status: "Processing",  statusColor: "#888",   items: ["Dior Miss Dior EDP", "La Roche-Posay SPF 50+"],                  total: 145.00 },
];

type TierDef = { name: string; min: number; max: number | null; color: string; bg: string; icon: React.ComponentType<{ style?: React.CSSProperties }> };
const TIERS: TierDef[] = [
  { name: "Silver",   min: 0,    max: 499,  color: "#888",    bg: "#f8f8f8", icon: Star },
  { name: "Gold",     min: 500,  max: 1499, color: "#C8A45D", bg: "#fffbf0", icon: Zap },
  { name: "Platinum", min: 1500, max: null, color: "#1a1a1a", bg: "#f5f5f5", icon: Crown },
];

const QUICK_LINKS = [
  { label: "My Wishlist",       href: "/wishlist",        icon: Heart },
  { label: "Track an Order",    href: "/track-order",     icon: Package },
  { label: "Rewards & Points",  href: "/rewards",         icon: Gift },
  { label: "Shade Matching",    href: "/shade-matching",  icon: Star },
];

function getTier(points: number): TierDef {
  return TIERS.find(t => points >= t.min && (t.max === null || points <= t.max)) ?? TIERS[0];
}

export default function Account() {
  const { user, logout, openAuthModal } = useAuth();
  const { items: wishlistItems } = useWishlist();
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState<"overview" | "orders" | "rewards" | "settings">("overview");
  const [editName, setEditName] = useState(false);
  const [displayName, setDisplayName] = useState(user?.name ?? "");
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);

  // Simulated points based on order history
  const points = MOCK_ORDERS.reduce((s, o) => s + Math.floor(o.total), 0);
  const tier = getTier(points);
  const TierIcon = tier.icon;

  useEffect(() => {
    if (!user) {
      openAuthModal("login");
    }
  }, [user]);

  useEffect(() => {
    if (user?.name) setDisplayName(user.name);
  }, [user?.name]);

  if (!user) {
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "60vh", gap: "24px", padding: "80px 24px" }}>
        <User style={{ width: 56, height: 56, color: "#C8A45D" }} />
        <h2 style={{ fontFamily: "Georgia, serif", fontSize: "28px", color: "#1a1a1a", margin: 0 }}>Sign in to your account</h2>
        <p style={{ fontSize: "14px", color: "#888", margin: 0 }}>Access your orders, rewards, and beauty profile.</p>
        <div style={{ display: "flex", gap: "12px" }}>
          <button onClick={() => openAuthModal("login")} style={{ background: "#1a1a1a", color: "#fff", padding: "14px 32px", border: "none", cursor: "pointer", fontSize: "11px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" }}>Sign In</button>
          <button onClick={() => openAuthModal("signup")} style={{ background: "transparent", color: "#1a1a1a", padding: "14px 32px", border: "1px solid #e0e0e0", cursor: "pointer", fontSize: "11px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" }}>Create Account</button>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: "overview", label: "Overview",  icon: User },
    { id: "orders",   label: "Orders",    icon: Package },
    { id: "rewards",  label: "Rewards",   icon: Gift },
    { id: "settings", label: "Settings",  icon: Settings },
  ] as const;

  return (
    <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "80px 24px 120px" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "48px" }}>
        <div>
          <p style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#C8A45D", margin: "0 0 6px" }}>My Account</p>
          <h1 style={{ fontFamily: "Georgia, serif", fontSize: "32px", fontWeight: 400, color: "#1a1a1a", margin: 0 }}>
            Welcome back, {user.name.split(" ")[0]}
          </h1>
        </div>
        <button
          onClick={() => { logout(); setLocation("/"); }}
          style={{ display: "flex", alignItems: "center", gap: "8px", background: "none", border: "1px solid #e0e0e0", padding: "10px 18px", cursor: "pointer", fontSize: "12px", color: "#888", letterSpacing: "0.06em" }}
        >
          <LogOut style={{ width: 14, height: 14 }} /> Sign Out
        </button>
      </div>

      <div style={{ display: "flex", gap: "40px", alignItems: "flex-start" }}>
        {/* Sidebar */}
        <div style={{ width: "220px", flexShrink: 0 }}>
          {/* Avatar */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: "32px" }}>
            <div style={{ position: "relative", marginBottom: "12px" }}>
              <div style={{ width: 80, height: 80, borderRadius: "50%", background: "linear-gradient(135deg, #C8A45D, #8B6914)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
                {avatarUrl
                  ? <img src={avatarUrl} alt="Avatar" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  : <span style={{ fontSize: "28px", color: "#fff", fontFamily: "Georgia, serif" }}>{user.name[0].toUpperCase()}</span>
                }
              </div>
              <label style={{ position: "absolute", bottom: 0, right: 0, width: 24, height: 24, background: "#1a1a1a", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                <Camera style={{ width: 12, height: 12, color: "#fff" }} />
                <input type="file" accept="image/*" style={{ display: "none" }} onChange={e => { const f = e.target.files?.[0]; if (f) setAvatarUrl(URL.createObjectURL(f)); }} />
              </label>
            </div>
            <p style={{ fontSize: "14px", fontWeight: 600, color: "#1a1a1a", margin: "0 0 2px", textAlign: "center" }}>{user.name}</p>
            <p style={{ fontSize: "12px", color: "#888", margin: "0 0 8px", textAlign: "center" }}>{user.email}</p>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", background: tier.bg, padding: "4px 12px", borderRadius: "20px" }}>
              <TierIcon style={{ width: 12, height: 12, color: tier.color }} />
              <span style={{ fontSize: "11px", fontWeight: 700, color: tier.color, letterSpacing: "0.06em" }}>{tier.name} Member</span>
            </div>
          </div>

          {/* Nav tabs */}
          <nav style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
            {tabs.map(t => {
              const Icon = t.icon;
              return (
                <button
                  key={t.id}
                  onClick={() => setActiveTab(t.id)}
                  style={{
                    display: "flex", alignItems: "center", gap: "10px",
                    padding: "12px 14px", background: activeTab === t.id ? "#f5f5f5" : "transparent",
                    border: "none", cursor: "pointer", fontSize: "13px", fontWeight: activeTab === t.id ? 600 : 400,
                    color: activeTab === t.id ? "#1a1a1a" : "#666", textAlign: "left",
                    borderLeft: `3px solid ${activeTab === t.id ? "#C8A45D" : "transparent"}`,
                    transition: "all 0.15s",
                  }}
                >
                  <Icon style={{ width: 15, height: 15, flexShrink: 0 }} />
                  {t.label}
                </button>
              );
            })}
          </nav>

          {/* Quick Links */}
          <div style={{ marginTop: "32px", borderTop: "1px solid #f0f0f0", paddingTop: "24px" }}>
            <p style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#bbb", margin: "0 0 12px" }}>Quick Links</p>
            {QUICK_LINKS.map(ql => {
              const Icon = ql.icon;
              return (
                <Link key={ql.href} href={ql.href}>
                  <a style={{ display: "flex", alignItems: "center", gap: "8px", padding: "8px 0", fontSize: "13px", color: "#555", textDecoration: "none" }}>
                    <Icon style={{ width: 13, height: 13, color: "#C8A45D" }} /> {ql.label}
                    <ChevronRight style={{ width: 12, height: 12, color: "#bbb", marginLeft: "auto" }} />
                  </a>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Main Content */}
        <div style={{ flex: 1 }}>
          <motion.div key={activeTab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}>

            {/* ── OVERVIEW ── */}
            {activeTab === "overview" && (
              <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                {/* Stats row */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px" }}>
                  {[
                    { label: "Total Orders",    value: MOCK_ORDERS.length },
                    { label: "Reward Points",   value: `${points} pts` },
                    { label: "Wishlist Items",  value: wishlistItems.length },
                  ].map(stat => (
                    <div key={stat.label} style={{ background: "#fff", border: "1px solid #f0f0f0", borderRadius: "8px", padding: "20px 24px" }}>
                      <p style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#888", margin: "0 0 6px" }}>{stat.label}</p>
                      <p style={{ fontFamily: "Georgia, serif", fontSize: "28px", color: "#1a1a1a", margin: 0 }}>{stat.value}</p>
                    </div>
                  ))}
                </div>

                {/* Tier card */}
                <div style={{ background: tier.bg, border: `1px solid ${tier.color}20`, borderRadius: "8px", padding: "24px 28px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                    <div style={{ width: 48, height: 48, borderRadius: "50%", background: tier.color, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <TierIcon style={{ width: 22, height: 22, color: "#fff" }} />
                    </div>
                    <div>
                      <p style={{ fontSize: "12px", color: tier.color, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", margin: "0 0 4px" }}>{tier.name} Member</p>
                      <p style={{ fontFamily: "Georgia, serif", fontSize: "20px", color: "#1a1a1a", margin: 0 }}>{points} points earned</p>
                    </div>
                  </div>
                  {tier.max !== null && (
                    <div style={{ textAlign: "right" }}>
                      <p style={{ fontSize: "12px", color: "#888", margin: "0 0 6px" }}>{tier.max - points} pts to next tier</p>
                      <div style={{ width: "140px", height: 6, background: "#e0e0e0", borderRadius: 3 }}>
                        <div style={{ height: "100%", width: `${((points - tier.min) / ((tier.max ?? tier.min + 1) - tier.min)) * 100}%`, background: tier.color, borderRadius: 3 }} />
                      </div>
                    </div>
                  )}
                </div>

                {/* Recent orders */}
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                    <h3 style={{ fontFamily: "Georgia, serif", fontSize: "20px", fontWeight: 400, color: "#1a1a1a", margin: 0 }}>Recent Orders</h3>
                    <button onClick={() => setActiveTab("orders")} style={{ fontSize: "12px", color: "#C8A45D", background: "none", border: "none", cursor: "pointer", fontWeight: 600 }}>View all →</button>
                  </div>
                  {MOCK_ORDERS.slice(0, 2).map(order => (
                    <div key={order.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px", border: "1px solid #f0f0f0", borderRadius: "6px", marginBottom: "10px" }}>
                      <div>
                        <p style={{ fontSize: "13px", fontWeight: 600, color: "#1a1a1a", margin: "0 0 2px" }}>#{order.id}</p>
                        <p style={{ fontSize: "12px", color: "#888", margin: "0 0 2px" }}>{order.items.join(", ")}</p>
                        <p style={{ fontSize: "11px", color: "#aaa", margin: 0 }}>{order.date}</p>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <span style={{ fontSize: "11px", fontWeight: 700, color: order.statusColor, background: `${order.statusColor}15`, padding: "3px 10px", borderRadius: "20px", letterSpacing: "0.06em" }}>
                          {order.status}
                        </span>
                        <p style={{ fontSize: "14px", fontWeight: 600, color: "#1a1a1a", margin: "6px 0 0", fontFamily: "Georgia, serif" }}>${order.total.toFixed(2)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ── ORDERS ── */}
            {activeTab === "orders" && (
              <div>
                <h2 style={{ fontFamily: "Georgia, serif", fontSize: "24px", fontWeight: 400, color: "#1a1a1a", margin: "0 0 24px" }}>Order History</h2>
                <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                  {MOCK_ORDERS.map(order => (
                    <div key={order.id} style={{ border: "1px solid #f0f0f0", borderRadius: "8px", overflow: "hidden" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 20px", background: "#fafafa", borderBottom: "1px solid #f0f0f0" }}>
                        <div style={{ display: "flex", gap: "24px", alignItems: "center" }}>
                          <div>
                            <p style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.1em", color: "#888", margin: "0 0 2px", textTransform: "uppercase" }}>Order</p>
                            <p style={{ fontSize: "13px", fontWeight: 600, color: "#1a1a1a", margin: 0 }}>#{order.id}</p>
                          </div>
                          <div>
                            <p style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.1em", color: "#888", margin: "0 0 2px", textTransform: "uppercase" }}>Date</p>
                            <p style={{ fontSize: "13px", color: "#1a1a1a", margin: 0 }}>{order.date}</p>
                          </div>
                          <div>
                            <p style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.1em", color: "#888", margin: "0 0 2px", textTransform: "uppercase" }}>Total</p>
                            <p style={{ fontSize: "13px", fontWeight: 600, color: "#1a1a1a", margin: 0 }}>${order.total.toFixed(2)}</p>
                          </div>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                          <span style={{ fontSize: "11px", fontWeight: 700, color: order.statusColor, background: `${order.statusColor}15`, padding: "4px 12px", borderRadius: "20px" }}>
                            {order.status}
                          </span>
                          <Link href="/track-order">
                            <a style={{ fontSize: "12px", color: "#C8A45D", textDecoration: "none", fontWeight: 600, display: "flex", alignItems: "center", gap: "4px" }}>
                              Track <ChevronRight style={{ width: 12, height: 12 }} />
                            </a>
                          </Link>
                        </div>
                      </div>
                      <div style={{ padding: "16px 20px" }}>
                        {order.items.map((item, i) => (
                          <p key={i} style={{ fontSize: "13px", color: "#555", margin: "0 0 4px", display: "flex", alignItems: "center", gap: "8px" }}>
                            <Package style={{ width: 12, height: 12, color: "#C8A45D", flexShrink: 0 }} /> {item}
                          </p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ── REWARDS ── */}
            {activeTab === "rewards" && (
              <div>
                <h2 style={{ fontFamily: "Georgia, serif", fontSize: "24px", fontWeight: 400, color: "#1a1a1a", margin: "0 0 8px" }}>Your Rewards</h2>
                <p style={{ fontSize: "14px", color: "#888", margin: "0 0 32px" }}>Earn points on every purchase. Redeem for discounts.</p>

                {/* Points balance */}
                <div style={{ background: "linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)", borderRadius: "12px", padding: "32px", marginBottom: "24px", color: "#fff", position: "relative", overflow: "hidden" }}>
                  <div style={{ position: "absolute", top: -30, right: -30, width: 140, height: 140, borderRadius: "50%", background: "rgba(200,164,93,0.1)" }} />
                  <div style={{ position: "absolute", bottom: -40, right: 60, width: 100, height: 100, borderRadius: "50%", background: "rgba(200,164,93,0.06)" }} />
                  <p style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#C8A45D", margin: "0 0 8px" }}>Amara Points Balance</p>
                  <p style={{ fontFamily: "Georgia, serif", fontSize: "52px", color: "#fff", margin: "0 0 4px", lineHeight: 1 }}>{points}</p>
                  <p style={{ fontSize: "13px", color: "#888", margin: "0 0 24px" }}>≈ ${(points * 0.01).toFixed(2)} redeemable value</p>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <TierIcon style={{ width: 16, height: 16, color: tier.color }} />
                    <span style={{ fontSize: "13px", color: "#C8A45D", fontWeight: 600 }}>{tier.name} Member</span>
                    <span style={{ fontSize: "12px", color: "#666" }}>· {tier.name === "Silver" ? "1×" : tier.name === "Gold" ? "1.25×" : "1.5×"} points multiplier</span>
                  </div>
                </div>

                {/* Tier progress */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "12px", marginBottom: "32px" }}>
                  {TIERS.map(t => {
                    const Icon = t.icon;
                    const isActive = tier.name === t.name;
                    return (
                      <div key={t.name} style={{ border: `1.5px solid ${isActive ? t.color : "#f0f0f0"}`, borderRadius: "8px", padding: "20px", background: isActive ? t.bg : "#fff" }}>
                        <Icon style={{ width: 20, height: 20, color: t.color, marginBottom: "10px" }} />
                        <p style={{ fontSize: "14px", fontWeight: 700, color: t.color, margin: "0 0 4px" }}>{t.name}</p>
                        <p style={{ fontSize: "12px", color: "#888", margin: "0 0 8px" }}>{t.min}–{t.max ?? "∞"} pts</p>
                        {isActive && <span style={{ fontSize: "10px", fontWeight: 700, background: t.color, color: "#fff", padding: "2px 8px", borderRadius: "10px", letterSpacing: "0.06em" }}>CURRENT</span>}
                      </div>
                    );
                  })}
                </div>

                <Link href="/rewards">
                  <a style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "#1a1a1a", color: "#fff", padding: "14px 28px", textDecoration: "none", fontSize: "11px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" }}>
                    Full Rewards Dashboard <ChevronRight style={{ width: 14, height: 14 }} />
                  </a>
                </Link>
              </div>
            )}

            {/* ── SETTINGS ── */}
            {activeTab === "settings" && (
              <div>
                <h2 style={{ fontFamily: "Georgia, serif", fontSize: "24px", fontWeight: 400, color: "#1a1a1a", margin: "0 0 32px" }}>Account Settings</h2>

                <div style={{ background: "#fff", border: "1px solid #f0f0f0", borderRadius: "8px", overflow: "hidden", marginBottom: "24px" }}>
                  <div style={{ padding: "20px 24px", borderBottom: "1px solid #f0f0f0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <h3 style={{ fontSize: "15px", fontWeight: 600, color: "#1a1a1a", margin: 0 }}>Profile Information</h3>
                    <button onClick={() => setEditName(e => !e)} style={{ display: "flex", alignItems: "center", gap: "6px", background: "none", border: "none", cursor: "pointer", fontSize: "12px", color: "#C8A45D", fontWeight: 600 }}>
                      <Edit2 style={{ width: 12, height: 12 }} /> {editName ? "Cancel" : "Edit"}
                    </button>
                  </div>
                  <div style={{ padding: "24px" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                      <div>
                        <p style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#888", margin: "0 0 6px" }}>Full Name</p>
                        {editName
                          ? <input value={displayName} onChange={e => setDisplayName(e.target.value)} style={{ width: "100%", padding: "10px 12px", border: "1px solid #e0e0e0", fontSize: "14px", color: "#1a1a1a", boxSizing: "border-box" }} />
                          : <p style={{ fontSize: "14px", color: "#1a1a1a", margin: 0, fontWeight: 500 }}>{displayName}</p>
                        }
                      </div>
                      <div>
                        <p style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#888", margin: "0 0 6px" }}>Email</p>
                        <p style={{ fontSize: "14px", color: "#1a1a1a", margin: 0 }}>{user.email}</p>
                      </div>
                      <div>
                        <p style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#888", margin: "0 0 6px" }}>Member Since</p>
                        <p style={{ fontSize: "14px", color: "#1a1a1a", margin: 0 }}>July 2026</p>
                      </div>
                      <div>
                        <p style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#888", margin: "0 0 6px" }}>Location</p>
                        <p style={{ fontSize: "14px", color: "#1a1a1a", margin: 0, display: "flex", alignItems: "center", gap: "6px" }}>
                          <MapPin style={{ width: 13, height: 13, color: "#C8A45D" }} /> East Africa
                        </p>
                      </div>
                    </div>
                    {editName && (
                      <button style={{ marginTop: "20px", background: "#1a1a1a", color: "#fff", padding: "12px 24px", border: "none", cursor: "pointer", fontSize: "11px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }} onClick={() => setEditName(false)}>
                        Save Changes
                      </button>
                    )}
                  </div>
                </div>

                <div style={{ background: "#fff", border: "1px solid #f0f0f0", borderRadius: "8px", overflow: "hidden" }}>
                  <div style={{ padding: "20px 24px", borderBottom: "1px solid #f0f0f0" }}>
                    <h3 style={{ fontSize: "15px", fontWeight: 600, color: "#1a1a1a", margin: 0 }}>Preferences</h3>
                  </div>
                  <div style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "16px" }}>
                    {[
                      { label: "Email me about new arrivals", defaultOn: true },
                      { label: "Notify me about exclusive offers",  defaultOn: true },
                      { label: "Send me beauty tips and tutorials", defaultOn: false },
                      { label: "WhatsApp order updates",           defaultOn: true },
                    ].map(pref => (
                      <PrefToggle key={pref.label} label={pref.label} defaultOn={pref.defaultOn} />
                    ))}
                  </div>
                </div>

                <div style={{ marginTop: "32px", padding: "20px 24px", border: "1px solid #fee2e2", borderRadius: "8px", background: "#fff9f9" }}>
                  <p style={{ fontSize: "14px", fontWeight: 600, color: "#dc2626", margin: "0 0 8px" }}>Danger Zone</p>
                  <p style={{ fontSize: "13px", color: "#888", margin: "0 0 16px" }}>This will sign you out of all devices.</p>
                  <button
                    onClick={() => { logout(); setLocation("/"); }}
                    style={{ background: "#dc2626", color: "#fff", padding: "10px 20px", border: "none", cursor: "pointer", fontSize: "12px", fontWeight: 700, letterSpacing: "0.08em" }}
                  >
                    Sign Out
                  </button>
                </div>
              </div>
            )}

          </motion.div>
        </div>
      </div>
    </div>
  );
}

function PrefToggle({ label, defaultOn }: { label: string; defaultOn: boolean }) {
  const [on, setOn] = useState(defaultOn);
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <span style={{ fontSize: "13px", color: "#555" }}>{label}</span>
      <button
        onClick={() => setOn(v => !v)}
        style={{
          width: 44, height: 24, borderRadius: 12, background: on ? "#C8A45D" : "#e0e0e0",
          border: "none", cursor: "pointer", position: "relative", transition: "background 0.2s", flexShrink: 0,
        }}
      >
        <span style={{
          position: "absolute", top: 3, left: on ? 23 : 3, width: 18, height: 18,
          borderRadius: "50%", background: "#fff", transition: "left 0.2s",
        }} />
      </button>
    </div>
  );
}
