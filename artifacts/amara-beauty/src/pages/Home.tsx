import { useState, useEffect, useCallback } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import {
  getBestSellers, getNewArrivals, getProductsByBrand,
  getProductsByCategory, getBrands,
} from "../data/products";
import ProductCard from "../components/ProductCard";
import {
  ShieldCheck, Truck, CreditCard, RotateCcw,
  ArrowRight, Sparkles, MessageCircle, Wand2,
  ChevronRight, ChevronLeft, Instagram,
} from "lucide-react";

const HERO_SLIDES = [
  {
    id: 1,
    image: "/images/hero-editorial.png",
    eyebrow: "New Arrivals",
    headline: "Discover Your\nGlow",
    subtitle: "Authentic luxury beauty — delivered across East Africa.",
    cta: "Shop Now",
    link: "/shop",
    light: true,
  },
  {
    id: 2,
    image: "/images/hero-fenty.png",
    eyebrow: "Fenty Beauty",
    headline: "Beauty\nFor All",
    subtitle: "50+ inclusive shades. 100% authentic originals.",
    cta: "Shop Fenty",
    link: "/brand/fenty-beauty",
    light: false,
  },
  {
    id: 3,
    image: "/images/hero-korean.png",
    eyebrow: "Korean Skincare",
    headline: "Glass Skin\nStarts Here",
    subtitle: "COSRX · Beauty of Joseon · Anua · Biodance",
    cta: "Shop K-Beauty",
    link: "/shop?category=Skincare",
    light: false,
  },
];

const BRANDS = [
  { name: "Fenty Beauty",      href: "/brand/fenty-beauty" },
  { name: "Charlotte Tilbury", href: "/brand/charlotte-tilbury" },
  { name: "Huda Beauty",       href: "/brand/huda-beauty" },
  { name: "COSRX",             href: "/brand/cosrx" },
  { name: "Rare Beauty",       href: "/shop?brand=Rare+Beauty" },
  { name: "Dior Beauty",       href: "/shop?brand=Dior" },
  { name: "ABH",               href: "/brand/anastasia-beverly-hills" },
  { name: "Beauty of Joseon",  href: "/brand/beauty-of-joseon" },
];

const CATEGORIES = [
  { label: "Makeup",    href: "/shop?category=Makeup",    image: "/images/collection-makeup.png" },
  { label: "Skincare",  href: "/shop?category=Skincare",  image: "/images/collection-skincare.png" },
  { label: "Fragrance", href: "/shop?category=Perfume",   image: "/images/perf-bottle.png" },
  { label: "Body Care", href: "/shop?category=Body+Care", image: "/images/body-lotion.png" },
];

const SERVICES = [
  {
    Icon: Wand2,
    title: "Shade Matching",
    desc: "Get matched to your perfect foundation and concealer shade in under 2 minutes.",
    cta: "Find My Shade",
    href: "/shade-matching",
  },
  {
    Icon: MessageCircle,
    title: "Beauty Consultation",
    desc: "Chat with our expert beauty advisors and build your ideal skincare routine.",
    cta: "Book a Session",
    href: "/salon",
  },
  {
    Icon: Sparkles,
    title: "Virtual Try-On",
    desc: "See how makeup looks on your skin tone before you buy — coming soon.",
    cta: "Coming Soon",
    href: "#",
  },
];

const TESTIMONIALS = [
  {
    text: "Finally, authentic Fenty Beauty in Nairobi without worrying about fakes. Fast delivery and luxurious packaging.",
    name: "Aisha M.",
    city: "Nairobi, Kenya",
  },
  {
    text: "I've been searching for COSRX everywhere. Amara Beauty had them in stock and helped me build my entire glass skin routine.",
    name: "Samira H.",
    city: "Mogadishu, Somalia",
  },
  {
    text: "The Huda Beauty palette arrived perfectly intact. A premium beauty destination that truly caters to East African women.",
    name: "Grace T.",
    city: "Kampala, Uganda",
  },
];

const INSTAGRAM_GRID = [
  { image: "/images/fenty-stunna-lifestyle.jpg",   alt: "Stunna lip paint swatch" },
  { image: "/images/ct-magic-cream-lf.jpg",        alt: "Charlotte Tilbury Magic Cream" },
  { image: "/images/fenty-eaze-model.jpg",          alt: "Eaze Drop model" },
  { image: "/images/hero-hijabi-salon.png",         alt: "Beauty consultation" },
  { image: "/images/cosrx-snail-texture.jpg",       alt: "COSRX snail texture" },
  { image: "/images/fenty-eaze-arms-diverse.png",   alt: "Inclusive shades" },
];

// ── Brand logo slug map ────────────────────────────────────────────────────────
const BRAND_LOGO: Record<string, string> = {
  "Fenty Beauty":           "/images/brands/fenty-beauty.svg",
  "Huda Beauty":            "/images/brands/huda-beauty.svg",
  "Rare Beauty":            "/images/brands/rare-beauty.svg",
  "Charlotte Tilbury":      "/images/brands/charlotte-tilbury.svg",
  "Dior":                   "/images/brands/dior.svg",
  "Chanel":                 "/images/brands/chanel.svg",
  "Yves Saint Laurent":     "/images/brands/ysl.svg",
  "Gucci":                  "/images/brands/gucci.svg",
  "NARS":                   "/images/brands/nars.svg",
  "Anastasia Beverly Hills":"/images/brands/anastasia-beverly-hills.svg",
  "COSRX":                  "/images/brands/cosrx.svg",
  "Beauty of Joseon":       "/images/brands/beauty-of-joseon.svg",
  "Round Lab":              "/images/brands/round-lab.svg",
  "Anua":                   "/images/brands/anua.svg",
  "Aestura":                "/images/brands/aestura.svg",
  "Biodance":               "/images/brands/biodance.svg",
  "Kayali":                 "/images/brands/kayali.svg",
  "Valentino":              "/images/brands/valentino.svg",
  "Giorgio Armani":         "/images/brands/giorgio-armani.svg",
  "Burberry":               "/images/brands/burberry.svg",
  "Maison Margiela":        "/images/brands/maison-margiela.svg",
  "Tom Ford":               "/images/brands/tom-ford.svg",
  "Carolina Herrera":       "/images/brands/carolina-herrera.svg",
  "Lancôme":                "/images/brands/lancome.svg",
  "Sol de Janeiro":         "/images/brands/sol-de-janeiro.svg",
  "La Roche-Posay":         "/images/brands/la-roche-posay.svg",
  "Isdin":                  "/images/brands/isdin.svg",
  "Dove":                   "/images/brands/dove.svg",
  "The Body Shop":          "/images/brands/the-body-shop.svg",
  "L'Occitane":             "/images/brands/loccitane.svg",
  "Beauty Creations":       "/images/brands/beauty-creations.svg",
  "BH Cosmetics":           "/images/brands/bh-cosmetics.svg",
  "Bondi Sands":            "/images/brands/bondi-sands.svg",
  "e.l.f. Cosmetics":       "/images/brands/elf-cosmetics.svg",
  "ILIA Beauty":            "/images/brands/ilia-beauty.svg",
  "Johnson's":              "/images/brands/johnsons.svg",
  "Kevin & Coco":           "/images/brands/kevin-coco.svg",
  "Nuxe":                   "/images/brands/nuxe.svg",
  "Amara Beauty":           "/images/brands/amara-beauty.svg",
};

// ── Brand card helper ──────────────────────────────────────────────────────────
function BrandCard({ name, href }: { name: string; href: string }) {
  const [hov, setHov] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);
  const logoSrc = BRAND_LOGO[name];

  return (
    <Link
      href={href}
      style={{
        display: "flex", flexDirection: "column", alignItems: "center",
        gap: "10px", textDecoration: "none",
        border: `1px solid ${hov ? "#C8A45D" : "#e5e5e5"}`,
        borderRadius: "12px",
        background: "#fff",
        padding: "18px 12px 14px",
        transform: hov ? "translateY(-4px)" : "translateY(0)",
        boxShadow: hov ? "0 12px 32px rgba(0,0,0,0.1)" : "none",
        transition: "transform 0.25s ease, box-shadow 0.25s ease, border-color 0.2s ease",
        overflow: "hidden",
      }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
    >
      <div style={{
        width: "100%", height: "56px",
        display: "flex", alignItems: "center", justifyContent: "center",
        overflow: "hidden", background: "transparent",
      }}>
        {logoSrc && !logoFailed ? (
          <img
            src={logoSrc}
            alt={`${name} logo`}
            onError={() => setLogoFailed(true)}
            style={{
              maxWidth: "140px", maxHeight: "100%",
              objectFit: "contain",
              background: "transparent",
            }}
          />
        ) : (
          <span style={{
            fontSize: "13px", fontWeight: 700, color: "#1a1a1a",
            textAlign: "center", letterSpacing: "0.08em", textTransform: "uppercase",
            lineHeight: 1.2, padding: "0 4px",
          }}>
            {name}
          </span>
        )}
      </div>
      <span style={{
        fontSize: "10px", fontWeight: 600, color: hov ? "#C8A45D" : "#888",
        textAlign: "center", lineHeight: 1.3,
        letterSpacing: "0.04em", textTransform: "uppercase",
        transition: "color 0.2s ease",
        whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
        maxWidth: "100%",
      }}>
        {name}
      </span>
    </Link>
  );
}

// ── Horizontal carousel helper ────────────────────────────────────────────────
function ProductRow({ products: prods }: { products: ReturnType<typeof getBestSellers> }) {
  return (
    <div style={{ paddingLeft: "24px", overflowX: "auto", scrollbarWidth: "none", display: "flex", gap: "16px" }}>
      {prods.map((product) => (
        <div key={product.id} style={{ minWidth: "236px", width: "236px", flexShrink: 0 }}>
          <ProductCard product={product} />
        </div>
      ))}
      <div style={{ minWidth: "24px", flexShrink: 0 }} />
    </div>
  );
}

// ── Section header ────────────────────────────────────────────────────────────
function SectionHeader({
  title,
  subtitle,
  href,
  linkLabel = "Shop All",
}: {
  title: string;
  subtitle?: string;
  href: string;
  linkLabel?: string;
}) {
  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px 24px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <div>
          <h2 style={{ fontSize: "22px", fontWeight: 400, color: "#1a1a1a", margin: "0 0 4px", fontFamily: "Georgia, serif" }}>
            {title}
          </h2>
          {subtitle && (
            <p style={{ fontSize: "13px", color: "#888", margin: 0 }}>{subtitle}</p>
          )}
        </div>
        <Link
          href={href}
          style={{ fontSize: "12px", fontWeight: 600, color: "#1a1a1a", letterSpacing: "0.06em", textDecoration: "none", display: "flex", alignItems: "center", gap: "4px" }}
        >
          {linkLabel} <ChevronRight style={{ width: "13px", height: "13px" }} />
        </Link>
      </div>
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────
export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [email, setEmail] = useState("");

  const goTo = useCallback((idx: number) => {
    setCurrentSlide((idx + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => goTo(currentSlide + 1), 6000);
    return () => clearInterval(timer);
  }, [currentSlide, goTo]);

  const bestSellers      = getBestSellers().slice(0, 10);
  const bestSellerIds    = new Set(bestSellers.map(p => p.id));
  const newArrivals      = getNewArrivals().slice(0, 8);
  const makeupProducts   = getProductsByCategory("Makeup")
    .filter(p => !bestSellerIds.has(p.id))
    .slice(0, 10);
  const kbeautyProducts  = [
    ...getProductsByBrand("COSRX"),
    ...getProductsByBrand("Beauty of Joseon"),
    ...getProductsByBrand("Anua"),
    ...getProductsByBrand("Biodance"),
    ...getProductsByBrand("Aestura"),
  ].slice(0, 10);
  const fragranceProducts = getProductsByCategory("Perfume").slice(0, 10);
  const bodyProducts      = getProductsByCategory("Body Care").slice(0, 10);
  const brandNames        = getBrands();

  return (
    <div style={{ background: "#fff" }}>

      {/* ①  HERO ──────────────────────────────────────────────────────────── */}
      <section style={{ position: "relative", height: "100vh", minHeight: "560px", overflow: "hidden", background: "#111" }}>
        <AnimatePresence mode="sync">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            style={{ position: "absolute", inset: 0 }}
          >
            <img
              src={HERO_SLIDES[currentSlide].image}
              alt={HERO_SLIDES[currentSlide].headline}
              style={{
                width: "100%", height: "100%", objectFit: "cover",
                objectPosition: "center top",
                opacity: HERO_SLIDES[currentSlide].light ? 0.9 : 0.65,
              }}
            />
            <div style={{
              position: "absolute", inset: 0,
              background: HERO_SLIDES[currentSlide].light
                ? "linear-gradient(to right, rgba(0,0,0,0.55) 40%, transparent 70%)"
                : "linear-gradient(to right, rgba(0,0,0,0.65) 45%, transparent 75%)",
            }} />

            {/* Text — left aligned */}
            <div
              className="hero-text-box"
              style={{
              position: "absolute", bottom: 0, left: 0, right: 0,
              padding: "0 6% 10%",
              display: "flex", flexDirection: "column", gap: "14px", maxWidth: "640px",
            }}>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(255,255,255,0.75)", margin: 0 }}
              >
                {HERO_SLIDES[currentSlide].eyebrow}
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.35 }}
                style={{ fontSize: "clamp(42px, 7vw, 80px)", fontWeight: 300, lineHeight: 1.05, color: "#fff", margin: 0, fontFamily: "Georgia, serif", whiteSpace: "pre-line" }}
              >
                {HERO_SLIDES[currentSlide].headline}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.5 }}
                style={{ fontSize: "15px", color: "rgba(255,255,255,0.82)", margin: 0, lineHeight: 1.5 }}
              >
                {HERO_SLIDES[currentSlide].subtitle}
              </motion.p>
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.65 }}>
                <Link
                  href={HERO_SLIDES[currentSlide].link}
                  style={{
                    display: "inline-flex", alignItems: "center", gap: "8px",
                    background: "#fff", color: "#1a1a1a",
                    padding: "14px 28px", fontSize: "12px",
                    fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase",
                    textDecoration: "none",
                  }}
                >
                  {HERO_SLIDES[currentSlide].cta} <ArrowRight style={{ width: "14px", height: "14px" }} />
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Left arrow */}
        <button
          onClick={() => goTo(currentSlide - 1)}
          aria-label="Previous slide"
          className="hero-nav-arrow"
          style={{
            position: "absolute", left: "24px", top: "50%", transform: "translateY(-50%)",
            zIndex: 20, width: "44px", height: "44px",
            background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.35)",
            borderRadius: "50%", cursor: "pointer", display: "flex",
            alignItems: "center", justifyContent: "center",
            backdropFilter: "blur(4px)", color: "#fff",
            transition: "background 0.2s",
          }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.3)"; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.15)"; }}
        >
          <ChevronLeft style={{ width: "20px", height: "20px" }} />
        </button>

        {/* Right arrow */}
        <button
          onClick={() => goTo(currentSlide + 1)}
          aria-label="Next slide"
          className="hero-nav-arrow"
          style={{
            position: "absolute", right: "24px", top: "50%", transform: "translateY(-50%)",
            zIndex: 20, width: "44px", height: "44px",
            background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.35)",
            borderRadius: "50%", cursor: "pointer", display: "flex",
            alignItems: "center", justifyContent: "center",
            backdropFilter: "blur(4px)", color: "#fff",
            transition: "background 0.2s",
          }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.3)"; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.15)"; }}
        >
          <ChevronRight style={{ width: "20px", height: "20px" }} />
        </button>

        {/* Slide dots */}
        <div style={{ position: "absolute", bottom: "32px", right: "6%", display: "flex", gap: "8px", zIndex: 20 }}>
          {HERO_SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              style={{
                width: i === currentSlide ? "24px" : "8px", height: "8px",
                borderRadius: "4px", background: i === currentSlide ? "#fff" : "rgba(255,255,255,0.4)",
                border: "none", cursor: "pointer", padding: 0,
                transition: "all 0.3s ease",
              }}
            />
          ))}
        </div>
      </section>

      {/* ②  FEATURED BRANDS ─────────────────────────────────────────────────── */}
      <section style={{ background: "#fff", borderBottom: "1px solid #f0f0f0", padding: "56px 0" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "32px" }}>
            <h2 style={{ fontSize: "22px", fontWeight: 400, color: "#1a1a1a", margin: 0, fontFamily: "Georgia, serif" }}>
              Featured Brands
            </h2>
            <Link href="/brands" style={{ fontSize: "12px", fontWeight: 600, color: "#1a1a1a", letterSpacing: "0.06em", textDecoration: "none", display: "flex", alignItems: "center", gap: "4px" }}>
              All Brands <ChevronRight style={{ width: "13px", height: "13px" }} />
            </Link>
          </div>
          <div
            className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8"
            style={{ gap: "12px" }}
          >
            {brandNames.map((name) => {
              const href = `/shop?brand=${encodeURIComponent(name)}`;
              return (
                <BrandCard key={name} name={name} href={href} />
              );
            })}
          </div>
        </div>
      </section>

      {/* ③  SHOP BY CATEGORY — Visual tiles ─────────────────────────────────── */}
      <section style={{ background: "#fff", padding: "64px 24px" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "32px" }}>
            <h2 style={{ fontSize: "22px", fontWeight: 400, color: "#1a1a1a", margin: 0, fontFamily: "Georgia, serif" }}>
              Shop By Category
            </h2>
            <Link href="/shop" style={{ fontSize: "12px", fontWeight: 600, color: "#1a1a1a", letterSpacing: "0.06em", textDecoration: "none", display: "flex", alignItems: "center", gap: "4px" }}>
              View All <ChevronRight style={{ width: "13px", height: "13px" }} />
            </Link>
          </div>
          <div className="home-category-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "12px" }}>
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.label}
                href={cat.href}
                style={{ position: "relative", aspectRatio: "3/4", overflow: "hidden", display: "block", textDecoration: "none", background: "#f5f5f5" }}
              >
                <img
                  src={cat.image}
                  alt={cat.label}
                  style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.6s ease" }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLImageElement).style.transform = "scale(1.05)"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLImageElement).style.transform = "scale(1)"; }}
                />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 60%)" }} />
                <div style={{ position: "absolute", bottom: "20px", left: 0, right: 0, textAlign: "center" }}>
                  <p style={{ fontSize: "15px", fontWeight: 700, color: "#fff", letterSpacing: "0.08em", textTransform: "uppercase", margin: 0 }}>
                    {cat.label}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ④  BEST SELLERS ─────────────────────────────────────────────────────── */}
      <section style={{ background: "#fafafa", padding: "64px 0", borderTop: "1px solid #f0f0f0" }}>
        <SectionHeader title="Best Sellers" subtitle="Our most-loved products, loved by the community." href="/best-sellers" linkLabel="View All" />
        <ProductRow products={bestSellers} />
      </section>

      {/* ⑤  MAKEUP COLLECTION ────────────────────────────────────────────────── */}
      <section style={{ background: "#fff", padding: "64px 0", borderTop: "1px solid #f0f0f0" }}>
        <SectionHeader
          title="Makeup Collection"
          subtitle="Foundation, lip, eye and glow essentials from the world's top brands."
          href="/shop?category=Makeup"
        />
        <ProductRow products={makeupProducts} />
      </section>

      {/* ⑥  KOREAN SKINCARE ──────────────────────────────────────────────────── */}
      <section style={{ background: "#fafafa", padding: "64px 0", borderTop: "1px solid #f0f0f0" }}>
        <SectionHeader
          title="Korean Skincare"
          subtitle="COSRX · Beauty of Joseon · Anua · Biodance · Aestura"
          href="/shop?category=Skincare"
        />
        <ProductRow products={kbeautyProducts} />
      </section>

      {/* ⑦  NEW ARRIVALS ─────────────────────────────────────────────────────── */}
      <section style={{ background: "#fff", padding: "64px 0", borderTop: "1px solid #f0f0f0" }}>
        <SectionHeader title="New Arrivals" subtitle="Fresh drops — be the first to discover the latest launches." href="/new-arrivals" linkLabel="View All" />
        <ProductRow products={newArrivals} />
      </section>

      {/* ⑧  FRAGRANCE COLLECTION ─────────────────────────────────────────────── */}
      {fragranceProducts.length > 0 && (
        <section style={{ background: "#fafafa", padding: "64px 0", borderTop: "1px solid #f0f0f0" }}>
          <SectionHeader
            title="Luxury Fragrance"
            subtitle="Find your signature scent from Dior, Chanel, YSL, Kayali and more."
            href="/shop?category=Perfume"
          />
          <ProductRow products={fragranceProducts} />
        </section>
      )}

      {/* ⑨  BODY CARE COLLECTION ─────────────────────────────────────────────── */}
      {bodyProducts.length > 0 && (
        <section style={{ background: "#fff", padding: "64px 0", borderTop: "1px solid #f0f0f0" }}>
          <SectionHeader
            title="Body Care"
            subtitle="Glow from head to toe with nourishing body lotions, oils and mists."
            href="/shop?category=Body+Care"
          />
          <ProductRow products={bodyProducts} />
        </section>
      )}

      {/* ⑩  BEAUTY SERVICES ──────────────────────────────────────────────────── */}
      <section style={{ background: "#fff", padding: "80px 24px", borderTop: "1px solid #f0f0f0" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <h2 style={{ fontSize: "22px", fontWeight: 400, color: "#1a1a1a", margin: "0 0 10px", fontFamily: "Georgia, serif" }}>
              Our Beauty Services
            </h2>
            <p style={{ fontSize: "14px", color: "#888", margin: 0 }}>
              Personalised tools and expert guidance — made for East Africa.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" }}>
            {SERVICES.map(({ Icon, title, desc, cta, href }) => (
              <div key={title} style={{ border: "1px solid #e5e5e5", padding: "36px 28px", display: "flex", flexDirection: "column", gap: "14px", background: "#fafafa" }}>
                <div style={{ width: "44px", height: "44px", background: "#1a1a1a", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Icon style={{ width: "18px", height: "18px", color: "#fff" }} />
                </div>
                <h3 style={{ fontSize: "15px", fontWeight: 700, color: "#1a1a1a", margin: 0 }}>{title}</h3>
                <p style={{ fontSize: "13px", color: "#666", lineHeight: 1.65, margin: 0, flex: 1 }}>{desc}</p>
                <Link
                  href={href}
                  style={{
                    display: "inline-flex", alignItems: "center", gap: "6px",
                    fontSize: "12px", fontWeight: 700, color: "#1a1a1a",
                    letterSpacing: "0.06em", textDecoration: "none",
                    textTransform: "uppercase",
                    borderBottom: "1px solid #1a1a1a", paddingBottom: "2px",
                    width: "fit-content",
                  }}
                >
                  {cta} <ArrowRight style={{ width: "12px", height: "12px" }} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ⑪  TESTIMONIALS ─────────────────────────────────────────────────────── */}
      <section style={{ background: "#fafafa", padding: "80px 24px", borderTop: "1px solid #f0f0f0" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "22px", fontWeight: 400, color: "#1a1a1a", margin: "0 0 40px", textAlign: "center", fontFamily: "Georgia, serif" }}>
            What Our Customers Say
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }}>
            {TESTIMONIALS.map((t) => (
              <div key={t.name} style={{ background: "#fff", border: "1px solid #e5e5e5", padding: "28px 24px" }}>
                <div style={{ display: "flex", gap: "3px", marginBottom: "16px" }}>
                  {[...Array(5)].map((_, i) => (
                    <span key={i} style={{ fontSize: "14px", color: "#c9a84c" }}>★</span>
                  ))}
                </div>
                <p style={{ fontSize: "14px", lineHeight: 1.7, color: "#555", margin: "0 0 20px", fontStyle: "italic" }}>
                  "{t.text}"
                </p>
                <div style={{ borderTop: "1px solid #f0f0f0", paddingTop: "14px" }}>
                  <p style={{ fontSize: "13px", fontWeight: 700, color: "#1a1a1a", margin: "0 0 2px" }}>{t.name}</p>
                  <p style={{ fontSize: "12px", color: "#888", margin: 0 }}>{t.city}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ⑫  INSTAGRAM / UGC GALLERY ──────────────────────────────────────────── */}
      <section style={{ background: "#fff", padding: "80px 24px", borderTop: "1px solid #f0f0f0" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "40px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", marginBottom: "10px" }}>
              <Instagram style={{ width: "18px", height: "18px", color: "#c9a84c" }} />
              <p style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", color: "#c9a84c", margin: 0 }}>
                @amarabeauty
              </p>
            </div>
            <h2 style={{ fontSize: "22px", fontWeight: 400, color: "#1a1a1a", margin: "0 0 10px", fontFamily: "Georgia, serif" }}>
              Beauty in Real Life
            </h2>
            <p style={{ fontSize: "14px", color: "#888", margin: 0 }}>
              Join our community — tag us to be featured.
            </p>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(6, 1fr)",
            gap: "8px",
          }}>
            {INSTAGRAM_GRID.map((item, i) => (
              <div
                key={i}
                style={{
                  position: "relative",
                  aspectRatio: "1/1",
                  overflow: "hidden",
                  background: "#f5f5f5",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  const overlay = e.currentTarget.querySelector(".ig-overlay") as HTMLDivElement;
                  if (overlay) overlay.style.opacity = "1";
                }}
                onMouseLeave={(e) => {
                  const overlay = e.currentTarget.querySelector(".ig-overlay") as HTMLDivElement;
                  if (overlay) overlay.style.opacity = "0";
                }}
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.4s ease" }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLImageElement).style.transform = "scale(1.06)"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLImageElement).style.transform = "scale(1)"; }}
                />
                <div
                  className="ig-overlay"
                  style={{
                    position: "absolute", inset: 0,
                    background: "rgba(0,0,0,0.4)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    opacity: 0,
                    transition: "opacity 0.25s",
                  }}
                >
                  <Instagram style={{ width: "24px", height: "24px", color: "#fff" }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ⑬  TRUST BAR ────────────────────────────────────────────────────────── */}
      <section style={{ background: "#1a1a1a", padding: "40px 24px" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "24px", textAlign: "center" }}>
            {[
              { Icon: ShieldCheck, title: "100% Authentic",   desc: "Guaranteed originals" },
              { Icon: Truck,        title: "Fast Delivery",    desc: "Across East Africa" },
              { Icon: CreditCard,   title: "Secure Payments",  desc: "ZAAD, eDahab & more" },
              { Icon: RotateCcw,    title: "Free Returns",     desc: "Easy 7-day returns" },
            ].map(({ Icon, title, desc }) => (
              <div key={title} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "10px" }}>
                <Icon style={{ width: "20px", height: "20px", color: "#fff" }} />
                <div>
                  <p style={{ fontSize: "13px", fontWeight: 700, color: "#fff", margin: "0 0 3px", letterSpacing: "0.04em" }}>{title}</p>
                  <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.55)", margin: 0 }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ⑭  BEAUTY QUIZ CTA ─────────────────────────────────────────────────── */}
      <section style={{ background: "#1a1a1a", padding: "80px 24px", textAlign: "center" }}>
        <p style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.3em", textTransform: "uppercase", color: "#d4af37", margin: "0 0 16px" }}>
          Beauty Quiz
        </p>
        <h2 style={{ fontSize: "clamp(28px, 5vw, 40px)", fontWeight: 400, color: "#fff", margin: "0 0 16px", fontFamily: "Georgia, serif" }}>
          Find Your Perfect Routine
        </h2>
        <p style={{ fontSize: "15px", color: "rgba(255,255,255,0.65)", margin: "0 auto 36px", maxWidth: "520px", lineHeight: 1.65 }}>
          Answer a few quick questions and discover products matched to your skin, tone and beauty goals.
        </p>
        <Link
          href="/shade-matching"
          style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            background: "#fff", color: "#1a1a1a",
            padding: "15px 32px",
            fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase",
            textDecoration: "none", borderRadius: "2px",
            transition: "background 0.2s, color 0.2s",
          }}
          onMouseEnter={(e) => { const el = e.currentTarget as HTMLAnchorElement; el.style.background = "#d4af37"; el.style.color = "#1a1a1a"; }}
          onMouseLeave={(e) => { const el = e.currentTarget as HTMLAnchorElement; el.style.background = "#fff"; el.style.color = "#1a1a1a"; }}
        >
          Start Quiz <ArrowRight style={{ width: "14px", height: "14px" }} />
        </Link>
      </section>

      {/* ⑮  NEWSLETTER ───────────────────────────────────────────────────────── */}
      <section style={{ background: "#fff", padding: "80px 24px", borderTop: "1px solid #f0f0f0" }}>
        <div style={{ maxWidth: "520px", margin: "0 auto", textAlign: "center" }}>
          <p style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "#888", margin: "0 0 12px" }}>
            Stay in the loop
          </p>
          <h2 style={{ fontSize: "28px", fontWeight: 400, color: "#1a1a1a", margin: "0 0 12px", fontFamily: "Georgia, serif" }}>
            Beauty delivered to your inbox
          </h2>
          <p style={{ fontSize: "14px", color: "#888", margin: "0 0 28px", lineHeight: 1.6 }}>
            Be the first to know about new arrivals, exclusive offers, and beauty tips curated for East Africa.
          </p>
          <form
            onSubmit={(e) => { e.preventDefault(); setEmail(""); }}
            style={{ display: "flex", gap: "0", border: "1px solid #1a1a1a" }}
          >
            <input
              type="email"
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{
                flex: 1, padding: "14px 16px",
                border: "none", outline: "none",
                fontSize: "13px", color: "#1a1a1a",
                background: "#fff",
              }}
            />
            <button
              type="submit"
              style={{
                padding: "14px 20px",
                background: "#1a1a1a", color: "#fff",
                border: "none", cursor: "pointer",
                fontSize: "12px", fontWeight: 700,
                letterSpacing: "0.08em", textTransform: "uppercase",
                flexShrink: 0,
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "#333"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "#1a1a1a"; }}
            >
              Subscribe
            </button>
          </form>
          <p style={{ fontSize: "11px", color: "#aaa", margin: "12px 0 0" }}>
            Unsubscribe anytime. No spam, ever.
          </p>
        </div>
      </section>

    </div>
  );
}
