import { ArrowRight, ShieldCheck, Star, Truck } from "lucide-react";
import { Link } from "wouter";

export default function About() {
  return (
    <div className="w-full">
      {/* Editorial Header */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/hero-hijabi-salon.png"
            alt="Amara Beauty"
            className="w-full h-full object-cover object-top opacity-50"
            onError={(e) => { (e.target as HTMLImageElement).src = "/images/hero-fenty.png"; }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        </div>
        <div className="relative z-10 text-center px-4">
          <p className="text-primary font-bold tracking-widest uppercase text-sm mb-4">Welcome to</p>
          <h1 className="text-5xl md:text-7xl font-serif text-foreground mb-6">Amara Beauty</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Your trusted destination for premium, authentic beauty and skincare products.
          </p>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <p className="text-2xl md:text-3xl font-serif text-foreground leading-relaxed mb-12">
            "We are dedicated to bringing you authentic, high-quality cosmetics and skincare from the world's most loved beauty brands — at competitive prices, delivered across East Africa."
          </p>
          <div className="w-24 h-1 bg-primary mx-auto" />
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-24 bg-card border-y border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-24">
            <div className="w-full md:w-1/2 aspect-[3/4]">
              <img
                src="/images/hero-fenty.png"
                alt="Amara Beauty Collection"
                className="w-full h-full object-cover shadow-2xl"
                onError={(e) => { (e.target as HTMLImageElement).src = "/images/hero-hijabi-salon.png"; }}
              />
            </div>
            <div className="w-full md:w-1/2 flex flex-col gap-6">
              <span className="text-primary font-bold tracking-widest uppercase text-sm">Who We Are</span>
              <h2 className="text-4xl md:text-5xl font-serif text-foreground">Authentic Beauty. Premium Quality.</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                At Amara Beauty, we specialise in a carefully selected collection of Huda Beauty, Fenty Beauty, premium Korean skincare, and other original beauty products trusted by millions worldwide.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Our makeup range includes full collections — foundations, concealers, powders, blushes, bronzers, highlighters, eyeshadow palettes, mascaras, eyeliners, lipsticks, lip glosses, lip liners, and beauty accessories.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We also offer an extensive Korean skincare selection: cleansers, toners, serums, essences, moisturisers, sunscreens, sheet masks, eye creams, acne treatments, and anti-ageing products — suitable for every skin type, including dry, oily, combination and sensitive.
              </p>
              <div className="mt-6 pt-6 border-t border-border">
                <Link href="/shop" className="inline-flex items-center gap-2 text-primary uppercase tracking-widest font-semibold text-sm hover:text-primary/80 transition-colors">
                  Shop the Collection <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Promise — 3 Pillars */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-16">
            <span className="text-primary font-bold tracking-widest uppercase text-sm">Our Promise</span>
            <h2 className="text-4xl font-serif text-foreground mt-4">Why Customers Trust Us</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center p-8 border border-border bg-card">
              <ShieldCheck className="w-10 h-10 text-primary mb-6" />
              <h3 className="text-xl font-serif text-foreground mb-4">100% Authentic Products</h3>
              <p className="text-muted-foreground leading-relaxed">Every product we offer is carefully sourced to guarantee authenticity and quality. No fakes. No compromises.</p>
            </div>
            <div className="flex flex-col items-center text-center p-8 border border-border bg-card">
              <Truck className="w-10 h-10 text-primary mb-6" />
              <h3 className="text-xl font-serif text-foreground mb-4">Fast Delivery Across East Africa</h3>
              <p className="text-muted-foreground leading-relaxed">We deliver to Somaliland, Somalia, Djibouti, Ethiopia and across the region — quickly and reliably, right to your door.</p>
            </div>
            <div className="flex flex-col items-center text-center p-8 border border-border bg-card">
              <Star className="w-10 h-10 text-primary mb-6" />
              <h3 className="text-xl font-serif text-foreground mb-4">Confidence in Every Product</h3>
              <p className="text-muted-foreground leading-relaxed">Our mission is to help every customer feel confident and beautiful with genuine beauty products that deliver real results.</p>
            </div>
          </div>
        </div>
      </section>

      {/* What We Carry */}
      <section className="py-24 bg-card border-t border-border">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <span className="text-primary font-bold tracking-widest uppercase text-sm">What We Carry</span>
          <h2 className="text-4xl font-serif text-foreground mt-4 mb-12">A Complete Beauty Destination</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            <div className="p-8 border border-border bg-background">
              <h3 className="text-xl font-serif text-foreground mb-4 flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-primary inline-block" />
                Premium Makeup
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Fenty Beauty, Huda Beauty, Charlotte Tilbury, Anastasia Beverly Hills, and more. Full collections — foundations, concealers, powders, primers, blushes, bronzers, highlighters, contour, eyeshadow palettes, mascaras, eyeliners, brow products, lipsticks, lip glosses, lip liners, brushes and tools.
              </p>
            </div>
            <div className="p-8 border border-border bg-background">
              <h3 className="text-xl font-serif text-foreground mb-4 flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-primary inline-block" />
                Authentic Korean Skincare
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                COSRX, Beauty of Joseon, and more. Cleansers, toners, essences, serums, ampoules, moisturisers, sunscreens, sheet masks, eye creams, acne care, brightening and anti-ageing products for every skin type.
              </p>
            </div>
          </div>
          <div className="mt-12">
            <Link
              href="/shop"
              className="inline-flex items-center gap-3 bg-primary text-background px-10 py-4 font-bold uppercase tracking-widest text-sm hover:bg-primary/90 transition-colors"
            >
              Shop Now <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Tagline */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 text-center">
          <p className="text-2xl md:text-4xl font-serif text-primary italic">
            "Amara Beauty — Authentic Beauty. Premium Quality. Confidence in Every Product."
          </p>
        </div>
      </section>
    </div>
  );
}
