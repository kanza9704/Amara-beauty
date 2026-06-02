import { useParams, useLocation } from "wouter";
import { getProductsByBrand, getBrands } from "../data/products";
import ProductCard from "../components/ProductCard";
import { ArrowLeft } from "lucide-react";
import { Link } from "wouter";

const BRAND_INFO: Record<string, { name: string, description: string, image: string, theme: string, textColor: string }> = {
  "fenty-beauty": {
    name: "Fenty Beauty",
    description: "Founded by Rihanna in 2017, Fenty Beauty revolutionized the beauty industry with its groundbreaking 40-shade Pro Filt'r Foundation. Known for its inclusive shade ranges and high-performance formulas.",
    image: "/images/collection-fenty.png",
    theme: "bg-[#14120f]",
    textColor: "text-[#d4af37]"
  },
  "huda-beauty": {
    name: "Huda Beauty",
    description: "Founded by Huda Kattan, a self-taught makeup artist turned global beauty icon. Huda Beauty is synonymous with bold, glamorous looks and professional-grade formulas.",
    image: "/images/collection-huda.png",
    theme: "bg-[#1a1315]",
    textColor: "text-[#e5b3b7]"
  },
  "cosrx": {
    name: "COSRX",
    description: "A Korean skincare brand beloved worldwide for its gentle, effective formulas packed with skin-loving ingredients like snail mucin, niacinamide, and centella asiatica.",
    image: "/images/collection-skincare.png",
    theme: "bg-[#151715]",
    textColor: "text-[#c5d8c5]"
  },
  "beauty-of-joseon": {
    name: "Beauty of Joseon",
    description: "Inspired by the skincare rituals of the Joseon Dynasty, this Korean brand blends ancient wisdom with modern science. Their bestselling sun cream has achieved cult status worldwide.",
    image: "/images/collection-skincare.png",
    theme: "bg-[#1f1e1c]",
    textColor: "text-[#e8e2d3]"
  },
  "charlotte-tilbury": {
    name: "Charlotte Tilbury",
    description: "Founded by celebrity makeup artist Charlotte Tilbury, the brand promises to make women look and feel like the best version of themselves with magical, iconic products.",
    image: "/images/collection-makeup.png",
    theme: "bg-[#2a1b1e]",
    textColor: "text-[#f5d0d6]"
  },
  "anastasia-beverly-hills": {
    name: "Anastasia Beverly Hills",
    description: "The go-to brand for flawless brows, ABH has expanded into a full luxury makeup brand beloved by makeup artists and enthusiasts worldwide.",
    image: "/images/collection-makeup.png",
    theme: "bg-black",
    textColor: "text-white"
  }
};

export default function BrandCollection() {
  const params = useParams<{ brandSlug: string }>();
  const [, setLocation] = useLocation();
  
  if (!params.brandSlug) {
    setLocation("/shop");
    return null;
  }

  const slug = params.brandSlug.toLowerCase();
  
  // Try to find exact match in BRAND_INFO or derive it
  let brandData = BRAND_INFO[slug];
  let actualBrandName = "";

  if (brandData) {
    actualBrandName = brandData.name;
  } else {
    // If not in standard dict, try to find matching brand in products
    const brands = getBrands();
    const matchedBrand = brands.find(b => b.toLowerCase().replace(/\s+/g, '-') === slug);
    if (matchedBrand) {
      actualBrandName = matchedBrand;
      brandData = {
        name: matchedBrand,
        description: "Explore the complete collection of luxury products from " + matchedBrand + ".",
        image: "/images/hero-bg.png",
        theme: "bg-black",
        textColor: "text-white"
      };
    } else {
      setLocation("/shop");
      return null;
    }
  }

  const products = getProductsByBrand(actualBrandName);

  return (
    <div className="flex flex-col min-h-screen bg-background">
      
      {/* Brand Hero */}
      <section className={`relative w-full h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden ${brandData.theme}`}>
        <img 
          src={brandData.image} 
          alt={brandData.name} 
          className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
        
        <div className="relative z-10 container mx-auto px-4 flex flex-col items-center text-center pt-20">
          <Link href="/shop" className="absolute top-0 left-4 flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors text-sm uppercase tracking-widest font-bold">
            <ArrowLeft className="w-4 h-4" /> Back to Shop
          </Link>
          
          <h1 className={`text-6xl md:text-8xl font-serif mb-6 drop-shadow-xl ${brandData.textColor}`}>
            {brandData.name}
          </h1>
          <p className="text-lg md:text-xl text-foreground/80 max-w-2xl leading-relaxed mx-auto">
            {brandData.description}
          </p>
        </div>
      </section>

      {/* Brand Products */}
      <section className="py-24 container mx-auto px-4">
        <div className="flex justify-between items-end mb-12 border-b border-border pb-6">
          <h2 className="text-2xl md:text-3xl font-serif text-foreground">The Complete Collection</h2>
          <span className="text-sm font-bold uppercase tracking-widest text-muted-foreground">{products.length} Products</span>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-muted-foreground text-lg font-serif">No products found for this brand.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 gap-y-12">
            {products.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

    </div>
  );
}