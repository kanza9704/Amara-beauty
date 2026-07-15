import { Link } from "wouter";
import { SiWhatsapp, SiInstagram, SiFacebook, SiTiktok, SiPinterest, SiYoutube } from "react-icons/si";
import { useLanguage } from "../../contexts/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-card border-t border-border mt-20">
      <div className="container mx-auto px-4 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">

          {/* Brand */}
          <div className="flex flex-col gap-6">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full overflow-hidden border border-primary/30">
                <img src="/amara-logo.jpeg" alt="Amara Beauty Logo" className="w-full h-full object-cover" />
              </div>
              <span className="font-serif text-2xl tracking-widest text-primary font-bold uppercase">
                Amara
              </span>
            </Link>
            <p className="text-muted-foreground font-serif italic text-lg">
              {t("luxuryTagline")}
            </p>
            <div className="flex items-center gap-4 mt-2">
              <a href="https://wa.me/252659994735" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center text-foreground hover:text-primary hover:border-primary transition-all">
                <SiWhatsapp size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center text-foreground hover:text-primary hover:border-primary transition-all">
                <SiInstagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center text-foreground hover:text-primary hover:border-primary transition-all">
                <SiFacebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center text-foreground hover:text-primary hover:border-primary transition-all">
                <SiTiktok size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center text-foreground hover:text-primary hover:border-primary transition-all">
                <SiPinterest size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center text-foreground hover:text-primary hover:border-primary transition-all">
                <SiYoutube size={18} />
              </a>
            </div>
          </div>

          {/* Explore */}
          <div className="flex flex-col gap-6">
            <h4 className="font-serif text-xl text-foreground font-semibold tracking-wider">{t("explore")}</h4>
            <nav className="flex flex-col gap-3">
              <Link href="/shop" className="text-muted-foreground hover:text-primary transition-colors">{t("shopAll")}</Link>
              <Link href="/best-sellers" className="text-muted-foreground hover:text-primary transition-colors">{t("bestSellers")}</Link>
              <Link href="/new-arrivals" className="text-muted-foreground hover:text-primary transition-colors">{t("newArrivals")}</Link>
              <Link href="/shade-matching" className="text-muted-foreground hover:text-primary transition-colors">{t("shadeMatching")}</Link>
              <Link href="/shade-finder" className="text-muted-foreground hover:text-primary transition-colors">Shade Finder Quiz</Link>
              <Link href="/compare" className="text-muted-foreground hover:text-primary transition-colors">Compare Products</Link>
              <Link href="/rewards" className="text-muted-foreground hover:text-primary transition-colors">Amara Rewards</Link>
              <Link href="/salon" className="text-muted-foreground hover:text-primary transition-colors">{t("ourSalons")}</Link>
            </nav>
          </div>

          {/* Customer Care */}
          <div className="flex flex-col gap-6">
            <h4 className="font-serif text-xl text-foreground font-semibold tracking-wider">{t("customerCare")}</h4>
            <nav className="flex flex-col gap-3">
              <Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">{t("aboutUs")}</Link>
              <Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">{t("contact")}</Link>
              <Link href="/track-order" className="text-muted-foreground hover:text-primary transition-colors">Track Your Order</Link>
              <Link href="/shipping" className="text-muted-foreground hover:text-primary transition-colors">{t("shippingPolicy")}</Link>
              <Link href="/returns" className="text-muted-foreground hover:text-primary transition-colors">{t("returnPolicy")}</Link>
              <Link href="/privacy" className="text-muted-foreground hover:text-primary transition-colors">{t("privacyPolicy")}</Link>
              <Link href="/terms" className="text-muted-foreground hover:text-primary transition-colors">Terms of Service</Link>
              <Link href="/faqs" className="text-muted-foreground hover:text-primary transition-colors">FAQs</Link>
            </nav>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-6">
            <h4 className="font-serif text-xl text-foreground font-semibold tracking-wider">{t("contactUs")}</h4>
            <div className="flex flex-col gap-4 text-muted-foreground">
              <p>
                <strong className="text-foreground block mb-1">{t("amaraBeautySupport")}</strong>
                +46 73 630 85 71<br/>
                info@amarabeauty.com
              </p>
              <p>
                <strong className="text-foreground block mb-1">{t("whatsappOrders")}</strong>
                +252 65 999 47 35
              </p>
              <p>
                <strong className="text-foreground block mb-1">{t("locations")}</strong>
                Hargeisa, Somaliland<br/>
                Mogadishu, Somalia
              </p>
            </div>
          </div>

        </div>

        {/* Newsletter */}
        <div className="mt-12 pt-10 border-t border-border">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h4 className="font-serif text-lg text-foreground font-semibold mb-1">Stay in the loop</h4>
              <p className="text-muted-foreground text-sm">New arrivals, exclusive offers and beauty tips — straight to your inbox.</p>
            </div>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex gap-2 w-full md:w-auto"
            >
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 md:w-64 px-4 py-2 text-sm border border-border bg-background text-foreground rounded-none focus:outline-none focus:border-primary"
              />
              <button
                type="submit"
                className="px-6 py-2 text-xs font-semibold tracking-widest uppercase bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm">
            &copy; {new Date().getFullYear()} Amara Beauty. {t("allRightsReserved")}
          </p>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span>{t("originalProducts")}</span>
            <span className="w-1 h-1 rounded-full bg-primary"></span>
            <span>{t("trustedInEastAfrica")}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
