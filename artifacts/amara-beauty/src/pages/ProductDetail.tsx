import { useState, useEffect, useRef, useMemo } from "react";
import { useParams } from "wouter";
import { products, getProductsByCategory, Product } from "../data/products";
import { useCart } from "../contexts/CartContext";
import { useWishlist } from "../contexts/WishlistContext";
import { Heart, Star, ChevronDown, ChevronUp, RotateCcw, ZoomIn, X, ChevronLeft, ChevronRight, Truck } from "lucide-react";
import ProductCard from "../components/ProductCard";
import { useToast } from "@/hooks/use-toast";
import { useTrackAndGetRecentlyViewed } from "../hooks/useRecentlyViewed";
import { useLanguage } from "../contexts/LanguageContext";

type Tab = "description" | "howToUse" | "ingredients" | "benefits" | "fragrance" | "shipping" | "reviews";

const GALLERY_LABELS = ["Bottle", "Angle", "Close-up", "Lifestyle", "Packaging"];

const ROUTINE_MAP: Record<string, string[]> = {
  Foundation:    ["Primer", "Powder", "Setting Spray"],
  "Skin Tint":   ["Primer", "Powder", "Setting Spray"],
  Concealer:     ["Primer", "Powder", "Foundation"],
  Lipstick:      ["Lip Liner", "Blush", "Highlighter"],
  "Lip Gloss":   ["Lip Liner", "Blush", "Highlighter"],
  "Lip Oil":     ["Lip Liner", "Blush", "Highlighter"],
  Blush:         ["Highlighter", "Bronzer", "Setting Spray"],
  Highlighter:   ["Blush", "Bronzer", "Foundation"],
  Cleanser:      ["Serum", "Moisturiser", "SPF"],
  Serum:         ["Cleanser", "Moisturiser", "SPF"],
  Moisturiser:   ["Cleanser", "Serum", "SPF"],
  SPF:           ["Serum", "Moisturiser", "Cleanser"],
  "Face Mask":   ["Cleanser", "Serum", "Moisturiser"],
  Essence:       ["Serum", "Moisturiser", "SPF"],
  Toner:         ["Serum", "Moisturiser", "Cleanser"],
  "Eye Cream":   ["Serum", "Moisturiser", "SPF"],
};

const PDP_REVIEWERS = [
  { name: "Amina M.",  country: "Somaliland" },
  { name: "Fatima A.", country: "Somalia"    },
  { name: "Layla K.",  country: "Kenya"      },
  { name: "Sara H.",   country: "Sweden"     },
  { name: "Hibo O.",   country: "Somaliland" },
  { name: "Nasra I.",  country: "Somalia"    },
];

const PDP_REVIEW_TEXTS: Record<string, string[]> = {
  Makeup: [
    "Absolutely love this! The finish is flawless and it stays put all day without feeling heavy on my skin.",
    "I've tried many products but this one stands out. Blends beautifully and looks completely natural.",
    "The glow it gives is stunning — my complexion looks so much more radiant. Already repurchased twice.",
  ],
  Skincare: [
    "My skin has never felt so hydrated. I wake up glowing every morning. Already on my third bottle.",
    "Noticed a visible difference in just two weeks. My complexion is more even and feels so plump.",
    "Gentle yet genuinely effective — no irritation at all, even on my sensitive skin.",
  ],
  Perfume: [
    "The scent is absolutely divine. I get compliments everywhere I go — people always ask what I'm wearing.",
    "Long-lasting and sophisticated. A true luxury fragrance that's worth every cent.",
    "My new signature scent. Perfectly balanced — fresh to start, warm and inviting after an hour.",
  ],
  default: [
    "Really impressed with the quality. Arrived quickly and works exactly as described.",
    "Wonderful product — great packaging and even better performance. Will definitely repurchase.",
    "Excellent quality and great value. Very happy with my purchase.",
  ],
};

export default function ProductDetail() {
  const { id } = useParams();
  const { t } = useLanguage();
  const product = products.find((p) => p.id === id);
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { toast } = useToast();

  const [quantity, setQuantity] = useState(1);
  const [selectedShade, setSelectedShade] = useState(product?.shades?.[0] ?? "");
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [openTab, setOpenTab] = useState<Tab>("description");
  const [zoomOpen, setZoomOpen] = useState(false);
  const [notifyModalOpen, setNotifyModalOpen] = useState(false);
  const [notifyEmail, setNotifyEmail] = useState("");
  const [notifyPhone, setNotifyPhone] = useState("");
  const [notifyMethod, setNotifyMethod] = useState<"email" | "whatsapp">("email");
  const [notifySuccess, setNotifySuccess] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const [selectedSize, setSelectedSize] = useState<{ ml: number; price: number } | null>(
    product?.sizes?.[1] ?? product?.sizes?.[0] ?? null
  );

  // Reset shade + image index + size whenever the product changes (router reuses this component)
  useEffect(() => {
    setSelectedShade(product?.shades?.[0] ?? "");
    setSelectedImageIndex(0);
    setSelectedSize(product?.sizes?.[1] ?? product?.sizes?.[0] ?? null);
  }, [product?.id]);

  // Dynamic SEO — title, meta description, Open Graph, canonical, Schema.org
  useEffect(() => {
    if (!product) return;

    const title = `${product.name} — ${product.brand} | Amara Beauty`;
    const desc = `${product.description?.slice(0, 155) ?? `${product.name} by ${product.brand}`}`;
    const imgUrl = product.image.startsWith("/") ? `${window.location.origin}${product.image}` : product.image;
    const canonical = `${window.location.origin}/product/${product.id}`;

    document.title = title;

    const setMeta = (selector: string, attr: string, value: string) => {
      let el = document.querySelector(selector) as HTMLMetaElement | null;
      if (!el) { el = document.createElement("meta"); document.head.appendChild(el); }
      el.setAttribute(attr, value);
    };

    setMeta('meta[name="description"]',           "content", desc);
    setMeta('meta[property="og:title"]',           "property", "og:title");
    (document.querySelector('meta[property="og:title"]') as HTMLMetaElement | null)?.setAttribute("content", title);
    setMeta('meta[property="og:description"]',     "property", "og:description");
    (document.querySelector('meta[property="og:description"]') as HTMLMetaElement | null)?.setAttribute("content", desc);
    setMeta('meta[property="og:image"]',           "property", "og:image");
    (document.querySelector('meta[property="og:image"]') as HTMLMetaElement | null)?.setAttribute("content", imgUrl);
    setMeta('meta[property="og:type"]',            "property", "og:type");
    (document.querySelector('meta[property="og:type"]') as HTMLMetaElement | null)?.setAttribute("content", "product");

    let canonical_el = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical_el) { canonical_el = document.createElement("link"); canonical_el.setAttribute("rel", "canonical"); document.head.appendChild(canonical_el); }
    canonical_el.setAttribute("href", canonical);

    const schemaId = "pdp-schema-org";
    let schema = document.getElementById(schemaId);
    if (!schema) { schema = document.createElement("script"); schema.id = schemaId; (schema as HTMLScriptElement).type = "application/ld+json"; document.head.appendChild(schema); }
    schema.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Product",
      name: product.name,
      description: product.description ?? "",
      image: imgUrl,
      brand: { "@type": "Brand", name: product.brand },
      offers: {
        "@type": "Offer",
        price: product.price.toFixed(2),
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
        url: canonical,
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: product.rating,
        reviewCount: product.reviews ?? 0,
      },
    });

    return () => {
      document.title = "Amara Beauty — Luxury Korean Skincare & Makeup for East Africa";
      (document.querySelector('meta[property="og:type"]') as HTMLMetaElement | null)?.setAttribute("content", "website");
      const s = document.getElementById(schemaId);
      if (s) s.remove();
      const c = document.querySelector('link[rel="canonical"]');
      if (c) c.remove();
    };
  }, [product?.id]);

  // Recently viewed — tracked on mount, fetched excluding current product
  const recentlyViewed = useTrackAndGetRecentlyViewed(product?.id).slice(0, 4);

  // Deterministic social proof derived from product.id char codes (stable across renders)
  const idCharSum = useMemo(
    () => (product?.id ?? "").split("").reduce((acc, c) => acc + c.charCodeAt(0), 0),
    [product?.id]
  );
  const stockCount  = (idCharSum % 16) + 3;   // 3–18
  const viewerCount = (idCharSum % 75) + 12;  // 12–86
  const outOfStock  = idCharSum % 11 === 3;   // ~9% of products

  // "Complete the Routine" recommendations
  const routineProducts = useMemo((): Product[] => {
    if (!product) return [];
    if (product.category === "Perfume") {
      return products.filter(p => p.id !== product.id && p.category === "Body Care").slice(0, 4);
    }
    const subcats = ROUTINE_MAP[product.subcategory ?? ""] ?? [];
    if (!subcats.length) return [];
    return products.filter(p => p.id !== product.id && subcats.includes(p.subcategory ?? "")).slice(0, 4);
  }, [product?.id]);

  // Sample review cards — deterministic per product
  const sampleReviews = [0, 1, 2].map((i) => {
    const texts = PDP_REVIEW_TEXTS[product?.category ?? ""] ?? PDP_REVIEW_TEXTS.default;
    return {
      reviewer: PDP_REVIEWERS[(idCharSum + i) % PDP_REVIEWERS.length],
      text: texts[i % texts.length],
      stars: i === 2 ? Math.max(4, Math.round(product?.rating ?? 5)) : 5,
      daysAgo: [3, 14, 31][i] + (idCharSum % 7),
    };
  });

  if (!product) {
    return (
      <div style={{ paddingTop: "160px", textAlign: "center", color: "#666", fontSize: "18px" }}>
        Product not found.
      </div>
    );
  }

  const gallery: string[] = (() => {
    if (product.shadeImages && selectedShade && product.shadeImages[selectedShade]) {
      return product.shadeImages[selectedShade];
    }
    return product.images && product.images.length > 0 ? product.images : [product.image];
  })();

  const relatedProducts = getProductsByCategory(product.category)
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast({
      title: "Added to Basket",
      description: `${quantity}x ${product.name} added.`,
      className: "bg-card text-foreground border-border",
    });
  };

  const handleShadeSelect = (shade: string) => {
    setSelectedShade(shade);
    setSelectedImageIndex(0);
  };

  const shadeDesc = product.shadeDescriptions?.[selectedShade];
  const shadeCount = product.shades?.length ?? 0;

  const hasFragranceData = !!(product.topNotes || product.heartNotes || product.baseNotes);

  const tabs: { key: Tab; label: string; content?: string; listContent?: string[] }[] = [
    { key: "description", label: t("details"),       content: product.description },
    { key: "howToUse",    label: t("howToUse"),      content: product.howToUse },
    ...(hasFragranceData ? [{ key: "fragrance" as Tab, label: t("fragranceNotes") }] : []),
    { key: "ingredients", label: t("ingredients"),   content: product.ingredients },
    { key: "benefits",    label: t("benefits"),      listContent: product.benefits },
    { key: "shipping",    label: t("shipping"),      content: product.shippingInfo },
    { key: "reviews",     label: `${t("reviews")} (${product.reviews})` },
  ];

  // Escape key closes zoom
  useEffect(() => {
    if (!zoomOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setZoomOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [zoomOpen]);

  return (
    <div style={{ background: "#fff", minHeight: "100vh" }}>

      {/* ── Zoom Overlay ─────────────────────────────────────────── */}
      {zoomOpen && (
        <div
          onClick={() => setZoomOpen(false)}
          style={{
            position: "fixed", inset: 0, zIndex: 1000,
            background: "rgba(0,0,0,0.92)",
            display: "flex", alignItems: "center", justifyContent: "center",
            cursor: "zoom-out",
          }}
        >
          {/* Close */}
          <button
            onClick={() => setZoomOpen(false)}
            style={{
              position: "absolute", top: "20px", right: "20px",
              background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)",
              width: "44px", height: "44px", borderRadius: "50%",
              color: "#fff", cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}
          >
            <X style={{ width: "18px", height: "18px" }} />
          </button>

          {/* Prev */}
          {gallery.length > 1 && (
            <button
              onClick={(e) => { e.stopPropagation(); setSelectedImageIndex(i => Math.max(i - 1, 0)); }}
              disabled={selectedImageIndex === 0}
              style={{
                position: "absolute", left: "20px", top: "50%", transform: "translateY(-50%)",
                width: "44px", height: "44px", borderRadius: "50%",
                background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)",
                color: "#fff", cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center",
                opacity: selectedImageIndex === 0 ? 0.3 : 1,
              }}
            >
              <ChevronLeft style={{ width: "20px", height: "20px" }} />
            </button>
          )}

          {/* Image */}
          <img
            src={gallery[selectedImageIndex]}
            alt={product.name}
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: "90vw", maxHeight: "90vh",
              objectFit: "contain",
              cursor: "default",
            }}
            onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
          />

          {/* Next */}
          {gallery.length > 1 && (
            <button
              onClick={(e) => { e.stopPropagation(); setSelectedImageIndex(i => Math.min(i + 1, gallery.length - 1)); }}
              disabled={selectedImageIndex === gallery.length - 1}
              style={{
                position: "absolute", right: "20px", top: "50%", transform: "translateY(-50%)",
                width: "44px", height: "44px", borderRadius: "50%",
                background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)",
                color: "#fff", cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center",
                opacity: selectedImageIndex === gallery.length - 1 ? 0.3 : 1,
              }}
            >
              <ChevronRight style={{ width: "20px", height: "20px" }} />
            </button>
          )}

          {/* Counter */}
          <p style={{
            position: "absolute", bottom: "20px", left: "50%", transform: "translateX(-50%)",
            fontSize: "12px", color: "rgba(255,255,255,0.6)", margin: 0, letterSpacing: "0.1em",
          }}>
            {selectedImageIndex + 1} / {gallery.length}
          </p>
        </div>
      )}

      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "90px 20px 60px" }}>

        {/* ── Breadcrumb — dynamic from product data ── */}
        <nav style={{ fontSize: "12px", color: "#888", marginBottom: "20px", display: "flex", gap: "5px", alignItems: "center" }}>
          <a href="/" style={{ color: "#888", textDecoration: "none" }}>Home</a>
          <span>/</span>
          <a
            href={`/shop?category=${encodeURIComponent(product.category)}`}
            style={{ color: "#888", textDecoration: "none" }}
          >
            {product.category}
          </a>
          <span>/</span>
          <a
            href={`/shop?category=${encodeURIComponent(product.category)}&subcategory=${encodeURIComponent(product.subcategory ?? "")}`}
            style={{ color: "#888", textDecoration: "none" }}
          >
            {product.subcategory}
          </a>
        </nav>

        {/* ── Main 2-col grid ──────────────────────────────── */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "56px", alignItems: "start" }}>

          {/* LEFT — Gallery */}
          <div style={{ display: "flex", gap: "10px" }}>

            {/* Thumbnail strip */}
            {gallery.length > 1 && (
              <div style={{ display: "flex", flexDirection: "column", gap: "6px", width: "68px", flexShrink: 0 }}>
                {gallery.map((src, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImageIndex(i)}
                    title={GALLERY_LABELS[i] ?? `View ${i + 1}`}
                    style={{
                      width: "68px",
                      height: "68px",
                      padding: 0,
                      background: "#f8f8f8",
                      cursor: "pointer",
                      overflow: "hidden",
                      border: selectedImageIndex === i ? "2px solid #1a1a1a" : "1px solid #e0e0e0",
                      transition: "border-color 0.12s",
                      flexShrink: 0,
                      display: "block",
                      position: "relative",
                    }}
                  >
                    <img
                      src={src}
                      alt={GALLERY_LABELS[i] ?? `View ${i + 1}`}
                      style={{ width: "100%", height: "100%", objectFit: "contain", display: "block", padding: "4px" }}
                      onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Hero image */}
            <div style={{
              flex: 1,
              aspectRatio: "4/5",
              background: "#f8f8f8",
              overflow: "hidden",
              position: "relative",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "zoom-in",
            }}
              onClick={() => setZoomOpen(true)}
              onTouchStart={(e) => { touchStartX.current = e.touches[0].clientX; }}
              onTouchEnd={(e) => {
                if (touchStartX.current === null) return;
                const dx = e.changedTouches[0].clientX - touchStartX.current;
                touchStartX.current = null;
                if (Math.abs(dx) < 40) return;
                if (dx < 0) setSelectedImageIndex(i => Math.min(i + 1, gallery.length - 1));
                else setSelectedImageIndex(i => Math.max(i - 1, 0));
              }}
            >
              <img
                src={gallery[selectedImageIndex]}
                alt={product.name}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                  display: "block",
                  padding: "12px",
                  transition: "transform 0.2s ease",
                }}
                onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
              />

              {/* Zoom hint */}
              <div style={{
                position: "absolute", top: "10px", left: "10px",
                width: "32px", height: "32px",
                background: "rgba(255,255,255,0.9)",
                border: "1px solid #e0e0e0", borderRadius: "50%",
                display: "flex", alignItems: "center", justifyContent: "center",
                pointerEvents: "none",
              }}>
                <ZoomIn style={{ width: "14px", height: "14px", color: "#555" }} />
              </div>

              {/* Wishlist button */}
              <button
                onClick={(e) => { e.stopPropagation(); toggleWishlist(product); }}
                style={{
                  position: "absolute", top: "10px", right: "10px",
                  width: "38px", height: "38px",
                  background: "#fff", border: "none",
                  borderRadius: "50%", cursor: "pointer",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  boxShadow: "0 1px 4px rgba(0,0,0,0.12)",
                }}
              >
                <Heart style={{
                  width: "16px", height: "16px",
                  fill: isInWishlist(product.id) ? "#e63946" : "none",
                  color: isInWishlist(product.id) ? "#e63946" : "#333",
                }} />
              </button>

              {/* Prev/Next arrows (when multiple images) */}
              {gallery.length > 1 && (
                <>
                  <button
                    onClick={(e) => { e.stopPropagation(); setSelectedImageIndex(i => Math.max(i - 1, 0)); }}
                    disabled={selectedImageIndex === 0}
                    style={{
                      position: "absolute", left: "8px", top: "50%", transform: "translateY(-50%)",
                      width: "32px", height: "32px", borderRadius: "50%",
                      background: "rgba(255,255,255,0.9)", border: "1px solid #e0e0e0",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      cursor: selectedImageIndex === 0 ? "default" : "pointer",
                      opacity: selectedImageIndex === 0 ? 0.3 : 1,
                    }}
                  >
                    <ChevronLeft style={{ width: "14px", height: "14px" }} />
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); setSelectedImageIndex(i => Math.min(i + 1, gallery.length - 1)); }}
                    disabled={selectedImageIndex === gallery.length - 1}
                    style={{
                      position: "absolute", right: "8px", top: "50%", transform: "translateY(-50%)",
                      width: "32px", height: "32px", borderRadius: "50%",
                      background: "rgba(255,255,255,0.9)", border: "1px solid #e0e0e0",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      cursor: selectedImageIndex === gallery.length - 1 ? "default" : "pointer",
                      opacity: selectedImageIndex === gallery.length - 1 ? 0.3 : 1,
                    }}
                  >
                    <ChevronRight style={{ width: "14px", height: "14px" }} />
                  </button>
                </>
              )}

              {/* Image label + counter */}
              {gallery.length > 1 && (
                <span style={{
                  position: "absolute", bottom: "10px", left: "10px",
                  fontSize: "10px", fontWeight: 600, letterSpacing: "0.06em",
                  textTransform: "uppercase", color: "#888",
                  background: "rgba(255,255,255,0.85)",
                  padding: "3px 8px", backdropFilter: "blur(4px)",
                  pointerEvents: "none",
                }}>
                  {GALLERY_LABELS[selectedImageIndex] ?? `${selectedImageIndex + 1}`} · {selectedImageIndex + 1}/{gallery.length}
                </span>
              )}
            </div>
          </div>

          {/* RIGHT — Product info */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>

            {/* Brand */}
            <p style={{
              fontSize: "13px", fontWeight: 700,
              letterSpacing: "0.08em", textTransform: "uppercase",
              color: "#1a1a1a", margin: 0,
            }}>
              {product.brand}
            </p>

            {/* Product name */}
            <h1 style={{
              fontSize: "24px", fontWeight: 400, lineHeight: 1.25,
              color: "#1a1a1a", margin: 0,
              fontFamily: "inherit",
            }}>
              {product.name}
            </h1>

            {/* Rating row */}
            <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
              <div style={{ display: "flex", gap: "2px" }}>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} style={{
                    width: "14px", height: "14px",
                    fill: i < Math.floor(product.rating) ? "#c9a84c"
                         : i < product.rating ? "#c9a84c"
                         : "#e0e0e0",
                    color: i < product.rating ? "#c9a84c" : "#e0e0e0",
                  }} />
                ))}
              </div>
              <span style={{ fontSize: "13px", fontWeight: 600, color: "#1a1a1a" }}>{product.rating}</span>
              <span style={{ fontSize: "13px", color: "#888" }}>{product.reviews}</span>
              <span style={{ color: "#ddd" }}>|</span>
              <span style={{ fontSize: "13px", color: "#555" }}>Ask a question</span>
            </div>

            {/* Price */}
            <div>
              <p style={{ fontSize: "20px", fontWeight: 700, color: "#1a1a1a", margin: "0 0 2px 0" }}>
                ${(selectedSize?.price ?? product.price).toFixed(2)}
              </p>
              <p style={{ fontSize: "12px", color: "#888", margin: 0 }}>Price includes VAT</p>
            </div>

            {/* Stock + Social Proof */}
            <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
              <p style={{ fontSize: "12px", fontWeight: 600, color: "#c0392b", margin: 0 }}>
                🔥 Only {stockCount} left in stock
              </p>
              <p style={{ fontSize: "12px", color: "#888", margin: 0 }}>
                👁 {viewerCount} people viewed this today
              </p>
            </div>

            {/* ── Shade Selector ── */}
            {product.shades && product.shades.length > 0 && (
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>

                {/* "Color: [shade] — [descriptor]" */}
                <p style={{ fontSize: "13px", color: "#1a1a1a", margin: 0 }}>
                  <span style={{ fontWeight: 400 }}>Color: </span>
                  <span style={{ fontWeight: 600 }}>
                    {selectedShade}{shadeDesc ? ` — ${shadeDesc}` : ""}
                  </span>
                </p>

                {/* Shade count — curated copy */}
                <p style={{ fontSize: "12px", color: "#888", margin: 0 }}>
                  {shadeCount} curated shade{shadeCount !== 1 ? "s" : ""} available
                </p>

                {/* Shade circles */}
                <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
                  {product.shades.map((shade) => {
                    const hex = product.shadeColors?.[shade] ?? "#ccc";
                    const isSelected = selectedShade === shade;
                    const desc = product.shadeDescriptions?.[shade];
                    return (
                      <button
                        key={shade}
                        title={desc ? `${shade} — ${desc}` : shade}
                        onClick={() => handleShadeSelect(shade)}
                        style={{
                          display: "flex", flexDirection: "column",
                          alignItems: "center", gap: "5px",
                          background: "none", border: "none",
                          cursor: "pointer", padding: 0,
                        }}
                      >
                        <span style={{
                          display: "block",
                          width: "40px", height: "40px",
                          borderRadius: "50%",
                          background: hex,
                          boxShadow: isSelected
                            ? "0 0 0 2px #fff, 0 0 0 3.5px #1a1a1a"
                            : "0 0 0 1px #ddd",
                          transform: isSelected ? "scale(1.06)" : "scale(1)",
                          transition: "box-shadow 0.15s, transform 0.15s",
                        }} />
                        <span style={{
                          fontSize: "10px",
                          color: isSelected ? "#1a1a1a" : "#888",
                          fontWeight: isSelected ? 600 : 400,
                          textAlign: "center",
                          maxWidth: "52px",
                          lineHeight: 1.2,
                        }}>
                          {shade}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Size selector — Perfume */}
            {product.sizes && product.sizes.length > 0 && (
              <div style={{ marginTop: "8px" }}>
                <p style={{ fontSize: "13px", fontWeight: 600, color: "#1a1a1a", margin: "0 0 10px 0", letterSpacing: "0.04em" }}>
                  SIZE: <span style={{ color: "#555", fontWeight: 400 }}>{selectedSize ? `${selectedSize.ml} ml` : "Select"}</span>
                </p>
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  {product.sizes.map((size) => {
                    const active = selectedSize?.ml === size.ml;
                    return (
                      <button
                        key={size.ml}
                        onClick={() => setSelectedSize(size)}
                        style={{
                          padding: "9px 16px",
                          border: `1.5px solid ${active ? "#1a1a1a" : "#ccc"}`,
                          background: active ? "#1a1a1a" : "#fff",
                          color: active ? "#fff" : "#333",
                          fontSize: "13px", fontWeight: 600,
                          cursor: "pointer", borderRadius: "2px",
                          transition: "all 0.15s",
                          display: "flex", flexDirection: "column", alignItems: "center", gap: "2px",
                        }}
                      >
                        <span>{size.ml} ml</span>
                        <span style={{ fontSize: "11px", fontWeight: 400, opacity: 0.8 }}>${size.price}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Quantity + Add to basket */}
            <div style={{ display: "flex", gap: "10px", alignItems: "stretch", marginTop: "4px" }}>
              <div style={{
                position: "relative", display: "flex", alignItems: "center",
                border: "1px solid #ccc", height: "48px", flexShrink: 0,
              }}>
                <select
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  style={{
                    appearance: "none", WebkitAppearance: "none",
                    background: "none", border: "none",
                    padding: "0 32px 0 14px", height: "100%",
                    fontSize: "14px", color: "#1a1a1a",
                    cursor: "pointer", outline: "none", minWidth: "70px",
                  }}
                >
                  {[1,2,3,4,5,6].map((n) => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
                <ChevronDown style={{
                  position: "absolute", right: "8px", top: "50%",
                  transform: "translateY(-50%)",
                  width: "14px", height: "14px", color: "#555",
                  pointerEvents: "none",
                }} />
              </div>

              {outOfStock ? (
                <button
                  onClick={() => { setNotifyModalOpen(true); setNotifySuccess(false); }}
                  style={{
                    flex: 1, height: "48px",
                    background: "#f5f5f5", color: "#555",
                    border: "1.5px solid #ccc", fontSize: "13px",
                    fontWeight: 700, letterSpacing: "0.06em",
                    textTransform: "uppercase", cursor: "pointer",
                    transition: "background 0.15s",
                    display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
                  }}
                >
                  🔔 Notify Me When Back
                </button>
              ) : (
                <button
                  onClick={handleAddToCart}
                  style={{
                    flex: 1, height: "48px",
                    background: "#1a1a1a", color: "#fff",
                    border: "none", fontSize: "13px",
                    fontWeight: 700, letterSpacing: "0.06em",
                    textTransform: "uppercase", cursor: "pointer",
                    transition: "background 0.15s",
                  }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "#333"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "#1a1a1a"; }}
                >
                  {t("addToBasket")}
                </button>
              )}
            </div>

            {/* Online only + Free returns */}
            <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginTop: "2px" }}>
              <p style={{ fontSize: "12px", color: "#1a1a1a", margin: 0, fontWeight: 500 }}>
                {t("onlineOnly")}
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <RotateCcw style={{ width: "13px", height: "13px", color: "#555" }} />
                <p style={{ fontSize: "12px", color: "#555", margin: 0 }}>
                  {t("freeReturns")}{" "}
                  <span style={{ textDecoration: "underline", cursor: "pointer" }}>{t("seeDetails")}</span>
                </p>
              </div>
            </div>

            {/* Delivery Estimate */}
            <div style={{ padding: "14px 16px", background: "#f8f8f8", borderRadius: "4px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "7px", marginBottom: "10px" }}>
                <Truck style={{ width: "14px", height: "14px", color: "#555", flexShrink: 0 }} />
                <span style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.07em", color: "#1a1a1a", textTransform: "uppercase" }}>
                  Delivery Estimate
                </span>
              </div>
              {[
                { city: "Hargeisa",  time: "2–4 business days" },
                { city: "Mogadishu", time: "3–5 business days" },
                { city: "Sweden",    time: "5–8 business days" },
              ].map(({ city, time }) => (
                <div key={city} style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", marginBottom: "4px" }}>
                  <span style={{ color: "#555" }}>{city}</span>
                  <span style={{ color: "#1a1a1a", fontWeight: 500 }}>{time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Accordion Tabs ───────────────────────────────── */}
        <div style={{ marginTop: "56px", borderTop: "1px solid #e5e5e5" }}>
          {tabs.map(({ key, label, content, listContent }) => {
            const isOpen = openTab === key;
            const hasContent = key === "reviews" || (key === "fragrance" && hasFragranceData) || !!content || (listContent && listContent.length > 0);
            if (!hasContent) return null;
            return (
              <div key={key} style={{ borderBottom: "1px solid #e5e5e5" }}>
                <button
                  onClick={() => setOpenTab(isOpen ? "description" : key)}
                  style={{
                    width: "100%", display: "flex",
                    justifyContent: "space-between", alignItems: "center",
                    padding: "16px 0", background: "none", border: "none",
                    cursor: "pointer", fontSize: "14px", fontWeight: 600,
                    color: "#1a1a1a", textAlign: "left",
                  }}
                >
                  {label}
                  {isOpen
                    ? <ChevronUp style={{ width: "15px", height: "15px", flexShrink: 0 }} />
                    : <ChevronDown style={{ width: "15px", height: "15px", flexShrink: 0 }} />}
                </button>
                {isOpen && (
                  <div style={{ paddingBottom: "18px" }}>
                    {key === "reviews" ? (
                      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                        {/* Aggregate score */}
                        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                          <div style={{ display: "flex", gap: "3px" }}>
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} style={{
                                width: "16px", height: "16px",
                                fill: i < Math.round(product.rating) ? "#c9a84c" : "#e0e0e0",
                                color: i < Math.round(product.rating) ? "#c9a84c" : "#e0e0e0",
                              }} />
                            ))}
                          </div>
                          <span style={{ fontSize: "15px", fontWeight: 700, color: "#1a1a1a" }}>{product.rating} / 5</span>
                          <span style={{ fontSize: "13px", color: "#888" }}>Based on {product.reviews?.toLocaleString()} reviews</span>
                        </div>
                        {/* Sample review cards */}
                        {sampleReviews.map((review, idx) => (
                          <div key={idx} style={{
                            padding: "16px",
                            border: "1px solid #f0f0f0",
                            borderRadius: "6px",
                            background: "#fafafa",
                          }}>
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "8px" }}>
                              <div>
                                <div style={{ display: "flex", gap: "2px", marginBottom: "4px" }}>
                                  {[...Array(5)].map((_, i) => (
                                    <Star key={i} style={{
                                      width: "12px", height: "12px",
                                      fill: i < review.stars ? "#c9a84c" : "#e0e0e0",
                                      color: i < review.stars ? "#c9a84c" : "#e0e0e0",
                                    }} />
                                  ))}
                                </div>
                                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                                  <span style={{ fontSize: "13px", fontWeight: 600, color: "#1a1a1a" }}>{review.reviewer.name}</span>
                                  <span style={{ fontSize: "11px", color: "#888", padding: "2px 7px", background: "#f0f0f0", borderRadius: "10px" }}>
                                    {review.reviewer.country}
                                  </span>
                                  <span style={{ fontSize: "11px", color: "#aaa", padding: "2px 7px", background: "#f5f5f5", borderRadius: "10px" }}>
                                    ✓ Verified
                                  </span>
                                </div>
                              </div>
                              <span style={{ fontSize: "11px", color: "#bbb", flexShrink: 0 }}>{review.daysAgo}d ago</span>
                            </div>
                            <p style={{ fontSize: "13px", color: "#555", lineHeight: 1.65, margin: 0 }}>{review.text}</p>
                          </div>
                        ))}
                      </div>
                    ) : key === "fragrance" ? (
                      <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                        {/* Notes Pyramid */}
                        {(product.topNotes || product.heartNotes || product.baseNotes) && (
                          <div>
                            <p style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.08em", color: "#888", margin: "0 0 16px 0", textTransform: "uppercase" }}>Fragrance Pyramid</p>
                            <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
                              {[
                                { label: "Top Notes", notes: product.topNotes, bg: "#F8F4E8", accent: "#C9A84C", icon: "▲" },
                                { label: "Heart Notes", notes: product.heartNotes, bg: "#F4F0E8", accent: "#A08030", icon: "●" },
                                { label: "Base Notes", notes: product.baseNotes, bg: "#EEE8DC", accent: "#7A5820", icon: "▼" },
                              ].map(({ label, notes, bg, accent, icon }) => notes && notes.length > 0 && (
                                <div key={label} style={{ background: bg, padding: "14px 18px", borderBottom: "1px solid rgba(0,0,0,0.06)" }}>
                                  <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
                                    <span style={{ color: accent, fontSize: "10px" }}>{icon}</span>
                                    <span style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.08em", color: accent, textTransform: "uppercase" }}>{label}</span>
                                  </div>
                                  <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                                    {notes.map(n => (
                                      <span key={n} style={{ fontSize: "12px", color: "#555", background: "rgba(255,255,255,0.7)", padding: "3px 10px", borderRadius: "20px" }}>{n}</span>
                                    ))}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                        {/* Fragrance Profile Grid */}
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "1px", background: "#e5e5e5" }}>
                          {[
                            { label: "Family",    value: product.fragranceFamily },
                            { label: "Gender",    value: product.gender },
                            { label: "Longevity", value: product.longevity },
                            { label: "Sillage",   value: product.sillage },
                          ].filter(r => r.value).map(({ label, value }) => (
                            <div key={label} style={{ background: "#fff", padding: "14px 18px" }}>
                              <p style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.08em", color: "#888", margin: "0 0 4px 0", textTransform: "uppercase" }}>{label}</p>
                              <p style={{ fontSize: "14px", color: "#1a1a1a", margin: 0, fontWeight: 500 }}>{value}</p>
                            </div>
                          ))}
                        </div>
                        {/* Occasion + Season tags */}
                        {(product.occasion || product.season) && (
                          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                            {product.occasion && (
                              <div>
                                <p style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.08em", color: "#888", margin: "0 0 8px 0", textTransform: "uppercase" }}>Occasion</p>
                                <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                                  {product.occasion.map(o => <span key={o} style={{ fontSize: "12px", color: "#555", border: "1px solid #e5e5e5", padding: "4px 12px", borderRadius: "20px" }}>{o}</span>)}
                                </div>
                              </div>
                            )}
                            {product.season && (
                              <div>
                                <p style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.08em", color: "#888", margin: "0 0 8px 0", textTransform: "uppercase" }}>Best Season</p>
                                <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                                  {product.season.map(s => <span key={s} style={{ fontSize: "12px", color: "#555", border: "1px solid #e5e5e5", padding: "4px 12px", borderRadius: "20px" }}>{s}</span>)}
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    ) : key === "benefits" && listContent && listContent.length > 0 ? (
                      <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: "10px" }}>
                        {listContent.map((benefit, i) => (
                          <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: "10px", fontSize: "14px", color: "#555", lineHeight: 1.6 }}>
                            <span style={{
                              flexShrink: 0, marginTop: "5px",
                              width: "6px", height: "6px", borderRadius: "50%",
                              background: "#c9a84c", display: "inline-block",
                            }} />
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p style={{ fontSize: "14px", lineHeight: 1.75, color: "#555", margin: 0 }}>{content}</p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* ── Related Products ────────────────────────────── */}
        {relatedProducts.length > 0 && (
          <div style={{ marginTop: "80px", paddingTop: "56px", borderTop: "1px solid #e5e5e5" }}>
            <h2 style={{
              fontSize: "20px", fontWeight: 400, color: "#1a1a1a",
              marginBottom: "28px", textAlign: "center", letterSpacing: "0.02em",
            }}>
              You May Also Like
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}

        {/* ── Complete the Routine ─────────────────────────── */}
        {routineProducts.length > 0 && (() => {
          const bundleItems = [product, ...routineProducts];
          const bundleOriginalTotal = bundleItems.reduce((s, p) => s + p.price, 0);
          const discountPct = bundleItems.length >= 4 ? 15 : bundleItems.length >= 3 ? 10 : 0;
          const discountAmt = (bundleOriginalTotal * discountPct) / 100;
          const bundleFinal = bundleOriginalTotal - discountAmt;

          return (
            <div style={{ marginTop: "80px", paddingTop: "56px", borderTop: "1px solid #e5e5e5" }}>
              <h2 style={{
                fontSize: "20px", fontWeight: 400, color: "#1a1a1a",
                marginBottom: "6px", textAlign: "center", letterSpacing: "0.02em",
              }}>
                Complete Your Routine
              </h2>
              <p style={{ fontSize: "13px", color: "#888", textAlign: "center", margin: "0 0 28px 0" }}>
                Pair with these to get the full look
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {routineProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>

              {/* Bundle CTA */}
              <div style={{
                marginTop: "32px", background: "#fafafa",
                border: "1px solid #e8e8e8", borderRadius: "10px",
                padding: "24px 28px",
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "20px" }}>
                  <div>
                    <p style={{ fontSize: "13px", fontWeight: 700, color: "#1a1a1a", margin: "0 0 12px", letterSpacing: "0.04em" }}>
                      Bundle Price — {bundleItems.length} items
                    </p>
                    <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <span style={{ fontSize: "13px", color: "#aaa", textDecoration: "line-through" }}>
                          ${bundleOriginalTotal.toFixed(2)}
                        </span>
                        {discountPct > 0 && (
                          <span style={{ fontSize: "12px", fontWeight: 700, color: "#2d7a4a", background: "#e8f5ee", padding: "2px 8px", borderRadius: "10px" }}>
                            {discountPct}% OFF
                          </span>
                        )}
                      </div>
                      {discountPct > 0 && (
                        <p style={{ fontSize: "13px", color: "#888", margin: 0 }}>
                          You save: ${discountAmt.toFixed(2)}
                        </p>
                      )}
                      <p style={{ fontSize: "22px", fontWeight: 700, color: "#1a1a1a", margin: "4px 0 0", fontFamily: "Georgia, serif" }}>
                        ${bundleFinal.toFixed(2)}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      bundleItems.forEach(p => addToCart(p, 1));
                      toast({
                        title: "Routine added to bag!",
                        description: `${bundleItems.length} products added${discountPct > 0 ? ` with ${discountPct}% bundle discount` : ""}.`,
                        className: "bg-card text-foreground border-border",
                      });
                    }}
                    style={{
                      background: "#1a1a1a", color: "#fff", border: "none",
                      padding: "14px 28px", fontSize: "12px", fontWeight: 700,
                      letterSpacing: "0.08em", textTransform: "uppercase",
                      cursor: "pointer", borderRadius: "2px", flexShrink: 0,
                      alignSelf: "flex-end",
                    }}
                  >
                    Add Full Routine to Bag
                  </button>
                </div>
                {discountPct === 0 && bundleItems.length < 3 && (
                  <p style={{ fontSize: "12px", color: "#aaa", margin: "12px 0 0" }}>
                    💡 Add 1 more item to unlock 10% off · 2 more for 15% off
                  </p>
                )}
              </div>
            </div>
          );
        })()}

        {/* ── Recently Viewed ──────────────────────────────── */}
        {recentlyViewed.length > 0 && (
          <div style={{ marginTop: "80px", paddingTop: "56px", borderTop: "1px solid #e5e5e5" }}>
            <h2 style={{
              fontSize: "20px", fontWeight: 400, color: "#1a1a1a",
              marginBottom: "28px", textAlign: "center", letterSpacing: "0.02em",
            }}>
              Recently Viewed
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {recentlyViewed.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>

    {/* ── Back in Stock Notification Modal ───────────────────── */}
    {notifyModalOpen && (
      <div
        style={{
          position: "fixed", inset: 0, zIndex: 9000,
          background: "rgba(0,0,0,0.55)", display: "flex",
          alignItems: "center", justifyContent: "center", padding: "24px",
        }}
        onClick={() => setNotifyModalOpen(false)}
      >
        <div
          style={{
            background: "#fff", borderRadius: "12px",
            padding: "36px 32px", maxWidth: "440px", width: "100%",
            position: "relative",
          }}
          onClick={e => e.stopPropagation()}
        >
          <button
            onClick={() => setNotifyModalOpen(false)}
            style={{ position: "absolute", top: "14px", right: "16px", background: "none", border: "none", cursor: "pointer", fontSize: "22px", color: "#aaa", lineHeight: 1 }}
          >×</button>

          {notifySuccess ? (
            <div style={{ textAlign: "center", padding: "16px 0" }}>
              <div style={{ fontSize: "48px", marginBottom: "12px" }}>✅</div>
              <h3 style={{ fontFamily: "Georgia, serif", fontSize: "22px", fontWeight: 400, color: "#1a1a1a", margin: "0 0 8px" }}>
                You're on the list!
              </h3>
              <p style={{ fontSize: "14px", color: "#777", margin: "0 0 20px", lineHeight: 1.6 }}>
                We'll notify you as soon as <strong>{product.name}</strong> is back in stock.
              </p>
              <button
                onClick={() => setNotifyModalOpen(false)}
                style={{ background: "#1a1a1a", color: "#fff", border: "none", padding: "12px 28px", fontSize: "12px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", cursor: "pointer", borderRadius: "2px" }}
              >
                Close
              </button>
            </div>
          ) : (
            <>
              <p style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#C8A45D", margin: "0 0 8px" }}>
                Out of Stock
              </p>
              <h3 style={{ fontFamily: "Georgia, serif", fontSize: "22px", fontWeight: 400, color: "#1a1a1a", margin: "0 0 6px" }}>
                Notify Me When Back
              </h3>
              <p style={{ fontSize: "13px", color: "#888", margin: "0 0 24px", lineHeight: 1.5 }}>
                We'll let you know as soon as <strong>{product.name}</strong> is restocked.
              </p>

              {/* Method toggle */}
              <div style={{ display: "flex", gap: "8px", marginBottom: "18px" }}>
                {(["email", "whatsapp"] as const).map(m => (
                  <button
                    key={m}
                    onClick={() => setNotifyMethod(m)}
                    style={{
                      flex: 1, padding: "9px", border: `1.5px solid ${notifyMethod === m ? "#1a1a1a" : "#e0e0e0"}`,
                      background: notifyMethod === m ? "#1a1a1a" : "#fff",
                      color: notifyMethod === m ? "#fff" : "#555",
                      fontSize: "12px", fontWeight: 700, letterSpacing: "0.05em",
                      textTransform: "uppercase", cursor: "pointer", borderRadius: "2px",
                    }}
                  >
                    {m === "email" ? "📧 Email" : "📱 WhatsApp"}
                  </button>
                ))}
              </div>

              {notifyMethod === "email" ? (
                <div style={{ marginBottom: "16px" }}>
                  <label style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase", color: "#555", display: "block", marginBottom: "8px" }}>
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={notifyEmail}
                    onChange={e => setNotifyEmail(e.target.value)}
                    placeholder="your@email.com"
                    style={{ width: "100%", boxSizing: "border-box", border: "1px solid #e0e0e0", borderRadius: "4px", padding: "11px 14px", fontSize: "14px", color: "#1a1a1a", outline: "none" }}
                  />
                </div>
              ) : (
                <div style={{ marginBottom: "16px" }}>
                  <label style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase", color: "#555", display: "block", marginBottom: "8px" }}>
                    WhatsApp Number
                  </label>
                  <input
                    type="tel"
                    value={notifyPhone}
                    onChange={e => setNotifyPhone(e.target.value)}
                    placeholder="+252 65 999 4735"
                    style={{ width: "100%", boxSizing: "border-box", border: "1px solid #e0e0e0", borderRadius: "4px", padding: "11px 14px", fontSize: "14px", color: "#1a1a1a", outline: "none" }}
                  />
                </div>
              )}

              <button
                onClick={() => {
                  const val = notifyMethod === "email" ? notifyEmail : notifyPhone;
                  if (!val.trim()) return;
                  setNotifySuccess(true);
                }}
                style={{
                  width: "100%", background: "#1a1a1a", color: "#fff", border: "none",
                  padding: "14px", fontSize: "12px", fontWeight: 700,
                  letterSpacing: "0.08em", textTransform: "uppercase",
                  cursor: "pointer", borderRadius: "2px",
                }}
              >
                Notify Me
              </button>

              <p style={{ fontSize: "11px", color: "#aaa", textAlign: "center", margin: "12px 0 0" }}>
                We'll only contact you about this product.
              </p>
            </>
          )}
        </div>
      </div>
    )}
    </div>
  );
}
