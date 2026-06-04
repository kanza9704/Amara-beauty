import { Link } from "wouter";
import { Search, Heart, ShoppingBag, Menu, X, Phone, User as UserIcon } from "lucide-react";
import { useState, useEffect } from "react";
import { useCart } from "@/contexts/CartContext";
import { useWishlist } from "@/contexts/WishlistContext";
import { useAuth } from "@/contexts/AuthContext";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { totalItems } = useCart();
  const { items: wishlistItems } = useWishlist();
  const { user, openAuthModal, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Makeup", href: "/shop?category=Makeup" },
    { label: "Skincare", href: "/shop?category=Skincare" },
    { label: "Best Sellers", href: "/best-sellers" },
    { label: "New Arrivals", href: "/new-arrivals" },
    { label: "Shade Matching", href: "/shade-matching" },
    { label: "Our Salon", href: "/salon" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent ${
        isScrolled ? "bg-background/95 backdrop-blur-md border-border/50 shadow-lg py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        
        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-foreground hover:text-primary transition-colors"
          onClick={() => setMobileMenuOpen(true)}
        >
          <Menu className="w-6 h-6" />
        </button>

        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 relative group">
          <div className="w-10 h-10 rounded-full overflow-hidden border border-primary/30 group-hover:border-primary transition-colors">
            <img src="/amara-logo.jpeg" alt="Amara Beauty Logo" className="w-full h-full object-cover" />
          </div>
          <span className="font-serif text-xl tracking-widest text-foreground font-semibold uppercase group-hover:text-primary transition-colors">
            Amara Beauty
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm font-medium tracking-wide text-foreground/80 hover:text-primary transition-colors uppercase"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4 md:gap-6">
          <button className="text-foreground/80 hover:text-primary transition-colors">
            <Search className="w-5 h-5" />
          </button>

          {user ? (
            <div className="hidden md:flex items-center gap-3 border-l border-r border-border px-4 mx-2">
              <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] text-muted-foreground uppercase tracking-widest leading-none mb-1">Welcome,</span>
                <span className="text-sm font-medium leading-none">{user.name}</span>
              </div>
              <button onClick={logout} className="text-[10px] uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors ml-2" data-testid="button-signout">Sign Out</button>
            </div>
          ) : (
            <button onClick={() => openAuthModal("login")} className="hidden md:flex items-center gap-2 text-foreground/80 hover:text-primary transition-colors group border-l border-r border-border px-4 mx-2" data-testid="button-signin-nav">
              <UserIcon className="w-5 h-5" />
              <span className="text-sm font-medium tracking-wide uppercase group-hover:text-primary transition-colors">Sign In</span>
            </button>
          )}
          
          <a
            href="https://wa.me/252659994735"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:block text-foreground/80 hover:text-primary transition-colors"
            title="WhatsApp Us"
          >
            <Phone className="w-5 h-5" />
          </a>

          <Link href="/cart" className="text-foreground/80 hover:text-primary transition-colors relative group">
            <Heart className="w-5 h-5" />
            {wishlistItems.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {wishlistItems.length}
              </span>
            )}
          </Link>
          
          <Link href="/cart" className="text-foreground/80 hover:text-primary transition-colors relative group">
            <ShoppingBag className="w-5 h-5" />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "tween", duration: 0.4, ease: "anticipate" }}
            className="fixed inset-0 bg-background z-50 flex flex-col pt-20 px-6 pb-6 overflow-y-auto"
          >
            <button
              className="absolute top-6 right-6 text-foreground hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              <X className="w-8 h-8" />
            </button>
            
            <div className="flex items-center gap-3 mb-12">
              <div className="w-12 h-12 rounded-full overflow-hidden border border-primary">
                <img src="/amara-logo.jpeg" alt="Amara Beauty Logo" className="w-full h-full object-cover" />
              </div>
              <span className="font-serif text-2xl tracking-widest text-primary font-bold uppercase">
                Amara
              </span>
            </div>

            <nav className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-xl font-serif tracking-wider text-foreground hover:text-primary transition-colors border-b border-border/50 pb-4"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="text-xl font-serif tracking-wider text-foreground hover:text-primary transition-colors border-b border-border/50 pb-4"
              >
                Contact
              </Link>
            </nav>

            <div className="mt-auto pt-12 flex flex-col gap-4">
              {!user ? (
                <Button 
                  variant="outline" 
                  className="w-full border-primary text-primary hover:bg-primary/10 rounded-none uppercase tracking-widest h-12"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openAuthModal("login");
                  }}
                  data-testid="button-mobile-signin"
                >
                  <UserIcon className="w-4 h-4 mr-2" /> Sign In
                </Button>
              ) : (
                <Button 
                  variant="outline" 
                  className="w-full border-border text-foreground hover:bg-border/50 rounded-none uppercase tracking-widest h-12"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    logout();
                  }}
                  data-testid="button-mobile-signout"
                >
                  Sign Out ({user.name})
                </Button>
              )}
              <Button asChild className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-none uppercase tracking-widest h-12">
                <a href="https://wa.me/252659994735" target="_blank" rel="noopener noreferrer">
                  WhatsApp Us
                </a>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}