import { useState, useEffect, useRef, useMemo } from "react";
  import { useParams } from "wouter";
  import { products, getProductsByCategory, Product, ProductSize } from "../data/products";
  import { useCart } from "../contexts/CartContext";
  import { useWishlist } from "../contexts/WishlistContext";
  import { Heart, Star, ChevronDown, ChevronUp, RotateCcw, ZoomIn, X, ChevronLeft, ChevronRight, Truck, Check, Shield } from "lucide-react";
  import ProductCard from "../components/ProductCard";
  import { useToast } from "@/hooks/use-toast";
  import { useTrackAndGetRecentlyViewed } from "../hooks/useRecentlyViewed";
  import { useLanguage } from "../contexts/LanguageContext";
  import { useGetReviews, useSubmitReview } from "@workspace/api-client-react";
  import "./ProductDetail.css";

  type Tab = "description" | "howToUse" | "ingredients" | "benefits" | "fragrance" | "shipping" | "reviews";

  const GALLERY_LABELS = ["Packshot", "Angle", "Texture", "Lineup", "Model", "Before & After", "Lifestyle"];

  const FENTY_SHADE_NAMES: Record<string, { name: string; skinTone: string; undertone: string }> = {
    "#100": { name: "Soft Ivory",     skinTone: "Fair",         undertone: "Neutral" },
    "#110": { name: "Porcelain",      skinTone: "Fair",         undertone: "Warm-Neutral" },
    "#120": { name: "Warm Sand",      skinTone: "Fair-Light",   undertone: "Warm Golden" },
    "#125": { name: "Petal",          skinTone: "Fair-Light",   undertone: "Pink" },
    "#130": { name: "Sand",           skinTone: "Fair-Light",   undertone: "Warm" },
    "#140": { name: "Bisque",         skinTone: "Light",        undertone: "Warm" },
    "#150": { name: "Linen",          skinTone: "Light",        undertone: "Neutral" },
    "#160": { name: "Vanilla",        skinTone: "Light",        undertone: "Neutral" },
    "#170": { name: "Maple",          skinTone: "Light-Medium", undertone: "Neutral" },
    "#175": { name: "Blushed Peach",  skinTone: "Light-Medium", undertone: "Rosy" },
    "#180": { name: "Cashew",         skinTone: "Light-Medium", undertone: "Neutral" },
    "#185": { name: "Hazel",          skinTone: "Light-Medium", undertone: "Neutral" },
    "#190": { name: "Almond",         skinTone: "Light-Medium", undertone: "Neutral" },
    "#200": { name: "Honey Gold",     skinTone: "Light-Medium", undertone: "Warm Golden" },
    "#210": { name: "Toffee",         skinTone: "Light-Medium", undertone: "Neutral" },
    "#220": { name: "Beige",          skinTone: "Light-Medium", undertone: "Neutral" },
    "#225": { name: "Golden Beige",   skinTone: "Light-Medium", undertone: "Warm" },
    "#230": { name: "Caramel",        skinTone: "Medium",       undertone: "Neutral" },
    "#235": { name: "Warm Caramel",   skinTone: "Light-Medium", undertone: "Warm Golden" },
    "#240": { name: "Honey",          skinTone: "Medium",       undertone: "Warm Golden" },
    "#250": { name: "Cinnamon",       skinTone: "Medium",       undertone: "Neutral" },
    "#260": { name: "Nutmeg",         skinTone: "Medium",       undertone: "Neutral" },
    "#265": { name: "Ginger",         skinTone: "Medium",       undertone: "Neutral" },
    "#270": { name: "Spice",          skinTone: "Medium",       undertone: "Neutral" },
    "#280": { name: "Bronze",         skinTone: "Medium-Tan",   undertone: "Neutral" },
    "#290": { name: "Caramel Brown",  skinTone: "Medium-Tan",   undertone: "Neutral" },
    "#295": { name: "Warm Bronze",    skinTone: "Medium-Tan",   undertone: "Neutral" },
    "#300": { name: "Tawny",          skinTone: "Tan",          undertone: "Neutral" },
    "#310": { name: "Golden Tan",     skinTone: "Tan",          undertone: "Warm Golden" },
    "#315": { name: "Cocoa",          skinTone: "Tan",          undertone: "Neutral" },
    "#330": { name: "Dark Cocoa",     skinTone: "Tan-Deep",     undertone: "Neutral" },
    "#335": { name: "Espresso",       skinTone: "Tan-Deep",     undertone: "Neutral" },
    "#345": { name: "Walnut",         skinTone: "Tan-Deep",     undertone: "Neutral" },
    "#350": { name: "Sienna",         skinTone: "Tan-Deep",     undertone: "Neutral" },
    "#360": { name: "Mocha",          skinTone: "Deep",         undertone: "Neutral" },
    "#370": { name: "Warm Mocha",     skinTone: "Deep",         undertone: "Warm" },
    "#385": { name: "Mahogany",       skinTone: "Deep",         undertone: "Neutral" },
    "#390": { name: "Bark",           skinTone: "Deep",         undertone: "Neutral" },
    "#400": { name: "Chestnut",       skinTone: "Deep",         undertone: "Neutral" },
    "#410": { name: "Warm Chestnut",  skinTone: "Deep",         undertone: "Warm" },
    "#420": { name: "Brownie",        skinTone: "Deep",         undertone: "Neutral" },
    "#425": { name: "Midnight",       skinTone: "Deep",         undertone: "Neutral" },
    "#430": { name: "Bittersweet",    skinTone: "Deep",         undertone: "Neutral" },
    "#440": { name: "Rich Cocoa",     skinTone: "Rich-Deep",    undertone: "Warm" },
    "#445": { name: "Sable",          skinTone: "Rich-Deep",    undertone: "Neutral" },
    "#450": { name: "Onyx",           skinTone: "Rich-Deep",    undertone: "Neutral" },
    "#470": { name: "Obsidian",       skinTone: "Rich-Deep",    undertone: "Neutral" },
    "#480": { name: "Ebony",          skinTone: "Rich-Deep",    undertone: "Neutral" },
    "#485": { name: "Noir",           skinTone: "Deepest",      undertone: "Neutral" },
    "#490": { name: "Warm Noir",      skinTone: "Deepest",      undertone: "Warm" },
  };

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
    const [selectedSize, setSelectedSize] = useState<ProductSize | null>(
      product?.sizes?.[1] ?? product?.sizes?.[0] ?? null
    );
    const [stickyAtbVisible, setStickyAtbVisible] = useState(false);
    const atbRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
      setSelectedShade(product?.shades?.[0] ?? "");
      setSelectedImageIndex(0);
      setSelectedSize(product?.sizes?.[1] ?? product?.sizes?.[0] ?? null);
    }, [product?.id]);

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
      setMeta('meta[name="description"]', "content", desc);
      setMeta('meta[property="og:title"]', "property", "og:title");
      (document.querySelector('meta[property="og:title"]') as HTMLMetaElement | null)?.setAttribute("content", title);
      setMeta('meta[property="og:description"]', "property", "og:description");
      (document.querySelector('meta[property="og:description"]') as HTMLMetaElement | null)?.setAttribute("content", desc);
      setMeta('meta[property="og:image"]', "property", "og:image");
      (document.querySelector('meta[property="og:image"]') as HTMLMetaElement | null)?.setAttribute("content", imgUrl);
      setMeta('meta[property="og:type"]', "property", "og:type");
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
        offers: { "@type": "Offer", price: product.price.toFixed(2), priceCurrency: "USD", availability: "https://schema.org/InStock", url: canonical },
        aggregateRating: { "@type": "AggregateRating", ratingValue: product.rating, reviewCount: product.reviews ?? 0 },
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

    const recentlyViewed = useTrackAndGetRecentlyViewed(product?.id).slice(0, 4);

    useEffect(() => {
      const el = atbRef.current;
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => setStickyAtbVisible(!entry.isIntersecting),
        { threshold: 0 }
      );
      observer.observe(el);
      return () => observer.disconnect();
    }, [product?.id]);

    const idCharSum = useMemo(
      () => (product?.id ?? "").split("").reduce((acc, c) => acc + c.charCodeAt(0), 0),
      [product?.id]
    );
    const stockCount  = (idCharSum % 16) + 3;
    const viewerCount = (idCharSum % 75) + 12;
    const outOfStock  = idCharSum % 11 === 3;

    const routineProducts = useMemo((): Product[] => {
      if (!product) return [];
      if (product.category === "Perfume") {
        return products.filter(p => p.id !== product.id && p.category === "Body Care").slice(0, 4);
      }
      const subcats = ROUTINE_MAP[product.subcategory ?? ""] ?? [];
      if (!subcats.length) return [];
      return products.filter(p => p.id !== product.id && subcats.includes(p.subcategory ?? "")).slice(0, 4);
    }, [product?.id]);

    const sampleReviews = [0, 1, 2].map((i) => {
      const texts = PDP_REVIEW_TEXTS[product?.category ?? ""] ?? PDP_REVIEW_TEXTS.default;
      return {
        reviewer: PDP_REVIEWERS[(idCharSum + i) % PDP_REVIEWERS.length],
        text: texts[i % texts.length],
        stars: i === 2 ? Math.max(4, Math.round(product?.rating ?? 5)) : 5,
        daysAgo: [3, 14, 31][i] + (idCharSum % 7),
      };
    });

    // eslint-disable-next-line react-hooks/rules-of-hooks
    const { data: reviewsData, isLoading: reviewsLoading, refetch: refetchReviews } = useGetReviews(product?.id ?? "");
    const liveReviews = reviewsData?.reviews ?? [];

    if (!product) {
      return (
        <div style={{ paddingTop: "160px", textAlign: "center", color: "#666", fontSize: "18px" }}>
          Product not found.
        </div>
      );
    }

    const sizeImgs: string[] = (product.sizeImages && selectedSize && product.sizeImages[selectedSize.label])
      ? product.sizeImages[selectedSize.label]
      : [];
    const shadeImgs: string[] = (product.shadeImages && selectedShade && product.shadeImages[selectedShade])
      ? product.shadeImages[selectedShade]
      : [];
    const variantImgs = sizeImgs.length > 0 ? sizeImgs : shadeImgs;
    const baseImgs: string[] = (product.images && product.images.length > 0)
      ? product.images
      : (product.image ? [product.image] : []);
    const _gallSeen = new Set<string>();
    const gallery: string[] = [...variantImgs, ...baseImgs].filter((src): src is string => {
      if (!src || typeof src !== "string" || !src.trim()) return false;
      if (_gallSeen.has(src)) return false;
      _gallSeen.add(src);
      return true;
    });
    const selectedImage = gallery[selectedImageIndex] ?? product.image ?? "/images/product-placeholder.svg";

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

    const handleSizeSelect = (size: ProductSize) => {
      setSelectedSize(size);
      setSelectedImageIndex(0);
    };

    const shadeDesc = product.shadeDescriptions?.[selectedShade];
    const shadeCount = product.shades?.length ?? 0;
    const hasFragranceData = !!(product.topNotes || product.heartNotes || product.baseNotes);

    const shadeOverlayColor: string | null =
      selectedImageIndex === 0 && variantImgs.length > 0 && selectedShade
        ? (product.shadeColors?.[selectedShade] ?? null)
        : null;

    const tabs: { key: Tab; label: string; content?: string; listContent?: string[] }[] = [
      { key: "description", label: t("details"),      content: product.description },
      { key: "howToUse",    label: t("howToUse"),     content: product.howToUse },
      ...(hasFragranceData ? [{ key: "fragrance" as Tab, label: t("fragranceNotes") }] : []),
      { key: "ingredients", label: t("ingredients"),  content: product.ingredients },
      { key: "benefits",    label: t("benefits"),     listContent: product.benefits },
      { key: "shipping",    label: t("shipping"),     content: product.shippingInfo },
      { key: "reviews",     label: `${t("reviews")} (${product.reviews})` },
    ];

    useEffect(() => {
      if (!zoomOpen) return;
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") { setZoomOpen(false); return; }
        if (e.key === "ArrowLeft")  setSelectedImageIndex(i => i === 0 ? gallery.length - 1 : i - 1);
        if (e.key === "ArrowRight") setSelectedImageIndex(i => i === gallery.length - 1 ? 0 : i + 1);
      };
      document.addEventListener("keydown", onKey);
      return () => document.removeEventListener("keydown", onKey);
    }, [zoomOpen]);

    return (
      <div style={{ background: "#fff", minHeight: "100vh" }}>

        {/* ── Zoom / Lightbox ──────────────────────────────────────── */}
        {zoomOpen && (
          <div
            onClick={() => setZoomOpen(false)}
            style={{
              position: "fixed", inset: 0, zIndex: 1000,
              background: "rgba(0,0,0,0.94)",
              display: "flex", alignItems: "center", justifyContent: "center",
              cursor: "zoom-out",
            }}
          >
            <button
              onClick={() => setZoomOpen(false)}
              style={{
                position: "absolute", top: "24px", right: "24px",
                background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.18)",
                width: "44px", height: "44px", borderRadius: "50%",
                color: "#fff", cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}
            >
              <X style={{ width: "18px", height: "18px" }} />
            </button>

            {gallery.length > 1 && (
              <button
                onClick={(e) => { e.stopPropagation(); setSelectedImageIndex(i => i === 0 ? gallery.length - 1 : i - 1); }}
                style={{
                  position: "absolute", left: "24px", top: "50%", transform: "translateY(-50%)",
                  width: "44px", height: "44px", borderRadius: "50%",
                  background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.18)",
                  color: "#fff", cursor: "pointer",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}
              >
                <ChevronLeft style={{ width: "20px", height: "20px" }} />
              </button>
            )}

            <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <img
                src={selectedImage}
                alt={`${product.brand} ${product.name}`}
                onClick={(e) => e.stopPropagation()}
                style={{ maxWidth: "90vw", maxHeight: "90vh", objectFit: "contain", cursor: "default" }}
                onError={(e) => { const img = e.currentTarget; img.onerror = null; img.src = "/images/product-placeholder.svg"; }}
              />
              {shadeOverlayColor && (
                <div
                  style={{
                    position: "absolute", inset: 0,
                    background: shadeOverlayColor,
                    mixBlendMode: "multiply",
                    opacity: 0.7,
                    pointerEvents: "none",
                    WebkitMaskImage: "radial-gradient(ellipse 38% 48% at 50% 70%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.85) 45%, rgba(0,0,0,0) 100%)",
                    maskImage: "radial-gradient(ellipse 38% 48% at 50% 70%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.85) 45%, rgba(0,0,0,0) 100%)",
                  }}
                />
              )}
            </div>

            {gallery.length > 1 && (
              <button
                onClick={(e) => { e.stopPropagation(); setSelectedImageIndex(i => i === gallery.length - 1 ? 0 : i + 1); }}
                style={{
                  position: "absolute", right: "24px", top: "50%", transform: "translateY(-50%)",
                  width: "44px", height: "44px", borderRadius: "50%",
                  background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.18)",
                  color: "#fff", cursor: "pointer",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}
              >
                <ChevronRight style={{ width: "20px", height: "20px" }} />
              </button>
            )}

            {/* Lightbox thumbnail strip */}
            {gallery.length > 1 && (
              <div
                onClick={(e) => e.stopPropagation()}
                style={{
                  position: "absolute", bottom: "16px", left: "50%", transform: "translateX(-50%)",
                  display: "flex", gap: "6px", alignItems: "center",
                  maxWidth: "min(90vw, 600px)", overflowX: "auto",
                  padding: "6px 8px",
                  scrollbarWidth: "none",
                }}
              >
                {gallery.map((src, i) => (
                  <button
                    key={`lb-th-${i}`}
                    onClick={(e) => { e.stopPropagation(); setSelectedImageIndex(i); }}
                    style={{
                      width: "52px", height: "60px", flexShrink: 0, padding: 0,
                      background: "rgba(255,255,255,0.08)",
                      border: selectedImageIndex === i
                        ? "2px solid #fff"
                        : "1px solid rgba(255,255,255,0.25)",
                      cursor: "pointer", overflow: "hidden",
                      transition: "border-color 0.12s",
                    }}
                  >
                    <img
                      src={src}
                      alt={`View ${i + 1}`}
                      style={{ width: "100%", height: "100%", objectFit: "contain", padding: "4px" }}
                      onError={(e) => { const img = e.currentTarget; img.onerror = null; img.src = "/images/product-placeholder.svg"; }}
                    />
                  </button>
                ))}
              </div>
            )}
            <p style={{
              position: "absolute", bottom: "84px", left: "50%", transform: "translateX(-50%)",
              fontSize: "11px", color: "rgba(255,255,255,0.4)", margin: 0, letterSpacing: "0.1em",
              whiteSpace: "nowrap", pointerEvents: "none",
            }}>
              {selectedImageIndex + 1} / {gallery.length}
            </p>
          </div>
        )}

        {/* ── Page wrapper ─────────────────────────────────────────── */}
        <div className="pdp-page-wrapper" style={{ maxWidth: "1280px", margin: "0 auto", padding: "100px 28px 80px" }}>

          {/* Breadcrumb */}
          <nav style={{ fontSize: "12px", color: "#aaa", marginBottom: "28px", display: "flex", gap: "6px", alignItems: "center" }}>
            <a href="/" style={{ color: "#aaa", textDecoration: "none" }}>Home</a>
            <span>/</span>
            <a href={`/shop?category=${encodeURIComponent(product.category)}`} style={{ color: "#aaa", textDecoration: "none" }}>{product.category}</a>
            <span>/</span>
            <a href={`/shop?category=${encodeURIComponent(product.category)}&subcategory=${encodeURIComponent(product.subcategory ?? "")}`} style={{ color: "#aaa", textDecoration: "none" }}>{product.subcategory}</a>
          </nav>

          {/* ── Main 2-col grid ─────────────────────────────────────── */}
          <div className="pdp-grid">

            {/* LEFT — Gallery */}
            <div className="pdp-gallery-sticky">
              <div style={{ display: "flex", gap: "12px" }}>

                {/* Desktop vertical thumbnail strip */}
                {gallery.length > 1 && (
                  <div className="pdp-thumb-strip">
                    {gallery.map((src, i) => (
                      <button
                        key={`th-${i}`}
                        onClick={() => setSelectedImageIndex(i)}
                        title={GALLERY_LABELS[i] ?? `View ${i + 1}`}
                        className={`pdp-thumb-btn${selectedImageIndex === i ? " pdp-thumb-active" : ""}`}
                        style={{
                          width: "82px", height: "96px",
                          padding: 0, background: "#f9f8f6",
                          cursor: "pointer", overflow: "hidden",
                          border: selectedImageIndex === i
                            ? "1.5px solid #1a1a1a"
                            : "1px solid #e8e4e0",
                          transition: "border-color 0.12s, opacity 0.2s",
                          flexShrink: 0, display: "block",
                        }}
                      >
                        <img
                          src={src}
                          alt={GALLERY_LABELS[i] ?? `View ${i + 1}`}
                          style={{ width: "100%", height: "100%", objectFit: "contain", display: "block", padding: "6px" }}
                          onError={(e) => { const img = e.currentTarget; img.onerror = null; img.src = "/images/product-placeholder.svg"; }}
                        />
                      </button>
                    ))}
                  </div>
                )}

                {/* Hero image */}
                <div
                  className="pdp-gallery-hero"
                  style={{
                    flex: 1,
                    background: "#f7f5f2",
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
                    if (dx < 0) setSelectedImageIndex(i => i === gallery.length - 1 ? 0 : i + 1);
                    else setSelectedImageIndex(i => i === 0 ? gallery.length - 1 : i - 1);
                  }}
                >
                  <img
                    key={selectedImage}
                    src={selectedImage}
                    alt={`${product.brand} ${product.name}`}
                    style={{
                      width: "100%", height: "100%",
                      objectFit: "contain", display: "block",
                      padding: "20px",
                      transition: "opacity 0.15s ease",
                    }}
                    onError={(e) => {
                      const img = e.currentTarget;
                      if (selectedImageIndex < gallery.length - 1) {
                        setSelectedImageIndex(curr => curr + 1); return;
                      }
                      img.onerror = null;
                      img.src = "/images/product-placeholder.svg";
                    }}
                  />

                  {/* Shade liquid color overlay — restricted to bottle body / liquid zone only */}
                  {shadeOverlayColor && (
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        background: shadeOverlayColor,
                        mixBlendMode: "multiply",
                        opacity: 0.7,
                        pointerEvents: "none",
                        transition: "background 0.18s ease",
                        WebkitMaskImage: "radial-gradient(ellipse 38% 48% at 50% 70%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.85) 45%, rgba(0,0,0,0) 100%)",
                        maskImage: "radial-gradient(ellipse 38% 48% at 50% 70%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.85) 45%, rgba(0,0,0,0) 100%)",
                      }}
                    />
                  )}

                  {/* Zoom icon */}
                  <div style={{
                    position: "absolute", top: "14px", left: "14px",
                    width: "34px", height: "34px",
                    background: "rgba(255,255,255,0.95)", border: "1px solid #e8e4e0",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    pointerEvents: "none",
                  }}>
                    <ZoomIn style={{ width: "14px", height: "14px", color: "#666" }} />
                  </div>

                  {/* Prev / Next */}
                  {gallery.length > 1 && (
                    <>
                      <button
                        onClick={(e) => { e.stopPropagation(); setSelectedImageIndex(i => i === 0 ? gallery.length - 1 : i - 1); }}
                        className="pdp-gallery-arrow"
                        style={{
                          position: "absolute", left: "10px", top: "50%", transform: "translateY(-50%)",
                          width: "36px", height: "36px",
                          background: "rgba(255,255,255,0.95)", border: "1px solid #e8e4e0",
                          display: "flex", alignItems: "center", justifyContent: "center",
                          cursor: "pointer",
                        }}
                      >
                        <ChevronLeft style={{ width: "16px", height: "16px", color: "#1a1a1a" }} />
                      </button>
                      <button
                        onClick={(e) => { e.stopPropagation(); setSelectedImageIndex(i => i === gallery.length - 1 ? 0 : i + 1); }}
                        className="pdp-gallery-arrow"
                        style={{
                          position: "absolute", right: "10px", top: "50%", transform: "translateY(-50%)",
                          width: "36px", height: "36px",
                          background: "rgba(255,255,255,0.95)", border: "1px solid #e8e4e0",
                          display: "flex", alignItems: "center", justifyContent: "center",
                          cursor: "pointer",
                        }}
                      >
                        <ChevronRight style={{ width: "16px", height: "16px", color: "#1a1a1a" }} />
                      </button>
                    </>
                  )}

                  {/* Label + counter */}
                  {gallery.length > 1 && (
                    <span style={{
                      position: "absolute", bottom: "12px", left: "12px",
                      fontSize: "10px", fontWeight: 600, letterSpacing: "0.07em",
                      textTransform: "uppercase", color: "#888",
                      background: "rgba(255,255,255,0.92)", padding: "3px 9px",
                      pointerEvents: "none",
                    }}>
                      {GALLERY_LABELS[selectedImageIndex] ?? `${selectedImageIndex + 1}`} · {selectedImageIndex + 1}/{gallery.length}
                    </span>
                  )}
                </div>
              </div>

              {/* Mobile horizontal thumbnail strip */}
              {gallery.length > 1 && (
                <div className="pdp-thumb-mobile">
                  {gallery.map((src, i) => (
                    <button
                      key={`mob-${i}`}
                      onClick={() => setSelectedImageIndex(i)}
                      style={{
                        width: "64px", height: "64px", flexShrink: 0, padding: 0,
                        background: "#f9f8f6",
                        border: selectedImageIndex === i ? "1.5px solid #1a1a1a" : "1px solid #e8e4e0",
                        overflow: "hidden", cursor: "pointer",
                      }}
                    >
                      <img
                        src={src}
                        alt={GALLERY_LABELS[i] ?? `View ${i + 1}`}
                        style={{ width: "100%", height: "100%", objectFit: "contain", padding: "4px" }}
                        onError={(e) => { const img = e.currentTarget; img.onerror = null; img.src = "/images/product-placeholder.svg"; }}
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* RIGHT — Product info */}
            <div style={{ display: "flex", flexDirection: "column" }}>

              {/* Brand */}
              <p style={{
                fontSize: "11px", fontWeight: 700, letterSpacing: "0.14em",
                textTransform: "uppercase", color: "#888", margin: "0 0 10px 0",
              }}>
                {product.brand}
              </p>

              {/* Product name */}
              <h1 style={{
                fontSize: "26px", fontWeight: 300, lineHeight: 1.2,
                color: "#1a1a1a", margin: "0 0 16px 0",
                letterSpacing: "-0.01em",
                fontFamily: "Georgia, 'Times New Roman', serif",
              }}>
                {product.name}
              </h1>

              {/* Rating */}
              <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap", marginBottom: "20px" }}>
                <div style={{ display: "flex", gap: "1px" }}>
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} style={{
                      width: "13px", height: "13px",
                      fill: i < Math.floor(product.rating) ? "#c9a84c" : i < product.rating ? "#c9a84c" : "#e0e0e0",
                      color: i < product.rating ? "#c9a84c" : "#e0e0e0",
                    }} />
                  ))}
                </div>
                <span style={{ fontSize: "13px", fontWeight: 700, color: "#1a1a1a" }}>{product.rating}</span>
                <span style={{ fontSize: "13px", color: "#aaa" }}>({product.reviews?.toLocaleString()})</span>
                <span style={{ color: "#e0e0e0" }}>|</span>
                <span style={{ fontSize: "12px", color: "#888", textDecoration: "underline", cursor: "pointer" }}>Ask a question</span>
              </div>

              {/* Divider */}
              <div style={{ height: "1px", background: "#f0ece8", margin: "0 0 20px 0" }} />

              {/* Price */}
              <div style={{ marginBottom: "16px" }}>
                <p style={{ fontSize: "22px", fontWeight: 600, color: "#1a1a1a", margin: "0 0 3px 0", letterSpacing: "-0.01em" }}>
                  ${(selectedSize?.price ?? product.price).toFixed(2)}
                </p>
                <p style={{ fontSize: "11px", color: "#aaa", margin: 0, letterSpacing: "0.03em" }}>Price includes VAT</p>
              </div>

              {/* Stock + social proof */}
              <div style={{ display: "flex", flexDirection: "column", gap: "4px", marginBottom: "20px" }}>
                <p style={{ fontSize: "12px", fontWeight: 600, color: "#c0392b", margin: 0 }}>
                  🔥 Only {stockCount} left in stock
                </p>
                <p style={{ fontSize: "12px", color: "#aaa", margin: 0 }}>
                  👁 {viewerCount} people viewed this today
                </p>
              </div>

              {/* Divider */}
              <div style={{ height: "1px", background: "#f0ece8", margin: "0 0 20px 0" }} />

              {/* Shade selector */}
              {product.shades && product.shades.length > 0 && (
                <div style={{ marginBottom: "20px" }}>
                  <p style={{ fontSize: "13px", color: "#1a1a1a", margin: "0 0 2px 0" }}>
                      <span style={{ color: "#888" }}>Color: </span>
                      <span style={{ fontWeight: 700 }}>
                        {FENTY_SHADE_NAMES[selectedShade]?.name ?? selectedShade}
                      </span>
                    </p>
                    {(FENTY_SHADE_NAMES[selectedShade] || shadeDesc) && (
                      <p style={{ fontSize: "11px", color: "#888", margin: "0 0 4px 0" }}>
                        {FENTY_SHADE_NAMES[selectedShade]
                          ? `${FENTY_SHADE_NAMES[selectedShade].skinTone} skin • ${FENTY_SHADE_NAMES[selectedShade].undertone} undertone`
                          : shadeDesc}
                      </p>
                    )}
                    <p style={{ fontSize: "11px", color: "#aaa", margin: "0 0 12px 0" }}>
                      {shadeCount} curated shade{shadeCount !== 1 ? "s" : ""} available
                    </p>
                    <div className="pdp-shade-grid">
                    {product.shades.map((shade) => {
                      const hex = product.shadeColors?.[shade] ?? "#ccc";
                      const isSelected = selectedShade === shade;
                      const desc = product.shadeDescriptions?.[shade];
                      return (
                        <button
                          key={shade}
                          className="pdp-shade-swatch"
                          onClick={() => handleShadeSelect(shade)}
                        >
                          <span
                            className={`pdp-shade-dot${isSelected ? " selected" : ""}`}
                            style={{ background: hex, boxShadow: !isSelected ? "0 0 0 1px #ddd" : undefined }}
                          />
                          <span className="pdp-shade-tooltip">
                            {FENTY_SHADE_NAMES[shade] ? FENTY_SHADE_NAMES[shade].name : (desc ?? shade)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Size selector */}
              {product.sizes && product.sizes.length > 0 && (
                <div style={{ marginBottom: "20px" }}>
                  <p style={{ fontSize: "11px", fontWeight: 700, color: "#888", margin: "0 0 10px 0", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                    Size: <span style={{ color: "#1a1a1a", fontWeight: 400 }}>{selectedSize ? selectedSize.label : "Select"}</span>
                  </p>
                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                    {product.sizes.map((size) => {
                      const active = selectedSize?.label === size.label;
                      return (
                        <button
                          key={size.label}
                          onClick={() => handleSizeSelect(size)}
                          style={{
                            padding: "9px 16px",
                            border: `1.5px solid ${active ? "#1a1a1a" : "#e0e0e0"}`,
                            background: active ? "#1a1a1a" : "#fff",
                            color: active ? "#fff" : "#555",
                            fontSize: "12px", fontWeight: 600,
                            cursor: "pointer", transition: "all 0.12s",
                            display: "flex", flexDirection: "column", alignItems: "center", gap: "2px",
                          }}
                        >
                          <span>{size.label}</span>
                          <span style={{ fontSize: "11px", fontWeight: 400, opacity: 0.8 }}>${size.price}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Divider */}
              <div style={{ height: "1px", background: "#f0ece8", margin: "0 0 20px 0" }} />

              {/* Qty + Add to Basket */}
              <div ref={atbRef} style={{ display: "flex", gap: "10px", alignItems: "stretch", marginBottom: "10px" }}>
                <div style={{
                  position: "relative", display: "flex", alignItems: "center",
                  border: "1px solid #ccc", height: "52px", flexShrink: 0,
                }}>
                  <select
                    value={quantity}
                    onChange={(e) => setQuantity(Number(e.target.value))}
                    style={{
                      appearance: "none", WebkitAppearance: "none",
                      background: "none", border: "none",
                      padding: "0 36px 0 16px", height: "100%",
                      fontSize: "14px", color: "#1a1a1a",
                      cursor: "pointer", outline: "none", minWidth: "74px",
                    }}
                  >
                    {[1,2,3,4,5,6].map((n) => (
                      <option key={n} value={n}>{n}</option>
                    ))}
                  </select>
                  <ChevronDown style={{
                    position: "absolute", right: "10px", top: "50%", transform: "translateY(-50%)",
                    width: "13px", height: "13px", color: "#555", pointerEvents: "none",
                  }} />
                </div>

                {outOfStock ? (
                  <button
                    onClick={() => { setNotifyModalOpen(true); setNotifySuccess(false); }}
                    className="pdp-add-btn"
                    style={{ flex: 1, background: "#f5f5f5", color: "#555", border: "1.5px solid #ccc" }}
                  >
                    🔔 Notify Me When Back
                  </button>
                ) : (
                  <button onClick={handleAddToCart} className="pdp-add-btn">
                    {t("addToBasket")}
                  </button>
                )}
              </div>

              {/* Wishlist — full-width outlined */}
              <button
                onClick={() => toggleWishlist(product)}
                className="pdp-wishlist-btn"
                style={{
                  border: `1px solid ${isInWishlist(product.id) ? "#1a1a1a" : "#d0ccc8"}`,
                  color: isInWishlist(product.id) ? "#1a1a1a" : "#666",
                  marginBottom: "20px",
                }}
              >
                <Heart style={{
                  width: "14px", height: "14px",
                  fill: isInWishlist(product.id) ? "#e63946" : "none",
                  color: isInWishlist(product.id) ? "#e63946" : "#666",
                }} />
                {isInWishlist(product.id) ? "Saved to Wishlist" : "Add to Wishlist"}
              </button>

              {/* Trust badges row */}
              <div className="pdp-trust-row">
                <div className="pdp-trust-item">
                  <Check style={{ width: "15px", height: "15px", color: "#1a1a1a" }} />
                  <span style={{ fontSize: "10px", fontWeight: 600, color: "#1a1a1a", letterSpacing: "0.04em", textTransform: "uppercase" }}>100% Authentic</span>
                  <span style={{ fontSize: "9px", color: "#aaa" }}>Verified brands only</span>
                </div>
                <div className="pdp-trust-item">
                  <Truck style={{ width: "15px", height: "15px", color: "#1a1a1a" }} />
                  <span style={{ fontSize: "10px", fontWeight: 600, color: "#1a1a1a", letterSpacing: "0.04em", textTransform: "uppercase" }}>Free Delivery</span>
                  <span style={{ fontSize: "9px", color: "#aaa" }}>Orders over $50</span>
                </div>
                <div className="pdp-trust-item">
                  <RotateCcw style={{ width: "15px", height: "15px", color: "#1a1a1a" }} />
                  <span style={{ fontSize: "10px", fontWeight: 600, color: "#1a1a1a", letterSpacing: "0.04em", textTransform: "uppercase" }}>Free Returns</span>
                  <span style={{ fontSize: "9px", color: "#aaa" }}>30-day window</span>
                </div>
                <div className="pdp-trust-item">
                  <Shield style={{ width: "15px", height: "15px", color: "#1a1a1a" }} />
                  <span style={{ fontSize: "10px", fontWeight: 600, color: "#1a1a1a", letterSpacing: "0.04em", textTransform: "uppercase" }}>Secure Pay</span>
                  <span style={{ fontSize: "9px", color: "#aaa" }}>Encrypted checkout</span>
                </div>
              </div>

              {/* Online only + Free returns */}
              <div style={{ display: "flex", flexDirection: "column", gap: "6px", marginBottom: "20px" }}>
                <p style={{ fontSize: "12px", color: "#1a1a1a", margin: 0, fontWeight: 500 }}>
                  {t("onlineOnly")}
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <RotateCcw style={{ width: "12px", height: "12px", color: "#888" }} />
                  <p style={{ fontSize: "12px", color: "#888", margin: 0 }}>
                    {t("freeReturns")}{" "}
                    <span style={{ textDecoration: "underline", cursor: "pointer" }}>{t("seeDetails")}</span>
                  </p>
                </div>
              </div>

              {/* ── Sunscreen info block ─────────────────────── */}
              {(product.spfRating || product.paRating) && (
                <div style={{
                  padding: "16px 18px",
                  background: "#f0f8f4",
                  border: "1px solid #d4eae0",
                  borderLeft: "3px solid #4caf80",
                  marginBottom: "16px",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "7px", marginBottom: "12px" }}>
                    <span style={{ fontSize: "16px" }}>☀️</span>
                    <span style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.09em", color: "#1a1a1a", textTransform: "uppercase" }}>
                      Sun Protection
                    </span>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "7px" }}>
                    {product.spfRating && (
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px" }}>
                        <span style={{ color: "#666" }}>SPF Rating</span>
                        <span style={{ color: "#1a1a1a", fontWeight: 600 }}>{product.spfRating}</span>
                      </div>
                    )}
                    {product.paRating && (
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px" }}>
                        <span style={{ color: "#666" }}>PA Rating (UVA)</span>
                        <span style={{ color: "#1a1a1a", fontWeight: 600 }}>{product.paRating}</span>
                      </div>
                    )}
                    {product.finish && (
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px" }}>
                        <span style={{ color: "#666" }}>Finish</span>
                        <span style={{ color: "#1a1a1a", fontWeight: 600 }}>{product.finish}</span>
                      </div>
                    )}
                    {product.whitecast && (
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px" }}>
                        <span style={{ color: "#666" }}>White Cast</span>
                        <span style={{ color: "#1a1a1a", fontWeight: 600 }}>{product.whitecast}</span>
                      </div>
                    )}
                    {product.skinType && product.skinType.length > 0 && (
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px" }}>
                        <span style={{ color: "#666" }}>Skin Type</span>
                        <span style={{ color: "#1a1a1a", fontWeight: 600, textAlign: "right", maxWidth: "55%" }}>{product.skinType.join(", ")}</span>
                      </div>
                    )}
                    {product.waterResistance && (
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px" }}>
                        <span style={{ color: "#666" }}>Water Resistance</span>
                        <span style={{ color: "#1a1a1a", fontWeight: 600 }}>{product.waterResistance}</span>
                      </div>
                    )}
                    {product.reapplicationInterval && (
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px" }}>
                        <span style={{ color: "#666" }}>Reapply</span>
                        <span style={{ color: "#1a1a1a", fontWeight: 600 }}>{product.reapplicationInterval}</span>
                      </div>
                    )}
                    {product.dermatologistTested && (
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px" }}>
                        <span style={{ color: "#666" }}>Tested</span>
                        <span style={{ color: "#1a1a1a", fontWeight: 600 }}>Dermatologist Tested</span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Delivery estimate */}
              <div style={{
                padding: "16px 18px",
                background: "#fafaf9",
                border: "1px solid #f0ece8",
                borderLeft: "3px solid #c9a84c",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: "7px", marginBottom: "12px" }}>
                  <Truck style={{ width: "13px", height: "13px", color: "#c9a84c", flexShrink: 0 }} />
                  <span style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.09em", color: "#1a1a1a", textTransform: "uppercase" }}>
                    Delivery Estimate
                  </span>
                </div>
                {[
                  { city: "Hargeisa",  time: "2–4 business days" },
                  { city: "Mogadishu", time: "3–5 business days" },
                  { city: "Sweden",    time: "5–8 business days" },
                ].map(({ city, time }) => (
                  <div key={city} style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", marginBottom: "5px" }}>
                    <span style={{ color: "#888" }}>{city}</span>
                    <span style={{ color: "#1a1a1a", fontWeight: 500 }}>{time}</span>
                  </div>
                ))}
              </div>

            </div>
          </div>

          {/* ── Product Tabs ─────────────────────────────────── */}
          <div className="pdp-tabs">

            {/* Tab navigation bar */}
            <div className="pdp-tabs-nav">
              {tabs.map(({ key, label, content, listContent }) => {
                const hasContent = key === "reviews" || (key === "fragrance" && hasFragranceData) || !!content || (listContent && listContent.length > 0);
                if (!hasContent) return null;
                return (
                  <button
                    key={key}
                    className={`pdp-tab-btn${openTab === key ? " pdp-tab-active" : ""}`}
                    onClick={() => setOpenTab(key)}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            {/* Active tab content */}
            {tabs.map(({ key, content, listContent }) => {
              if (openTab !== key) return null;
              const hasContent = key === "reviews" || (key === "fragrance" && hasFragranceData) || !!content || (listContent && listContent.length > 0);
              if (!hasContent) return null;
              return (
                <div key={key} className="pdp-tab-content">
                  {key === "reviews" ? (
                    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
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
                      {reviewsLoading ? (
                        <div style={{ textAlign: "center", padding: "24px 0", color: "#aaa", fontSize: "13px" }}>Loading reviews…</div>
                      ) : liveReviews.length > 0 ? (
                        liveReviews.map((review) => (
                          <div key={review.id} style={{ padding: "16px", border: "1px solid #f0f0f0", borderRadius: "6px", background: "#fafafa" }}>
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "8px" }}>
                              <div>
                                <div style={{ display: "flex", gap: "2px", marginBottom: "4px" }}>
                                  {[...Array(5)].map((_, i) => (
                                    <Star key={i} style={{
                                      width: "12px", height: "12px",
                                      fill: i < review.rating ? "#c9a84c" : "#e0e0e0",
                                      color: i < review.rating ? "#c9a84c" : "#e0e0e0",
                                    }} />
                                  ))}
                                </div>
                                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                                  <span style={{ fontSize: "13px", fontWeight: 600, color: "#1a1a1a" }}>{review.authorName ?? "Anonymous"}</span>
                                  {review.verified && (
                                    <span style={{ fontSize: "11px", color: "#aaa", padding: "2px 7px", background: "#f5f5f5", borderRadius: "10px" }}>✓ Verified</span>
                                  )}
                                </div>
                              </div>
                              <span style={{ fontSize: "11px", color: "#bbb", flexShrink: 0 }}>
                                {Math.max(1, Math.round((Date.now() - new Date(review.createdAt).getTime()) / 86400000))}d ago
                              </span>
                            </div>
                            {review.title && (
                              <p style={{ fontSize: "13px", fontWeight: 600, color: "#1a1a1a", margin: "0 0 4px" }}>{review.title}</p>
                            )}
                            <p style={{ fontSize: "13px", color: "#555", lineHeight: 1.65, margin: 0 }}>{review.body}</p>
                          </div>
                        ))
                      ) : (
                        sampleReviews.map((review, idx) => (
                          <div key={idx} style={{ padding: "16px", border: "1px solid #f0f0f0", borderRadius: "6px", background: "#fafafa" }}>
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
                                  <span style={{ fontSize: "11px", color: "#888", padding: "2px 7px", background: "#f0f0f0", borderRadius: "10px" }}>{review.reviewer.country}</span>
                                  <span style={{ fontSize: "11px", color: "#aaa", padding: "2px 7px", background: "#f5f5f5", borderRadius: "10px" }}>✓ Verified</span>
                                </div>
                              </div>
                              <span style={{ fontSize: "11px", color: "#bbb", flexShrink: 0 }}>{review.daysAgo}d ago</span>
                            </div>
                            <p style={{ fontSize: "13px", color: "#555", lineHeight: 1.65, margin: "0 0 12px" }}>{review.text}</p>
                            {idx < 2 && (
                              <div style={{ display: "flex", gap: "8px" }}>
                                {[product.image, ...(product.images?.slice(1, 2) ?? [])].filter(Boolean).map((imgSrc, pi) => (
                                  <div key={pi} style={{ width: 64, height: 64, borderRadius: "4px", overflow: "hidden", border: "1px solid #e0e0e0", background: "#f5f5f5" }}>
                                    <img src={imgSrc} alt="Customer photo" style={{ width: "100%", height: "100%", objectFit: "cover" }} onError={e => { (e.target as HTMLImageElement).style.display = "none"; }} />
                                  </div>
                                ))}
                                <div style={{ fontSize: "10px", color: "#aaa", alignSelf: "flex-end", paddingBottom: "4px" }}>📷 Customer photo</div>
                              </div>
                            )}
                          </div>
                        ))
                      )}
                      <WriteReviewForm productName={product.name} productSlug={product.id} onSubmitted={() => refetchReviews()} />
                    </div>
                  ) : key === "fragrance" ? (
                    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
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
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "1px", background: "#e5e5e5" }}>
                        {[
                          { label: "Family", value: product.fragranceFamily },
                          { label: "Gender", value: product.gender },
                          { label: "Longevity", value: product.longevity },
                          { label: "Sillage", value: product.sillage },
                        ].filter(r => r.value).map(({ label, value }) => (
                          <div key={label} style={{ background: "#fff", padding: "14px 18px" }}>
                            <p style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.08em", color: "#888", margin: "0 0 4px 0", textTransform: "uppercase" }}>{label}</p>
                            <p style={{ fontSize: "14px", color: "#1a1a1a", margin: 0, fontWeight: 500 }}>{value}</p>
                          </div>
                        ))}
                      </div>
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
                          <span style={{ flexShrink: 0, marginTop: "5px", width: "6px", height: "6px", borderRadius: "50%", background: "#c9a84c", display: "inline-block" }} />
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p style={{ fontSize: "14px", lineHeight: 1.75, color: "#555", margin: 0 }}>{content}</p>
                  )}
                </div>
              );
            })}
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div style={{ marginTop: "88px", paddingTop: "60px", borderTop: "1px solid #ebe8e4" }}>
              <p style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.18em", color: "#aaa", textAlign: "center", margin: "0 0 10px", textTransform: "uppercase" }}>Curated For You</p>
              <h2 style={{ fontFamily: "Georgia, serif", fontSize: "26px", fontWeight: 400, color: "#1a1a1a", marginBottom: "36px", textAlign: "center", letterSpacing: "0.01em" }}>
                You May Also Like
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          )}

          {/* Complete the Routine */}
          {routineProducts.length > 0 && (() => {
            const bundleItems = [product, ...routineProducts];
            const bundleOriginalTotal = bundleItems.reduce((s, p) => s + p.price, 0);
            const discountPct = bundleItems.length >= 4 ? 15 : bundleItems.length >= 3 ? 10 : 0;
            const discountAmt = (bundleOriginalTotal * discountPct) / 100;
            const bundleFinal = bundleOriginalTotal - discountAmt;
            return (
              <div style={{ marginTop: "80px", paddingTop: "56px", borderTop: "1px solid #e5e5e5" }}>
                <p style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.18em", color: "#aaa", textAlign: "center", margin: "0 0 10px", textTransform: "uppercase" }}>The Edit</p>
                <h2 style={{ fontFamily: "Georgia, serif", fontSize: "26px", fontWeight: 400, color: "#1a1a1a", marginBottom: "8px", textAlign: "center", letterSpacing: "0.01em" }}>
                  Complete the Look
                </h2>
                <p style={{ fontSize: "13px", color: "#999", textAlign: "center", margin: "0 0 36px 0", letterSpacing: "0.02em" }}>Pair with these to get the full look</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {routineProducts.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
                <div style={{ marginTop: "32px", background: "#fafafa", border: "1px solid #e8e8e8", borderRadius: "10px", padding: "24px 28px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "20px" }}>
                    <div>
                      <p style={{ fontSize: "13px", fontWeight: 700, color: "#1a1a1a", margin: "0 0 12px", letterSpacing: "0.04em" }}>
                        Bundle Price — {bundleItems.length} items
                      </p>
                      <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                          <span style={{ fontSize: "13px", color: "#aaa", textDecoration: "line-through" }}>${bundleOriginalTotal.toFixed(2)}</span>
                          {discountPct > 0 && (
                            <span style={{ fontSize: "12px", fontWeight: 700, color: "#2d7a4a", background: "#e8f5ee", padding: "2px 8px", borderRadius: "10px" }}>{discountPct}% OFF</span>
                          )}
                        </div>
                        {discountPct > 0 && <p style={{ fontSize: "13px", color: "#888", margin: 0 }}>You save: ${discountAmt.toFixed(2)}</p>}
                        <p style={{ fontSize: "22px", fontWeight: 700, color: "#1a1a1a", margin: "4px 0 0", fontFamily: "Georgia, serif" }}>${bundleFinal.toFixed(2)}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => { bundleItems.forEach(p => addToCart(p, 1)); toast({ title: "Routine added to bag!", description: `${bundleItems.length} products added${discountPct > 0 ? ` with ${discountPct}% bundle discount` : ""}.`, className: "bg-card text-foreground border-border" }); }}
                      style={{ background: "#1a1a1a", color: "#fff", border: "none", padding: "14px 28px", fontSize: "12px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", cursor: "pointer", borderRadius: "2px", flexShrink: 0, alignSelf: "flex-end" }}
                    >
                      Add Full Routine to Bag
                    </button>
                  </div>
                  {discountPct === 0 && bundleItems.length < 3 && (
                    <p style={{ fontSize: "12px", color: "#aaa", margin: "12px 0 0" }}>💡 Add 1 more item to unlock 10% off · 2 more for 15% off</p>
                  )}
                </div>
              </div>
            );
          })()}

          {/* Recently Viewed */}
          {recentlyViewed.length > 0 && (
            <div style={{ marginTop: "80px", paddingTop: "56px", borderTop: "1px solid #e5e5e5" }}>
              <h2 style={{ fontSize: "20px", fontWeight: 400, color: "#1a1a1a", marginBottom: "28px", textAlign: "center", letterSpacing: "0.02em" }}>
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

        {/* Sticky Add to Basket bar — desktop only */}
        {product && (
          <div className={`pdp-sticky-atb${stickyAtbVisible ? " pdp-sticky-visible" : ""}`}>
            <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 32px", display: "flex", alignItems: "center", gap: "20px", height: "72px" }}>
              <img
                src={selectedImage}
                alt={product.name}
                style={{ width: "44px", height: "52px", objectFit: "contain", background: "#f7f5f2", flexShrink: 0 }}
              />
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ fontSize: "10px", color: "#999", margin: "0 0 2px", letterSpacing: "0.12em", textTransform: "uppercase" }}>{product.brand}</p>
                <p style={{ fontSize: "14px", fontWeight: 600, color: "#1a1a1a", margin: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{product.name}</p>
              </div>
              {selectedShade && product.shadeColors?.[selectedShade] && (
                <div style={{ display: "flex", alignItems: "center", gap: "7px", flexShrink: 0 }}>
                  <span style={{ display: "block", width: "16px", height: "16px", borderRadius: "50%", background: product.shadeColors[selectedShade], boxShadow: "0 0 0 1px rgba(0,0,0,0.12)" }} />
                  <span style={{ fontSize: "11px", color: "#666", maxWidth: "100px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{selectedShade}</span>
                </div>
              )}
              <div style={{ fontFamily: "Georgia, serif", fontSize: "20px", fontWeight: 600, color: "#1a1a1a", flexShrink: 0 }}>
                ${(selectedSize?.price ?? product.price).toFixed(2)}
              </div>
              <button
                onClick={handleAddToCart}
                className="pdp-add-btn"
                style={{ width: "180px", flex: "none", height: "46px" }}
              >
                Add to Basket
              </button>
            </div>
          </div>
        )}

        {/* Back in Stock Notification Modal */}
        {notifyModalOpen && (
          <div
            style={{ position: "fixed", inset: 0, zIndex: 9000, background: "rgba(0,0,0,0.55)", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px" }}
            onClick={() => setNotifyModalOpen(false)}
          >
            <div
              style={{ background: "#fff", borderRadius: "12px", padding: "36px 32px", maxWidth: "440px", width: "100%", position: "relative" }}
              onClick={e => e.stopPropagation()}
            >
              <button onClick={() => setNotifyModalOpen(false)} style={{ position: "absolute", top: "14px", right: "16px", background: "none", border: "none", cursor: "pointer", fontSize: "22px", color: "#aaa", lineHeight: 1 }}>×</button>

              {notifySuccess ? (
                <div style={{ textAlign: "center", padding: "16px 0" }}>
                  <div style={{ fontSize: "48px", marginBottom: "12px" }}>✅</div>
                  <h3 style={{ fontFamily: "Georgia, serif", fontSize: "22px", fontWeight: 400, color: "#1a1a1a", margin: "0 0 8px" }}>You're on the list!</h3>
                  <p style={{ fontSize: "14px", color: "#777", margin: "0 0 20px", lineHeight: 1.6 }}>We'll notify you as soon as <strong>{product.name}</strong> is back in stock.</p>
                  <button onClick={() => setNotifyModalOpen(false)} style={{ background: "#1a1a1a", color: "#fff", border: "none", padding: "12px 28px", fontSize: "12px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", cursor: "pointer", borderRadius: "2px" }}>Close</button>
                </div>
              ) : (
                <>
                  <p style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#C8A45D", margin: "0 0 8px" }}>Out of Stock</p>
                  <h3 style={{ fontFamily: "Georgia, serif", fontSize: "22px", fontWeight: 400, color: "#1a1a1a", margin: "0 0 6px" }}>Notify Me When Back</h3>
                  <p style={{ fontSize: "13px", color: "#888", margin: "0 0 24px", lineHeight: 1.5 }}>We'll let you know as soon as <strong>{product.name}</strong> is restocked.</p>
                  <div style={{ display: "flex", gap: "8px", marginBottom: "18px" }}>
                    {(["email", "whatsapp"] as const).map(m => (
                      <button
                        key={m}
                        onClick={() => setNotifyMethod(m)}
                        style={{
                          flex: 1, padding: "9px",
                          border: `1.5px solid ${notifyMethod === m ? "#1a1a1a" : "#e0e0e0"}`,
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
                      <label style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase", color: "#555", display: "block", marginBottom: "8px" }}>Email Address</label>
                      <input type="email" value={notifyEmail} onChange={e => setNotifyEmail(e.target.value)} placeholder="your@email.com" style={{ width: "100%", boxSizing: "border-box", border: "1px solid #e0e0e0", borderRadius: "4px", padding: "11px 14px", fontSize: "14px", color: "#1a1a1a", outline: "none" }} />
                    </div>
                  ) : (
                    <div style={{ marginBottom: "16px" }}>
                      <label style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase", color: "#555", display: "block", marginBottom: "8px" }}>WhatsApp Number</label>
                      <input type="tel" value={notifyPhone} onChange={e => setNotifyPhone(e.target.value)} placeholder="+252 65 999 4735" style={{ width: "100%", boxSizing: "border-box", border: "1px solid #e0e0e0", borderRadius: "4px", padding: "11px 14px", fontSize: "14px", color: "#1a1a1a", outline: "none" }} />
                    </div>
                  )}
                  <button
                    onClick={() => { const val = notifyMethod === "email" ? notifyEmail : notifyPhone; if (!val.trim()) return; setNotifySuccess(true); }}
                    style={{ width: "100%", background: "#1a1a1a", color: "#fff", border: "none", padding: "14px", fontSize: "12px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", cursor: "pointer", borderRadius: "2px" }}
                  >
                    Notify Me
                  </button>
                  <p style={{ fontSize: "11px", color: "#aaa", textAlign: "center", margin: "12px 0 0" }}>We'll only contact you about this product.</p>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

function WriteReviewForm({ productName, productSlug, onSubmitted }: { productName: string; productSlug: string; onSubmitted?: () => void }) {
  const [open, setOpen] = useState(false);
  const [stars, setStars] = useState(5);
  const [hoverStar, setHoverStar] = useState(0);
  const [reviewText, setReviewText] = useState("");
  const [reviewerName, setReviewerName] = useState("");
  const [reviewTitle, setReviewTitle] = useState("");
  const [photos, setPhotos] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState(false);

  const { mutate, isPending } = useSubmitReview({
    mutation: {
      onSuccess: () => {
        setSubmitted(true);
        onSubmitted?.();
      },
      onError: () => {
        setSubmitError(true);
      },
    },
  });

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    files.slice(0, 4 - photos.length).forEach(f => {
      const url = URL.createObjectURL(f);
      setPhotos(prev => [...prev, url]);
    });
  };

  if (submitted) {
    return (
      <div style={{ padding: "20px", background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: "6px", textAlign: "center" }}>
        <p style={{ fontSize: "20px", margin: "0 0 6px" }}>✅</p>
        <p style={{ fontSize: "14px", fontWeight: 600, color: "#16a34a", margin: "0 0 4px" }}>Thank you for your review!</p>
        <p style={{ fontSize: "12px", color: "#888", margin: 0 }}>Your review will appear after moderation.</p>
      </div>
    );
  }

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        style={{ width: "100%", padding: "14px", border: "1.5px dashed #d0d0d0", background: "transparent", cursor: "pointer", fontSize: "13px", fontWeight: 600, color: "#888", letterSpacing: "0.06em", borderRadius: "4px", transition: "all 0.2s" }}
      >
        ✍️ Write a Review
      </button>
    );
  }

  return (
    <div style={{ padding: "20px", border: "1px solid #e0e0e0", borderRadius: "6px", background: "#fafafa" }}>
      <h4 style={{ fontFamily: "Georgia, serif", fontSize: "16px", fontWeight: 400, color: "#1a1a1a", margin: "0 0 16px" }}>Review {productName}</h4>

      {/* Star selector */}
      <div style={{ display: "flex", gap: "4px", marginBottom: "16px" }}>
        {[1,2,3,4,5].map(n => (
          <button key={n} type="button"
            onMouseEnter={() => setHoverStar(n)} onMouseLeave={() => setHoverStar(0)}
            onClick={() => setStars(n)}
            style={{ background: "none", border: "none", cursor: "pointer", padding: "2px", fontSize: "22px", color: n <= (hoverStar || stars) ? "#c9a84c" : "#e0e0e0", transition: "color 0.1s" }}
          >★</button>
        ))}
        <span style={{ fontSize: "12px", color: "#888", alignSelf: "center", marginLeft: "6px" }}>
          {["", "Poor", "Fair", "Good", "Very Good", "Excellent"][hoverStar || stars]}
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        <input
          type="text" placeholder="Your name" value={reviewerName}
          onChange={e => setReviewerName(e.target.value)}
          style={{ padding: "10px 12px", border: "1px solid #e0e0e0", fontSize: "13px", color: "#1a1a1a", background: "#fff", outline: "none" }}
        />
        <input
          type="text" placeholder="Review title (optional)" value={reviewTitle}
          onChange={e => setReviewTitle(e.target.value)}
          style={{ padding: "10px 12px", border: "1px solid #e0e0e0", fontSize: "13px", color: "#1a1a1a", background: "#fff", outline: "none" }}
        />
        <textarea
          placeholder="Share your experience with this product..."
          value={reviewText} onChange={e => setReviewText(e.target.value)} rows={4}
          style={{ padding: "10px 12px", border: "1px solid #e0e0e0", fontSize: "13px", color: "#1a1a1a", background: "#fff", outline: "none", resize: "vertical", fontFamily: "inherit" }}
        />

        {/* Photo/video upload */}
        <div>
          <label style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#888", display: "block", marginBottom: "8px" }}>
            Add Photos (optional, max 4)
          </label>
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            {photos.map((src, i) => (
              <div key={i} style={{ position: "relative", width: 64, height: 64 }}>
                <img src={src} alt="" style={{ width: 64, height: 64, objectFit: "cover", borderRadius: "4px", border: "1px solid #e0e0e0" }} />
                <button type="button" onClick={() => setPhotos(p => p.filter((_, idx) => idx !== i))}
                  style={{ position: "absolute", top: -6, right: -6, width: 18, height: 18, background: "#1a1a1a", color: "#fff", border: "none", borderRadius: "50%", cursor: "pointer", fontSize: "10px", display: "flex", alignItems: "center", justifyContent: "center" }}>×</button>
              </div>
            ))}
            {photos.length < 4 && (
              <label style={{ width: 64, height: 64, border: "1.5px dashed #d0d0d0", borderRadius: "4px", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", background: "#fff", fontSize: "20px", color: "#bbb" }}>
                +
                <input type="file" accept="image/*,video/*" multiple style={{ display: "none" }} onChange={handlePhotoUpload} />
              </label>
            )}
          </div>
        </div>

        {submitError && (
          <p style={{ fontSize: "12px", color: "#dc2626", margin: 0 }}>Something went wrong. Please try again.</p>
        )}
        <div style={{ display: "flex", gap: "10px" }}>
          <button type="button" onClick={() => { setOpen(false); setSubmitError(false); }}
            style={{ padding: "10px 20px", border: "1px solid #e0e0e0", background: "transparent", cursor: "pointer", fontSize: "12px", fontWeight: 600, color: "#888" }}>
            Cancel
          </button>
          <button type="button"
            onClick={() => {
              if (!reviewText.trim() || !reviewerName.trim()) return;
              setSubmitError(false);
              mutate({ data: {
                productSlug,
                rating: stars,
                body: reviewText.trim(),
                authorName: reviewerName.trim(),
                ...(reviewTitle.trim() ? { title: reviewTitle.trim() } : {}),
              }});
            }}
            disabled={!reviewText.trim() || !reviewerName.trim() || isPending}
            style={{ flex: 1, padding: "10px 20px", background: "#1a1a1a", color: "#fff", border: "none", cursor: "pointer", fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", opacity: (reviewText.trim() && reviewerName.trim() && !isPending) ? 1 : 0.4 }}>
            {isPending ? "Submitting…" : "Submit Review"}
          </button>
        </div>
      </div>
    </div>
  );
}
