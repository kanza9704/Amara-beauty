import { MapPin, Clock, Phone, ArrowRight } from "lucide-react";

export default function Salon() {
  return (
    <div className="w-full py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-20">
          <h1 className="text-4xl md:text-6xl font-serif text-foreground mb-6">Our Salons</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Experience Amara Beauty in person. Our luxury salons offer exclusive makeovers, skincare consultations, and a regal atmosphere.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
          
          {/* Hargeisa Location */}
          <div className="flex flex-col gap-8">
            <div className="aspect-[16/9] w-full overflow-hidden border border-border">
              <img 
                src="/images/hero-hijabi-salon.png" 
                alt="Hargeisa Salon" 
                className="w-full h-full object-cover object-top"
                onError={(e) => { (e.target as HTMLImageElement).src = "/images/hero-fenty.png"; }}
              />
            </div>
            
            <div className="bg-card p-8 border border-border">
              <h2 className="text-3xl font-serif text-foreground mb-6">Hargeisa, Somaliland</h2>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3 text-muted-foreground">
                  <MapPin className="w-5 h-5 text-primary mt-1" />
                  <p>Jigjiga Yar, Near Ambassador Hotel<br/>Hargeisa, Somaliland</p>
                </div>
                <div className="flex items-start gap-3 text-muted-foreground">
                  <Clock className="w-5 h-5 text-primary mt-1" />
                  <p>Saturday - Thursday: 9:00 AM - 9:00 PM<br/>Friday: 2:00 PM - 9:00 PM</p>
                </div>
                <div className="flex items-start gap-3 text-muted-foreground">
                  <Phone className="w-5 h-5 text-primary mt-1" />
                  <p>+252 65 999 47 35</p>
                </div>
              </div>

              <div className="flex gap-4">
                <a href="https://wa.me/252659994735" target="_blank" rel="noopener noreferrer" className="flex-1 bg-primary text-primary-foreground text-center py-3 uppercase tracking-widest font-semibold text-sm hover:bg-primary/90 transition-colors">
                  Book Appointment
                </a>
              </div>
            </div>
          </div>

          {/* Mogadishu Location */}
          <div className="flex flex-col gap-8">
            <div className="aspect-[16/9] w-full overflow-hidden border border-border">
              <img 
                src="/images/hero-huda.png" 
                alt="Mogadishu Salon" 
                className="w-full h-full object-cover object-top"
                onError={(e) => { (e.target as HTMLImageElement).src = "/images/hero-fenty.png"; }}
              />
            </div>
            
            <div className="bg-card p-8 border border-border">
              <h2 className="text-3xl font-serif text-foreground mb-6">Mogadishu, Somalia</h2>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3 text-muted-foreground">
                  <MapPin className="w-5 h-5 text-primary mt-1" />
                  <p>Maka Al-Mukarama Road<br/>Mogadishu, Somalia</p>
                </div>
                <div className="flex items-start gap-3 text-muted-foreground">
                  <Clock className="w-5 h-5 text-primary mt-1" />
                  <p>Saturday - Thursday: 9:00 AM - 8:00 PM<br/>Friday: Closed</p>
                </div>
                <div className="flex items-start gap-3 text-muted-foreground">
                  <Phone className="w-5 h-5 text-primary mt-1" />
                  <p>+252 65 999 47 35</p>
                </div>
              </div>

              <div className="flex gap-4">
                <a href="https://wa.me/252659994735" target="_blank" rel="noopener noreferrer" className="flex-1 bg-primary text-primary-foreground text-center py-3 uppercase tracking-widest font-semibold text-sm hover:bg-primary/90 transition-colors">
                  Book Appointment
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Map Placeholder */}
        <div className="w-full h-96 bg-card border border-border flex items-center justify-center">
           <div className="text-center">
              <MapPin className="w-12 h-12 text-primary mx-auto mb-4 opacity-50" />
              <p className="text-xl font-serif text-foreground">Interactive Maps Loading...</p>
              <p className="text-muted-foreground">Visit our social media for exact location pins.</p>
           </div>
        </div>
      </div>
    </div>
  );
}