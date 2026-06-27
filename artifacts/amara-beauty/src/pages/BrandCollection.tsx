import { useParams, useLocation } from "wouter";
import { getProductsByBrand, getBrands } from "../data/products";
import ProductCard from "../components/ProductCard";
import { ArrowLeft } from "lucide-react";
import { Link } from "wouter";

const BRAND_INFO: Record<string, { name: string; description: string; image: string; theme: string; textColor: string; origin?: string; founded?: string }> = {
  "fenty-beauty": {
    name: "Fenty Beauty",
    description: "Founded by Rihanna in 2017, Fenty Beauty revolutionized the beauty industry with its groundbreaking 40-shade Pro Filt'r Foundation. Known for its inclusive shade ranges, high-performance formulas, and boundary-breaking campaigns.",
    image: "/images/collection-fenty.png",
    theme: "bg-[#14120f]",
    textColor: "text-[#d4af37]",
    origin: "USA",
    founded: "2017",
  },
  "huda-beauty": {
    name: "Huda Beauty",
    description: "Founded by Huda Kattan, a self-taught makeup artist turned global beauty icon. Huda Beauty is synonymous with bold, glamorous looks and professional-grade formulas loved across the Middle East, East Africa, and beyond.",
    image: "/images/collection-huda.png",
    theme: "bg-[#1a1315]",
    textColor: "text-[#e5b3b7]",
    origin: "UAE",
    founded: "2013",
  },
  "cosrx": {
    name: "COSRX",
    description: "A Korean skincare brand beloved worldwide for its gentle, effective formulas packed with skin-loving ingredients like snail mucin, niacinamide, and centella asiatica. Perfect for sensitive and troubled skin types.",
    image: "/images/collection-skincare.png",
    theme: "bg-[#151715]",
    textColor: "text-[#c5d8c5]",
    origin: "South Korea",
    founded: "2013",
  },
  "beauty-of-joseon": {
    name: "Beauty of Joseon",
    description: "Inspired by the skincare rituals of the Joseon Dynasty, this Korean brand blends ancient wisdom with modern science. Their bestselling Relief Sun and Glow Serum have achieved global cult status.",
    image: "/images/collection-skincare.png",
    theme: "bg-[#1f1e1c]",
    textColor: "text-[#e8e2d3]",
    origin: "South Korea",
    founded: "2010",
  },
  "charlotte-tilbury": {
    name: "Charlotte Tilbury",
    description: "Founded by celebrity makeup artist Charlotte Tilbury, the brand promises to make everyone look and feel like the best version of themselves. Known for the Magic Cream, Hollywood Flawless Filter, and iconic Pillow Talk collection.",
    image: "/images/collection-makeup.png",
    theme: "bg-[#2a1b1e]",
    textColor: "text-[#f5d0d6]",
    origin: "UK",
    founded: "2013",
  },
  "anastasia-beverly-hills": {
    name: "Anastasia Beverly Hills",
    description: "The go-to brand for flawless brows, ABH has expanded into a full luxury makeup brand beloved by makeup artists and enthusiasts worldwide. Known for Dipbrow Pomade, setting powders, and eyeshadow palettes.",
    image: "/images/collection-makeup.png",
    theme: "bg-black",
    textColor: "text-white",
    origin: "USA",
    founded: "1997",
  },
  "anua": {
    name: "Anua",
    description: "A clean Korean skincare brand inspired by nature. Anua's hero ingredient — heartleaf — is a powerful natural anti-inflammatory that calms redness, controls sebum, and keeps skin balanced. Beloved by glass-skin enthusiasts globally.",
    image: "/images/collection-skincare.png",
    theme: "bg-[#1a1f1a]",
    textColor: "text-[#c9dac9]",
    origin: "South Korea",
    founded: "2019",
  },
  "aestura": {
    name: "Aestura",
    description: "A dermatologist-developed Korean skincare brand designed for sensitive, barrier-compromised skin. Aestura's AtoBarrier365 Cream is a bestselling formula trusted by dermatologists and sensitive-skin sufferers alike.",
    image: "/images/collection-skincare.png",
    theme: "bg-[#1a1c22]",
    textColor: "text-[#c5cfe0]",
    origin: "South Korea",
    founded: "2005",
  },
  "biodance": {
    name: "Biodance",
    description: "The viral K-beauty brand behind the collagen bio-cellulose mask that took the internet by storm. Biodance's innovative sheet masks and skin-conditioning formulas deliver spa-level hydration and glow in minutes.",
    image: "/images/collection-skincare.png",
    theme: "bg-[#1f1720]",
    textColor: "text-[#e8c8e8]",
    origin: "South Korea",
    founded: "2018",
  },
  "rare-beauty": {
    name: "Rare Beauty",
    description: "Founded by Selena Gomez with a mission to break down unrealistic beauty standards. Rare Beauty's Soft Pinch Liquid Blush became a global phenomenon. The brand is known for its buildable, natural-looking formulas and positive community.",
    image: "/images/collection-makeup.png",
    theme: "bg-[#1e1619]",
    textColor: "text-[#e8c0c8]",
    origin: "USA",
    founded: "2020",
  },
  "nars": {
    name: "NARS",
    description: "Founded by François Nars in 1994, NARS is celebrated for its sophisticated colour cosmetics, iconic blushes, and the cult-favourite Radiant Creamy Concealer. The brand's editorial aesthetic is instantly recognisable worldwide.",
    image: "/images/collection-makeup.png",
    theme: "bg-[#0f0f0f]",
    textColor: "text-[#e0e0e0]",
    origin: "USA",
    founded: "1994",
  },
  "sol-de-janeiro": {
    name: "Sol de Janeiro",
    description: "Inspired by the warmth and beauty rituals of Brazil, Sol de Janeiro creates indulgent body care that delights the senses. Their Bum Bum Cream and Brazilian Crush Cheirosa fragrances have become global bestsellers.",
    image: "/images/collection-makeup.png",
    theme: "bg-[#1a1208]",
    textColor: "text-[#f5d080]",
    origin: "Brazil / USA",
    founded: "2015",
  },
  "lancome": {
    name: "Lancôme",
    description: "One of the world's most iconic luxury French beauty houses. Lancôme is synonymous with elegance, femininity, and cutting-edge innovation across skincare, foundation, and the legendary La Vie Est Belle fragrance.",
    image: "/images/collection-makeup.png",
    theme: "bg-[#1f1015]",
    textColor: "text-[#f5c0cc]",
    origin: "France",
    founded: "1935",
  },
  "dior": {
    name: "Dior Beauty",
    description: "Maison Christian Dior's beauty line captures the elegance and artistry of haute couture. From Miss Dior fragrance to the iconic Rouge Dior lipstick, each product is a masterpiece of French luxury craftsmanship.",
    image: "/images/collection-makeup.png",
    theme: "bg-[#0e0e14]",
    textColor: "text-[#d0c8f5]",
    origin: "France",
    founded: "1946",
  },
  "ysl": {
    name: "Yves Saint Laurent Beauty",
    description: "YSL Beauty embodies the bold, rebellious spirit of Yves Saint Laurent himself. From Black Opium fragrance to the iconic Touche Éclat radiance pen and Rouge Pur Couture lipsticks, YSL is pure Parisian glamour.",
    image: "/images/collection-makeup.png",
    theme: "bg-[#1a1508]",
    textColor: "text-[#f0d060]",
    origin: "France",
    founded: "1978",
  },
};

export default function BrandCollection() {
  const params = useParams<{ brandSlug: string }>();
  const [, setLocation] = useLocation();

  if (!params.brandSlug) {
    setLocation("/shop");
    return null;
  }

  const slug = params.brandSlug.toLowerCase();

  let brandData = BRAND_INFO[slug];
  let actualBrandName = "";

  if (brandData) {
    actualBrandName = brandData.name;
  } else {
    const brands = getBrands();
    const matchedBrand = brands.find(b => b.toLowerCase().replace(/\s+/g, "-") === slug);
    if (matchedBrand) {
      actualBrandName = matchedBrand;
      brandData = {
        name: matchedBrand,
        description: `Explore the complete collection of luxury products from ${matchedBrand}.`,
        image: "/images/hero-bg.png",
        theme: "bg-black",
        textColor: "text-white",
      };
    } else {
      setLocation("/brands");
      return null;
    }
  }

  const brandProducts = getProductsByBrand(actualBrandName);

  return (
    <div className="min-h-screen bg-white">
      {/* ── Brand Hero ────────────────────────────── */}
      <div className={`${brandData.theme} relative overflow-hidden`} style={{ minHeight: "340px" }}>
        <div
          className="absolute inset-0 opacity-20 bg-cover bg-center"
          style={{ backgroundImage: `url(${brandData.image})` }}
        />
        <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 py-20" style={{ minHeight: "340px" }}>
          <Link href="/brands" className={`flex items-center gap-2 text-sm font-medium mb-10 opacity-60 hover:opacity-100 transition-opacity ${brandData.textColor}`}>
            <ArrowLeft className="w-4 h-4" />
            All Brands
          </Link>

          {(brandData.origin || brandData.founded) && (
            <div className="flex items-center gap-3 mb-4">
              {brandData.origin && (
                <span className={`text-xs uppercase tracking-widest font-semibold opacity-60 ${brandData.textColor}`}>
                  {brandData.origin}
                </span>
              )}
              {brandData.origin && brandData.founded && (
                <span className={`opacity-30 ${brandData.textColor}`}>·</span>
              )}
              {brandData.founded && (
                <span className={`text-xs uppercase tracking-widest font-semibold opacity-60 ${brandData.textColor}`}>
                  Est. {brandData.founded}
                </span>
              )}
            </div>
          )}

          <h1 className={`text-5xl md:text-6xl font-serif font-light mb-5 tracking-wide ${brandData.textColor}`}>
            {brandData.name}
          </h1>
          <p className={`max-w-xl text-sm leading-relaxed opacity-75 ${brandData.textColor}`}>
            {brandData.description}
          </p>

          <div className={`mt-8 text-xs uppercase tracking-widest font-semibold opacity-50 ${brandData.textColor}`}>
            {brandProducts.length} Product{brandProducts.length !== 1 ? "s" : ""}
          </div>
        </div>
      </div>

      {/* ── Products ──────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        {brandProducts.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-muted-foreground text-lg mb-6">No products available for this brand yet.</p>
            <Link href="/shop" className="text-sm font-semibold uppercase tracking-widest underline underline-offset-4">
              Explore All Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {brandProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>

      {/* ── Explore More Brands ───────────────────── */}
      <div className="border-t border-border py-12 text-center">
        <p className="text-sm text-muted-foreground mb-4">Discover more luxury brands</p>
        <Link
          href="/brands"
          className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest bg-foreground text-background px-8 py-3 hover:opacity-90 transition-opacity"
        >
          All Brands
        </Link>
      </div>
    </div>
  );
}
