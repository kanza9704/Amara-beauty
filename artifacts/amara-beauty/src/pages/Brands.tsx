import { Link } from "wouter";
import { ChevronRight } from "lucide-react";

const BRAND_DATA = [
  {
    name: "Anastasia Beverly Hills",
    slug: "anastasia-beverly-hills",
    category: "Makeup",
    description:
      "The global leader in brow innovation. ABH creates precise brow products, vibrant eyeshadow palettes, and bold beauty essentials loved by artists worldwide.",
  },
  {
    name: "Aestura",
    slug: "aestura",
    category: "Korean Skincare",
    description:
      "A Korean dermocosmetic brand designed for sensitive, compromised skin barriers — hypoallergenic formulas with clinically backed calming ingredients.",
  },
  {
    name: "Anua",
    slug: "anua",
    category: "Korean Skincare",
    description:
      "Gentle skincare powered by Heartleaf and Mugwort. Beloved across Asia for soothing cleansers and toners that calm redness and sensitivity.",
  },
  {
    name: "Beauty of Joseon",
    slug: "beauty-of-joseon",
    category: "Korean Skincare",
    description:
      "Inspired by Joseon Dynasty beauty rituals. Blends traditional Asian ingredients like ginseng, rice, and mugwort with modern K-beauty science.",
  },
  {
    name: "Biodance",
    slug: "biodance",
    category: "Korean Skincare",
    description:
      "Home of the viral Bio-Collagen Real Deep Mask — an ultra-hydrating overnight mask that visibly melts into skin, leaving a glass-skin finish.",
  },
  {
    name: "COSRX",
    slug: "cosrx",
    category: "Korean Skincare",
    description:
      "Science-first Korean skincare with clean, effective formulas. Known for the iconic Snail 96 Mucin Essence, AHA/BHA toner, and gentle acne treatments.",
  },
  {
    name: "Charlotte Tilbury",
    slug: "charlotte-tilbury",
    category: "Luxury Makeup",
    description:
      "British luxury beauty by Charlotte Tilbury. Known for Hollywood Flawless Filter, Pillow Talk, and effortlessly glamorous products used backstage at fashion weeks worldwide.",
  },
  {
    name: "Dior Beauty",
    slug: "dior",
    category: "Luxury",
    description:
      "The house of Dior brings haute couture elegance to beauty — from iconic Miss Dior fragrances to Rouge Dior lipsticks and Sauvage cologne.",
  },
  {
    name: "Fenty Beauty",
    slug: "fenty-beauty",
    category: "Makeup",
    description:
      "Founded by Rihanna, Fenty Beauty shattered industry norms with 50 inclusive shades of Pro Filt'r Foundation. Beauty for all — no exceptions.",
  },
  {
    name: "Huda Beauty",
    slug: "huda-beauty",
    category: "Makeup",
    description:
      "Dubai-born empire by influencer Huda Kattan. Iconic for dramatic eyeshadow palettes, FauxFilter full-coverage foundation, and viral Lip Contour liners.",
  },
  {
    name: "Rare Beauty",
    slug: "rare-beauty",
    category: "Makeup",
    description:
      "Selena Gomez's inclusive beauty brand. Soft Pinch blushes and Positive Light highlighters deliver buildable, universally flattering colour with a clean formula.",
  },
];

const grouped = BRAND_DATA.reduce<Record<string, typeof BRAND_DATA>>((acc, b) => {
  const l = b.name.charAt(0).toUpperCase();
  if (!acc[l]) acc[l] = [];
  acc[l].push(b);
  return acc;
}, {});
const letters = Object.keys(grouped).sort();
const ALL_LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

export default function Brands() {
  return (
    <div style={{ background: "#fff", minHeight: "100vh" }}>

      {/* Page header */}
      <div style={{ background: "#fafafa", borderBottom: "1px solid #f0f0f0", padding: "72px 24px 56px", textAlign: "center" }}>
        <p style={{ fontSize: "11px", letterSpacing: "0.16em", textTransform: "uppercase", color: "#bbb", margin: "0 0 14px" }}>
          Explore
        </p>
        <h1 style={{ fontSize: "clamp(36px,6vw,52px)", fontWeight: 300, fontFamily: "Georgia, serif", color: "#1a1a1a", margin: "0 0 14px" }}>
          Our Brands
        </h1>
        <p style={{ fontSize: "15px", color: "#888", margin: "0 auto", maxWidth: "480px", lineHeight: 1.7 }}>
          Authentic originals from the world's most celebrated beauty brands — delivered straight to East Africa.
        </p>
      </div>

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "40px 24px 80px" }}>

        {/* A–Z index strip */}
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "4px", paddingBottom: "32px", marginBottom: "48px", borderBottom: "1px solid #f0f0f0" }}>
          {ALL_LETTERS.map((l) => {
            const active = !!grouped[l];
            return (
              <a
                key={l}
                href={active ? `#brand-${l}` : undefined}
                style={{
                  width: "30px", height: "30px",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "13px", fontWeight: 700,
                  color: active ? "#1a1a1a" : "#d5d5d5",
                  textDecoration: "none",
                  cursor: active ? "pointer" : "default",
                  transition: "color 0.1s",
                }}
                onMouseEnter={(e) => { if (active) (e.currentTarget as HTMLElement).style.color = "#b8860b"; }}
                onMouseLeave={(e) => { if (active) (e.currentTarget as HTMLElement).style.color = "#1a1a1a"; }}
              >
                {l}
              </a>
            );
          })}
        </div>

        {/* Brand sections */}
        {letters.map((letter) => (
          <div key={letter} id={`brand-${letter}`} style={{ marginBottom: "56px", scrollMarginTop: "80px" }}>
            {/* Letter heading */}
            <div style={{ display: "flex", alignItems: "center", gap: "20px", marginBottom: "24px" }}>
              <span style={{ fontSize: "36px", fontFamily: "Georgia, serif", fontWeight: 300, color: "#1a1a1a", lineHeight: 1, flexShrink: 0 }}>
                {letter}
              </span>
              <div style={{ flex: 1, height: "1px", background: "#f0f0f0" }} />
            </div>

            {/* Brand cards */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "16px" }}>
              {grouped[letter].map((brand) => (
                <div
                  key={brand.name}
                  style={{ border: "1px solid #e8e8e8", padding: "28px 24px", display: "flex", flexDirection: "column", gap: "10px", transition: "border-color 0.15s, box-shadow 0.15s" }}
                  onMouseEnter={(e) => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "#1a1a1a"; el.style.boxShadow = "0 4px 20px rgba(0,0,0,0.07)"; }}
                  onMouseLeave={(e) => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "#e8e8e8"; el.style.boxShadow = "none"; }}
                >
                  <span style={{ fontSize: "10px", letterSpacing: "0.12em", textTransform: "uppercase", color: "#bbb", fontWeight: 600 }}>
                    {brand.category}
                  </span>
                  <h2 style={{ fontSize: "20px", fontFamily: "Georgia, serif", fontWeight: 400, color: "#1a1a1a", margin: 0 }}>
                    {brand.name}
                  </h2>
                  <p style={{ fontSize: "14px", color: "#666", lineHeight: 1.7, margin: 0, flex: 1 }}>
                    {brand.description}
                  </p>
                  <Link
                    href={`/brand/${brand.slug}`}
                    style={{
                      marginTop: "8px",
                      display: "inline-flex", alignItems: "center", gap: "4px",
                      fontSize: "12px", fontWeight: 700, letterSpacing: "0.07em",
                      textTransform: "uppercase", color: "#1a1a1a", textDecoration: "none",
                      borderBottom: "1px solid #1a1a1a", paddingBottom: "2px", width: "fit-content",
                      transition: "opacity 0.15s",
                    }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.opacity = "0.6"; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.opacity = "1"; }}
                  >
                    Shop All {brand.name} <ChevronRight style={{ width: "12px", height: "12px" }} />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
