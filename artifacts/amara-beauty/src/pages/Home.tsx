import { Link } from "wouter";
import { motion } from "framer-motion";
import { getBestSellers, getProductsByCategory } from "../data/products";
import ProductCard from "../components/ProductCard";
import { ShieldCheck, Truck, CreditCard, Award, ArrowRight } from "lucide-react";

export default function Home() {
  const bestSellers = getBestSellers().slice(0, 4);

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/hero-bg.png" 
            alt="Luxury Beauty" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-background/20" />
        </div>
        
        <div className="container relative z-10 px-4 flex flex-col items-center text-center mt-20">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-primary font-bold tracking-[0.2em] uppercase mb-4 text-sm md:text-base"
          >
            Luxury Beauty. 100% Original.
          </motion.span>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-6xl lg:text-7xl font-serif text-foreground max-w-4xl leading-tight mb-6"
          >
            Command True Beauty From Across the Continent.
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-foreground/80 max-w-2xl mb-10"
          >
            Authentic collections from Fenty, Huda Beauty, COSRX, and Beauty of Joseon. Hand-selected for the queens of East Africa.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link 
              href="/shop" 
              className="bg-primary text-primary-foreground px-8 py-4 uppercase tracking-widest font-semibold text-sm hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
            >
              Shop the Original <ArrowRight className="w-4 h-4" />
            </Link>
            <Link 
              href="/best-sellers" 
              className="bg-transparent border border-border text-foreground px-8 py-4 uppercase tracking-widest font-semibold text-sm hover:border-primary hover:text-primary transition-colors flex items-center justify-center"
            >
              Explore Best Sellers
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="bg-card py-12 border-y border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: ShieldCheck, title: "100% Authentic", desc: "Guaranteed Originals" },
              { icon: Truck, title: "Fast Delivery", desc: "Across East Africa" },
              { icon: CreditCard, title: "Secure Payments", desc: "ZAAD, eDahab & More" },
              { icon: Award, title: "Trusted Brand", desc: "Loved by Thousands" }
            ].map((feature, i) => (
              <div key={i} className="flex flex-col items-center text-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <feature.icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif font-semibold text-lg text-foreground">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-serif text-foreground mb-4">Curated Excellence</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Explore our carefully selected collections tailored for ultimate elegance.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-[600px]">
            <Link href="/shop?category=Makeup" className="relative group overflow-hidden bg-muted">
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent z-10" />
              <img src="/images/product-3.png" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Makeup" />
              <div className="absolute bottom-8 left-8 z-20">
                <span className="text-primary font-bold tracking-widest uppercase text-sm block mb-2">Collection</span>
                <h3 className="text-4xl font-serif text-foreground mb-4">Luxury Makeup</h3>
                <span className="text-foreground border-b border-primary pb-1 uppercase tracking-widest text-sm hover:text-primary transition-colors">Shop Now</span>
              </div>
            </Link>
            <Link href="/shop?category=Skincare" className="relative group overflow-hidden bg-muted">
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent z-10" />
              <img src="/images/product-2.png" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Skincare" />
              <div className="absolute bottom-8 left-8 z-20">
                <span className="text-primary font-bold tracking-widest uppercase text-sm block mb-2">Collection</span>
                <h3 className="text-4xl font-serif text-foreground mb-4">Korean Skincare</h3>
                <span className="text-foreground border-b border-primary pb-1 uppercase tracking-widest text-sm hover:text-primary transition-colors">Shop Now</span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Marquee Brands */}
      <section className="bg-card py-16 border-y border-border overflow-hidden flex flex-col items-center">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-muted-foreground mb-8">Featuring World-Class Brands</p>
        <div className="flex gap-12 whitespace-nowrap opacity-60">
          {["Fenty Beauty", "Huda Beauty", "COSRX", "Beauty of Joseon", "Anastasia Beverly Hills", "Charlotte Tilbury", "Dior Beauty"].map((brand, i) => (
            <span key={i} className="text-2xl md:text-4xl font-serif tracking-wider text-foreground">{brand}</span>
          ))}
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-5xl font-serif text-foreground mb-4">The Queen's Favorites</h2>
              <p className="text-muted-foreground max-w-xl">Our most coveted products, loved by women across East Africa.</p>
            </div>
            <Link href="/best-sellers" className="hidden md:flex items-center gap-2 text-primary uppercase tracking-widest font-semibold text-sm hover:text-primary/80">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          <div className="mt-8 text-center md:hidden">
            <Link href="/best-sellers" className="inline-flex items-center gap-2 text-primary uppercase tracking-widest font-semibold text-sm hover:text-primary/80">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}