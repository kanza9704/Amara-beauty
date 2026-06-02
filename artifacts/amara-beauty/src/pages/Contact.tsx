import { useState } from "react";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Contact() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setFormData({ name: "", email: "", phone: "", message: "" });
      toast({
        title: "Message Sent",
        description: "Thank you for reaching out. We will get back to you shortly.",
        className: "bg-card text-foreground border-primary",
      });
    }, 1000);
  };

  return (
    <div className="container mx-auto px-4 py-32 max-w-6xl">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-serif text-foreground mb-4">Get in Touch</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">We are here to assist you with orders, product inquiries, or salon bookings.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-12 lg:gap-20">
        
        {/* Contact Info */}
        <div className="md:w-1/3 flex flex-col gap-10">
          <div>
            <h3 className="text-2xl font-serif text-foreground mb-6">Contact Information</h3>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <Phone className="w-6 h-6 text-primary mt-1" />
                <div>
                  <span className="block font-semibold text-foreground">WhatsApp / Call</span>
                  <a href="https://wa.me/252659994735" className="text-muted-foreground hover:text-primary transition-colors">+252 65 999 47 35</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="w-6 h-6 text-primary mt-1" />
                <div>
                  <span className="block font-semibold text-foreground">Email</span>
                  <a href="mailto:info@amarabeauty.com" className="text-muted-foreground hover:text-primary transition-colors">info@amarabeauty.com</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-primary mt-1" />
                <div>
                  <span className="block font-semibold text-foreground">Head Office</span>
                  <span className="text-muted-foreground">Hargeisa, Somaliland</span>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <MessageCircle className="w-6 h-6 text-primary mt-1" />
                <div>
                  <span className="block font-semibold text-foreground">Direct Contact</span>
                  <span className="text-muted-foreground">Umalkhayr Mohamed<br/>+46 73 630 85 71</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-card p-6 border border-border">
            <h4 className="font-serif text-xl text-foreground mb-2">Fastest Response</h4>
            <p className="text-sm text-muted-foreground mb-4">Click below to chat directly with our sales team via WhatsApp.</p>
            <a href="https://wa.me/252659994735" target="_blank" rel="noopener noreferrer" className="block w-full bg-[#25D366] text-white text-center py-3 font-semibold uppercase tracking-widest text-sm hover:bg-[#20bd5a] transition-colors">
              Chat on WhatsApp
            </a>
          </div>
        </div>

        {/* Form */}
        <div className="md:w-2/3">
          <form onSubmit={handleSubmit} className="bg-card p-8 md:p-12 border border-border">
            <h2 className="text-2xl font-serif text-foreground mb-8">Send a Message</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">Name</label>
                <input required type="text" className="bg-background border border-border p-4 text-foreground focus:outline-none focus:border-primary" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">Phone Number</label>
                <input type="tel" className="bg-background border border-border p-4 text-foreground focus:outline-none focus:border-primary" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
              </div>
            </div>

            <div className="flex flex-col gap-2 mb-6">
              <label className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">Email</label>
              <input required type="email" className="bg-background border border-border p-4 text-foreground focus:outline-none focus:border-primary" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
            </div>

            <div className="flex flex-col gap-2 mb-8">
              <label className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">Message</label>
              <textarea required rows={5} className="bg-background border border-border p-4 text-foreground focus:outline-none focus:border-primary resize-none" value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} />
            </div>

            <button 
              type="submit"
              disabled={isSubmitting}
              className="w-full sm:w-auto bg-primary text-primary-foreground px-12 py-4 uppercase tracking-widest font-semibold text-sm hover:bg-primary/90 transition-colors disabled:opacity-50"
            >
              {isSubmitting ? "Sending..." : "Submit Message"}
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}