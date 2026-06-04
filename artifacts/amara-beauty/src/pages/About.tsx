import { ArrowRight } from "lucide-react";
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
            className="w-full h-full object-cover object-top opacity-60"
            onError={(e) => { (e.target as HTMLImageElement).src = "/images/hero-fenty.png"; }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
        </div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-5xl md:text-7xl font-serif text-foreground mb-6">Our Story</h1>
          <p className="text-xl text-primary font-medium italic font-serif">Redefining luxury beauty in East Africa.</p>
        </div>
      </section>

      {/* The Mission */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <p className="text-2xl md:text-3xl font-serif text-foreground leading-relaxed mb-12">
            "We believe that every woman is a queen. Our mission is to bring the world's most sought-after, authentic beauty products directly to your doorstep in Somaliland, Somalia, and beyond."
          </p>
          <div className="w-24 h-1 bg-primary mx-auto" />
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-24 bg-card border-y border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-24">
            <div className="w-full md:w-1/2 aspect-[3/4]">
              <img 
                src="/images/hero-fenty.png" 
                alt="Founder of Amara Beauty" 
                className="w-full h-full object-cover object-top shadow-2xl"
                onError={(e) => { (e.target as HTMLImageElement).src = "/images/hero-hijabi-salon.png"; }}
              />
            </div>
            <div className="w-full md:w-1/2 flex flex-col gap-6">
              <span className="text-primary font-bold tracking-widest uppercase text-sm">The Founder</span>
              <h2 className="text-4xl md:text-5xl font-serif text-foreground">Umalkhayr Mohamed</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Frustrated by the lack of access to authentic luxury makeup and skincare in the region, Umalkhayr founded Amara Beauty to bridge the gap. What started as a small curated collection has grown into the premier destination for high-end beauty in East Africa.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Her vision is simple: no compromises. Only 100% original products, impeccable customer service, and an aesthetic that celebrates the regal beauty of Somali women.
              </p>
              <div className="mt-6 pt-6 border-t border-border">
                <Link href="/shop" className="inline-flex items-center gap-2 text-primary uppercase tracking-widest font-semibold text-sm hover:text-primary/80">
                  Shop Her Favorites <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}