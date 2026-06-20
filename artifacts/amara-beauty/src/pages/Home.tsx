import { useState, useEffect } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { getFeaturedProducts, getNewArrivals, getProductsByBrand } from "../data/products";
import ProductCard from "../components/ProductCard";
import { ShieldCheck, Truck, CreditCard, Award, ArrowRight, Globe } from "lucide-react";

const HERO_SLIDES = [
  {
    id: 1,
    image: "/images/hero-fenty.png",
    headline: "Fenty Beauty",
    subtitle: "100% Original. Delivered to East Africa.",
    cta: "Shop Fenty",
    link: "/brand/fenty-beauty",
    overlay: "bg-gradient-to-t from-background via-background/40 to-black/20"
  },
  {
    id: 2,
    image: "/images/hero-huda.png",
    headline: "Huda Beauty",
    subtitle: "Drama. Glam. Luxury.",
    cta: "Shop Huda",
    link: "/brand/huda-beauty",
    overlay: "bg-gradient-to-t from-background via-background/40 to-black/20"
  },
  {
    id: 3,
    image: "/images/hero-korean.png",
    headline: "Melanin Glow",
    subtitle: "Radiant skin for every queen.",
    cta: "Shop Now",
    link: "/shop?category=Skincare",
    overlay: "bg-gradient-to-t from-background via-background/70 to-black/50"
  }
];

const MAKEUP_SUBCATS = ["Foundation", "Concealer", "Powder", "Blush", "Bronzer", "Highlighter", "Lipstick", "Lip Gloss", "Eyeshadow", "Eyeliner", "Mascara"];
const SKINCARE_SUBCATS = ["Skincare meets Makeup", "Cleansers", "Toners", "Serums", "Essences", "Moisturizers", "Sunscreens", "Sheet Masks", "Body Care"];
const PERFUME_SUBCATS = ["Fruity", "Floral", "Gourmand"];
const BODY_SUBCATS = ["Body Lotion", "Body Milk", "Body SPF"];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const fentyProducts = getProductsByBrand("Fenty Beauty").slice(0, 6);
  const hudaProducts = getProductsByBrand("Huda Beauty").slice(0, 6);
  const kbeautyProducts = [
    ...getProductsByBrand("COSRX"),
    ...getProductsByBrand("Beauty of Joseon"),
    ...getProductsByBrand("Anua"),
    ...getProductsByBrand("Aestura"),
    ...getProductsByBrand("Biodance"),
  ].slice(0, 8);
  const bestSellers = getFeaturedProducts();
  const newArrivals = getNewArrivals().slice(0, 6);

  return (
    <div className="flex flex-col w-full bg-background overflow-hidden">
      {/* a) Hero Section */}
      <section className="relative h-[100vh] min-h-[600px] w-full flex items-center justify-center bg-black">
        <AnimatePresence mode="sync">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0"
          >
            <img 
              src={HERO_SLIDES[currentSlide].image} 
              alt={HERO_SLIDES[currentSlide].headline} 
              className="w-full h-full object-cover object-center opacity-70"
            />
            <div className={`absolute inset-0 ${HERO_SLIDES[currentSlide].overlay}`} />
            
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 mt-20">
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="text-5xl md:text-7xl lg:text-8xl font-serif text-white max-w-5xl leading-tight mb-4 drop-shadow-lg"
              >
                {HERO_SLIDES[currentSlide].headline}
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="text-xl md:text-2xl text-white/90 max-w-2xl mb-10 uppercase tracking-[0.2em] drop-shadow-md"
              >
                {HERO_SLIDES[currentSlide].subtitle}
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.7 }}
              >
                <Link 
                  href={HERO_SLIDES[currentSlide].link}
                  className="bg-white text-black px-10 py-4 uppercase tracking-widest font-bold text-sm hover:bg-white/90 transition-colors flex items-center justify-center gap-2 shadow-xl"
                  data-testid={`btn-hero-cta-${currentSlide}`}
                >
                  {HERO_SLIDES[currentSlide].cta} <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="absolute bottom-10 left-0 right-0 flex justify-center gap-3 z-20">
          {HERO_SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`w-3 h-3 rounded-full transition-all ${i === currentSlide ? 'bg-white scale-125' : 'bg-white/40'}`}
              aria-label={`Go to slide ${i + 1}`}
              data-testid={`btn-hero-dot-${i}`}
            />
          ))}
        </div>
      </section>

      {/* b) Trust Badges */}
      <section className="bg-card py-10 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center md:justify-between gap-8 md:gap-4 text-center">
            {[
              { icon: ShieldCheck, title: "100% Authentic", desc: "Guaranteed Originals" },
              { icon: Truck, title: "Fast Delivery", desc: "Across East Africa" },
              { icon: CreditCard, title: "Secure Payments", desc: "ZAAD, eDahab & More" },
              { icon: Globe, title: "Trusted", desc: "Across East Africa" },
              { icon: Award, title: "Luxury Quality", desc: "Premium Curation" }
            ].map((feature, i) => (
              <div key={i} className="flex flex-col items-center gap-3 w-40">
                <div className="w-12 h-12 rounded-full border border-primary/20 flex items-center justify-center text-primary bg-primary/5">
                  <feature.icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif font-semibold text-base text-foreground tracking-wide">{feature.title}</h3>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mt-1">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* c) Shop by Category */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-center text-2xl font-serif text-foreground mb-8 uppercase tracking-widest">Shop By Category</h2>
          
          <div className="flex flex-col gap-6">
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide [&::-webkit-scrollbar]{display:none}">
              <div className="flex items-center gap-4 px-4 min-w-max mx-auto">
                <span className="text-xs text-muted-foreground uppercase tracking-widest mr-4 font-bold">Makeup</span>
                {MAKEUP_SUBCATS.map((sub) => (
                  <Link key={sub} href={`/shop?subcategory=${encodeURIComponent(sub)}`} className="px-6 py-2 rounded-full border border-border bg-card text-sm uppercase tracking-wider hover:border-primary hover:text-primary transition-colors whitespace-nowrap">
                    {sub}
                  </Link>
                ))}
              </div>
            </div>
            
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide [&::-webkit-scrollbar]{display:none}">
              <div className="flex items-center gap-4 px-4 min-w-max mx-auto">
                <span className="text-xs text-muted-foreground uppercase tracking-widest mr-4 font-bold">Skincare</span>
                {SKINCARE_SUBCATS.map((sub) => (
                  <Link
                    key={sub}
                    href={`/shop?subcategory=${encodeURIComponent(sub)}`}
                    className={`px-6 py-2 rounded-full border text-sm uppercase tracking-wider transition-colors whitespace-nowrap ${sub === "Skincare meets Makeup" ? "border-primary bg-primary/5 text-primary font-semibold hover:bg-primary/10" : "border-border bg-card hover:border-primary hover:text-primary"}`}
                  >
                    {sub}
                  </Link>
                ))}
              </div>
            </div>

            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide [&::-webkit-scrollbar]{display:none}">
              <div className="flex items-center gap-4 px-4 min-w-max mx-auto">
                <span className="text-xs text-muted-foreground uppercase tracking-widest mr-4 font-bold">Perfume</span>
                {PERFUME_SUBCATS.map((sub) => (
                  <Link key={sub} href={`/shop?category=Perfume&subcategory=${encodeURIComponent(sub)}`} className="px-6 py-2 rounded-full border border-border bg-card text-sm uppercase tracking-wider hover:border-primary hover:text-primary transition-colors whitespace-nowrap">
                    {sub}
                  </Link>
                ))}
                <Link href="/shop?category=Perfume" className="px-6 py-2 rounded-full border border-border bg-card text-sm uppercase tracking-wider hover:border-primary hover:text-primary transition-colors whitespace-nowrap">
                  All Fragrances
                </Link>
              </div>
            </div>

            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide [&::-webkit-scrollbar]{display:none}">
              <div className="flex items-center gap-4 px-4 min-w-max mx-auto">
                <span className="text-xs text-muted-foreground uppercase tracking-widest mr-4 font-bold">Body</span>
                {BODY_SUBCATS.map((sub) => (
                  <Link key={sub} href={`/shop?category=Body+Care&subcategory=${encodeURIComponent(sub)}`} className="px-6 py-2 rounded-full border border-border bg-card text-sm uppercase tracking-wider hover:border-primary hover:text-primary transition-colors whitespace-nowrap">
                    {sub === "Body SPF" ? "Body SPF (Kroppssolskydd)" : sub}
                  </Link>
                ))}
                <Link href="/shop?category=Body+Care" className="px-6 py-2 rounded-full border border-border bg-card text-sm uppercase tracking-wider hover:border-primary hover:text-primary transition-colors whitespace-nowrap">
                  All Body Care
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* d) Brand Collections */}
      <section className="py-12 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            <Link href="/brand/fenty-beauty" className="group relative aspect-[4/5] md:aspect-[3/4] overflow-hidden bg-black block">
              <img src="/images/collection-fenty.png" className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-1000 group-hover:opacity-100" alt="Fenty Beauty" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8 text-center">
                <h3 className="text-3xl md:text-4xl font-serif text-white mb-3">Shop Fenty Beauty</h3>
                <span className="inline-block border-b border-primary text-primary pb-1 uppercase tracking-[0.2em] text-xs font-bold">Explore Collection</span>
              </div>
            </Link>

            <Link href="/brand/huda-beauty" className="group relative aspect-[4/5] md:aspect-[3/4] overflow-hidden bg-black block">
              <img src="/images/collection-huda.png" className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-1000 group-hover:opacity-100" alt="Huda Beauty" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8 text-center">
                <h3 className="text-3xl md:text-4xl font-serif text-white mb-3">Shop Huda Beauty</h3>
                <span className="inline-block border-b border-primary text-primary pb-1 uppercase tracking-[0.2em] text-xs font-bold">Explore Collection</span>
              </div>
            </Link>

            <Link href="/shop?category=Skincare" className="group relative aspect-[4/5] md:aspect-[3/4] overflow-hidden bg-black block">
              <img src="/images/collection-skincare.png" className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-1000 group-hover:opacity-100" alt="Korean Skincare" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8 text-center">
                <h3 className="text-3xl md:text-4xl font-serif text-white mb-3">Shop Korean Skincare</h3>
                <span className="inline-block border-b border-primary text-primary pb-1 uppercase tracking-[0.2em] text-xs font-bold">Explore Collection</span>
              </div>
            </Link>

            <Link href="/brand/charlotte-tilbury" className="group relative aspect-[4/5] md:aspect-[3/4] overflow-hidden bg-black block">
              <img src="/images/collection-makeup.png" className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-1000 group-hover:opacity-100" alt="Charlotte Tilbury" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8 text-center">
                <h3 className="text-3xl md:text-4xl font-serif text-white mb-3">Shop Charlotte Tilbury</h3>
                <span className="inline-block border-b border-primary text-primary pb-1 uppercase tracking-[0.2em] text-xs font-bold">Explore Collection</span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* e) Fenty Beauty Collection Section */}
      <section className="py-24 bg-muted border-t border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-border pb-6">
            <div>
              <h2 className="text-4xl md:text-6xl font-serif text-foreground mb-2">Fenty Beauty</h2>
              <p className="text-muted-foreground uppercase tracking-[0.2em] text-sm">Authentic. Inclusive. Iconic.</p>
            </div>
            <Link href="/brand/fenty-beauty" className="mt-6 md:mt-0 flex items-center gap-2 text-primary uppercase tracking-widest font-semibold text-sm hover:opacity-80">
              Shop All Fenty Beauty <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          
          <div className="flex gap-6 overflow-x-auto pb-8 scrollbar-hide [&::-webkit-scrollbar]{display:none} snap-x">
            {fentyProducts.map(product => (
              <div key={product.id} className="min-w-[280px] w-[280px] md:min-w-[320px] md:w-[320px] snap-start">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* f) Huda Beauty Collection Section */}
      <section className="py-24 bg-background border-t border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-border pb-6">
            <div>
              <h2 className="text-4xl md:text-6xl font-serif text-foreground mb-2">Huda Beauty</h2>
              <p className="text-muted-foreground uppercase tracking-[0.2em] text-sm">Glam Redefined.</p>
            </div>
            <Link href="/brand/huda-beauty" className="mt-6 md:mt-0 flex items-center gap-2 text-primary uppercase tracking-widest font-semibold text-sm hover:opacity-80">
              Shop All Huda Beauty <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          
          <div className="flex gap-6 overflow-x-auto pb-8 scrollbar-hide [&::-webkit-scrollbar]{display:none} snap-x">
            {hudaProducts.map(product => (
              <div key={product.id} className="min-w-[280px] w-[280px] md:min-w-[320px] md:w-[320px] snap-start">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* g) Korean Skincare Collection Section */}
      <section className="py-24 bg-muted border-t border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-border pb-6">
            <div>
              <h2 className="text-4xl md:text-6xl font-serif text-foreground mb-2">Korean Skincare</h2>
              <p className="text-muted-foreground uppercase tracking-[0.2em] text-sm">COSRX · Beauty of Joseon · Anua · Aestura · Biodance</p>
            </div>
            <Link href="/shop?category=Skincare" className="mt-6 md:mt-0 flex items-center gap-2 text-primary uppercase tracking-widest font-semibold text-sm hover:opacity-80">
              Shop All K-Beauty <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          
          <div className="flex gap-6 overflow-x-auto pb-8 scrollbar-hide [&::-webkit-scrollbar]{display:none} snap-x">
            {kbeautyProducts.map(product => (
              <div key={product.id} className="min-w-[280px] w-[280px] md:min-w-[320px] md:w-[320px] snap-start">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* h) Best Sellers */}
      <section className="py-24 bg-background border-t border-border">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-4">Our Bestsellers</h2>
            <p className="text-muted-foreground max-w-xl mx-auto uppercase tracking-[0.2em] text-sm">Loved by Queens Across East Africa</p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 gap-y-12">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <Link href="/best-sellers" className="inline-flex items-center gap-2 bg-foreground text-background px-8 py-4 uppercase tracking-widest font-semibold text-sm hover:opacity-90 transition-opacity">
              View All Best Sellers
            </Link>
          </div>
        </div>
      </section>

      {/* i) New Arrivals */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-6">Just Arrived</h2>
            <div className="w-24 h-[2px] bg-primary"></div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 gap-y-12">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* j) Marquee Brands */}
      <section className="bg-background py-16 border-y border-border overflow-hidden flex flex-col items-center relative">
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent z-10"></div>
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent z-10"></div>
        <div className="flex gap-12 whitespace-nowrap animate-marquee opacity-70 hover:opacity-100 transition-opacity duration-500">
          {[...Array(3)].map((_, j) => (
            <div key={j} className="flex gap-16 items-center">
              {["FENTY BEAUTY", "HUDA BEAUTY", "COSRX", "BEAUTY OF JOSEON", "ANUA", "AESTURA", "BIODANCE", "CHARLOTTE TILBURY", "ANASTASIA BEVERLY HILLS"].map((brand, i) => (
                <span key={`${j}-${i}`} className="text-4xl md:text-6xl font-serif tracking-[0.1em] text-transparent" style={{ WebkitTextStroke: "1px hsl(var(--foreground))" }}>
                  {brand}
                </span>
              ))}
            </div>
          ))}
        </div>
        <style>{`
          @keyframes marquee {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-33.33%); }
          }
          .animate-marquee {
            animation: marquee 30s linear infinite;
            width: max-content;
          }
        `}</style>
      </section>

      {/* k) Testimonials */}
      <section className="py-24 bg-card border-b border-border">
        <div className="container mx-auto px-4">
          <h2 className="text-center text-3xl md:text-5xl font-serif text-foreground mb-16">The Amara Experience</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { text: "Finally, a place to get authentic Fenty Beauty in Nairobi without worrying about fakes. The delivery was incredibly fast and the packaging felt so luxurious.", name: "Aisha M.", city: "Nairobi, KE" },
              { text: "I've been searching for COSRX products everywhere. Amara Beauty not only had them in stock but the customer service helped me build my entire glass skin routine.", name: "Samira H.", city: "Mogadishu, SO" },
              { text: "The Huda Beauty palette I ordered arrived perfectly intact. It's so refreshing to have a premium beauty destination that truly caters to East African women.", name: "Grace T.", city: "Kampala, UG" }
            ].map((testimonial, i) => (
              <div key={i} className="bg-background p-8 border border-border relative flex flex-col justify-between">
                <div className="absolute top-4 left-4 text-primary text-6xl opacity-20 font-serif">"</div>
                <div className="flex gap-1 mb-6 mt-4 relative z-10">
                  {[...Array(5)].map((_, i) => <Award key={i} className="w-4 h-4 fill-primary text-primary" />)}
                </div>
                <p className="text-muted-foreground leading-relaxed mb-8 relative z-10 italic">"{testimonial.text}"</p>
                <div className="flex flex-col mt-auto relative z-10 border-t border-border pt-4">
                  <span className="font-bold text-foreground uppercase tracking-widest text-sm">{testimonial.name}</span>
                  <span className="text-xs text-primary uppercase tracking-wider">{testimonial.city}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}