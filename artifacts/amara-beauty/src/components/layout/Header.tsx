import { useState, useEffect, useRef, useMemo } from "react";
import { Link } from "wouter";
import {
  Search, Heart, ShoppingBag, Menu, X,
  User as UserIcon, ChevronDown, ArrowRight,
} from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { useWishlist } from "@/contexts/WishlistContext";
import { useAuth } from "@/contexts/AuthContext";
import { products } from "@/data/products";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import type { TranslationKey } from "@/locales/en";

// ── Mega menu data ──────────────────────────────────────────────────────────

const MEGA: Record<string, {
  quickLinks?: { label: string; href: string }[];
  columns: { heading: string; links: { label: string; href: string }[] }[];
  banner: { headline: string; sub: string; href: string; bg: string };
}> = {
  Makeup: {
    quickLinks: [
      { label: "New Arrivals",         href: "/new-arrivals" },
      { label: "Minis",                href: "/shop?category=Makeup&format=Mini" },
      { label: "Skincare meets Makeup",href: "/shop?subcategory=Skincare+meets+Makeup" },
    ],
    columns: [
      {
        heading: "Face",
        links: [
          { label: "Primer & Setting Spray", href: "/shop?category=Makeup&subcategory=Primer" },
          { label: "Foundation",             href: "/shop?category=Makeup&subcategory=Foundation" },
          { label: "Concealer",              href: "/shop?category=Makeup&subcategory=Concealer" },
          { label: "Powder",                 href: "/shop?category=Makeup&subcategory=Powder" },
          { label: "Blush",                  href: "/shop?category=Makeup&subcategory=Blush" },
          { label: "Contour & Bronzer",      href: "/shop?category=Makeup&subcategory=Bronzer" },
          { label: "Highlighter",            href: "/shop?category=Makeup&subcategory=Highlighter" },
        ],
      },
      {
        heading: "Lips",
        links: [
          { label: "Lip Gloss",        href: "/shop?category=Makeup&subcategory=Lip+Gloss" },
          { label: "Lipstick",         href: "/shop?category=Makeup&subcategory=Lipstick" },
          { label: "Liquid Lipstick",  href: "/shop?category=Makeup&subcategory=Lipstick" },
          { label: "Lip Liner",        href: "/shop?category=Makeup&subcategory=Lip+Liner" },
          { label: "Lip Oil",          href: "/shop?category=Makeup&subcategory=Lip+Oil" },
        ],
      },
      {
        heading: "Eyes",
        links: [
          { label: "Eyeshadow Palettes", href: "/shop?category=Makeup&subcategory=Eyeshadow" },
          { label: "Eyeshadow",          href: "/shop?category=Makeup&subcategory=Eyeshadow" },
          { label: "Mascara",            href: "/shop?category=Makeup&subcategory=Mascara" },
          { label: "Eyeliner",           href: "/shop?category=Makeup&subcategory=Eyeliner" },
          { label: "Brows",              href: "/shop?category=Makeup&subcategory=Brow" },
          { label: "Lashes",             href: "/shop?category=Makeup&subcategory=Lashes" },
        ],
      },
      {
        heading: "Top Brands",
        links: [
          { label: "Fenty Beauty",      href: "/brand/fenty-beauty" },
          { label: "Charlotte Tilbury", href: "/brand/charlotte-tilbury" },
          { label: "Huda Beauty",       href: "/brand/huda-beauty" },
          { label: "Rare Beauty",       href: "/shop?brand=Rare+Beauty" },
          { label: "NARS",              href: "/shop?brand=NARS" },
        ],
      },
    ],
    banner: { headline: "Discover Your\nPerfect Glow", sub: "Shop the latest in makeup", href: "/shop?category=Makeup", bg: "#f9f3f0" },
  },
  Skincare: {
    columns: [
      {
        heading: "Shop By Concern",
        links: [
          { label: "Acne",        href: "/shop?category=Skincare&concern=Acne" },
          { label: "Dark Spots",  href: "/shop?category=Skincare&concern=Dark+Spots" },
          { label: "Dryness",     href: "/shop?category=Skincare&concern=Dryness" },
          { label: "Sensitivity", href: "/shop?category=Skincare&concern=Sensitivity" },
          { label: "Anti-Aging",  href: "/shop?category=Skincare&concern=Anti-Aging" },
        ],
      },
      {
        heading: "Shop By Product",
        links: [
          { label: "Cleansers",    href: "/shop?category=Skincare&subcategory=Cleansers" },
          { label: "Toners",       href: "/shop?category=Skincare&subcategory=Toners" },
          { label: "Serums",       href: "/shop?category=Skincare&subcategory=Serums" },
          { label: "Moisturizers", href: "/shop?category=Skincare&subcategory=Moisturizers" },
          { label: "SPF",          href: "/shop?category=Skincare&subcategory=Sunscreens" },
          { label: "Sheet Masks",  href: "/shop?category=Skincare&subcategory=Sheet+Masks" },
        ],
      },
      {
        heading: "Featured Brands",
        links: [
          { label: "COSRX",            href: "/brand/cosrx" },
          { label: "Beauty of Joseon", href: "/brand/beauty-of-joseon" },
          { label: "Anua",             href: "/brand/anua" },
          { label: "Aestura",          href: "/brand/aestura" },
        ],
      },
    ],
    banner: { headline: "Glass Skin\nStarts Here", sub: "Korean skincare essentials", href: "/shop?category=Skincare", bg: "#eef4f0" },
  },
  Fragrance: {
    quickLinks: [
      { label: "New Arrivals",          href: "/new-arrivals" },
      { label: "Minis",                 href: "/shop?category=Perfume&format=Mini" },
      { label: "Skincare meets Makeup", href: "/shop?subcategory=Skincare+meets+Makeup" },
    ],
    columns: [
      {
        heading: "Women's",
        links: [
          { label: "Eau de Parfum",  href: "/shop?category=Perfume&subcategory=Floral" },
          { label: "Eau de Toilette",href: "/shop?category=Perfume&subcategory=Fresh" },
          { label: "Floral",         href: "/shop?category=Perfume&subcategory=Floral" },
          { label: "Fruity",         href: "/shop?category=Perfume&subcategory=Fruity" },
          { label: "Gourmand",       href: "/shop?category=Perfume&subcategory=Gourmand" },
        ],
      },
      {
        heading: "Men's",
        links: [
          { label: "Eau de Parfum",  href: "/shop?category=Perfume&subcategory=Woody" },
          { label: "Eau de Toilette",href: "/shop?category=Perfume&subcategory=Fresh" },
          { label: "Woody",          href: "/shop?category=Perfume&subcategory=Woody" },
          { label: "Fresh",          href: "/shop?category=Perfume&subcategory=Fresh" },
          { label: "Aromatic",       href: "/shop?category=Perfume&subcategory=Aromatic" },
        ],
      },
      {
        heading: "Fragrance Type",
        links: [
          { label: "Floral",   href: "/shop?category=Perfume&subcategory=Floral" },
          { label: "Woody",    href: "/shop?category=Perfume&subcategory=Woody" },
          { label: "Gourmand", href: "/shop?category=Perfume&subcategory=Gourmand" },
          { label: "Fresh",    href: "/shop?category=Perfume&subcategory=Fresh" },
          { label: "Fruity",   href: "/shop?category=Perfume&subcategory=Fruity" },
        ],
      },
      {
        heading: "Top Brands",
        links: [
          { label: "Dior",    href: "/shop?brand=Dior" },
          { label: "Chanel",  href: "/shop?brand=Chanel" },
          { label: "YSL",     href: "/shop?brand=Yves+Saint+Laurent" },
          { label: "Kayali",  href: "/shop?brand=Kayali" },
          { label: "Mugler",  href: "/shop?brand=Mugler" },
        ],
      },
    ],
    banner: { headline: "Find Your\nSignature Scent", sub: "Luxury fragrances", href: "/shop?category=Perfume", bg: "#f5f0f8" },
  },
  "Body Care": {
    columns: [
      {
        heading: "Shop By Type",
        links: [
          { label: "Body Lotion", href: "/shop?category=Body+Care&subcategory=Body+Lotion" },
          { label: "Body Milk",   href: "/shop?category=Body+Care&subcategory=Body+Milk" },
          { label: "Body SPF",    href: "/shop?category=Body+Care&subcategory=Body+SPF" },
          { label: "Body Wash",   href: "/shop?category=Body+Care&subcategory=Body+Wash" },
          { label: "Body Oil",    href: "/shop?category=Body+Care&subcategory=Body+Oil" },
        ],
      },
      {
        heading: "Featured Brands",
        links: [
          { label: "Sol de Janeiro", href: "/shop?brand=Sol+de+Janeiro" },
          { label: "Nivea",          href: "/shop?brand=Nivea" },
          { label: "Dove",           href: "/shop?brand=Dove" },
        ],
      },
    ],
    banner: { headline: "Glow From\nHead to Toe", sub: "Luxurious body care", href: "/shop?category=Body+Care", bg: "#f0f5ee" },
  },
  "Hair Care": {
    columns: [
      {
        heading: "Shop By Need",
        links: [
          { label: "Shampoo",           href: "/shop?category=Hair+Care&subcategory=Shampoo" },
          { label: "Conditioner",       href: "/shop?category=Hair+Care&subcategory=Conditioner" },
          { label: "Hair Masks",        href: "/shop?category=Hair+Care&subcategory=Hair+Masks" },
          { label: "Styling",           href: "/shop?category=Hair+Care&subcategory=Styling" },
          { label: "Oils & Treatments", href: "/shop?category=Hair+Care&subcategory=Oils+%26+Treatments" },
        ],
      },
      {
        heading: "Featured Brands",
        links: [
          { label: "Olaplex",       href: "/shop?brand=Olaplex" },
          { label: "K18",           href: "/shop?brand=K18" },
          { label: "Shea Moisture", href: "/shop?brand=Shea+Moisture" },
        ],
      },
    ],
    banner: { headline: "Healthy Hair,\nAlways", sub: "Professional care", href: "/shop?category=Hair+Care", bg: "#faf5ee" },
  },
};

const NAV_ITEMS = [
  { label: "Makeup",       tKey: "makeup" as TranslationKey,      href: "/shop?category=Makeup",    hasMenu: true  },
  { label: "Skincare",     tKey: "skincare" as TranslationKey,    href: "/shop?category=Skincare",  hasMenu: true  },
  { label: "Fragrance",    tKey: "fragrance" as TranslationKey,   href: "/shop?category=Perfume",   hasMenu: true  },
  { label: "Body Care",    tKey: "bodyCare" as TranslationKey,    href: "/shop?category=Body+Care", hasMenu: true  },
  { label: "Hair Care",    tKey: "hairCare" as TranslationKey,    href: "/shop?category=Hair+Care", hasMenu: true  },
  { label: "Brands",       tKey: "brands" as TranslationKey,      href: "/brands",                  hasMenu: false },
  { label: "New Arrivals", tKey: "newArrivals" as TranslationKey, href: "/new-arrivals",            hasMenu: false, accent: true },
  { label: "Best Sellers", tKey: "bestSellers" as TranslationKey, href: "/best-sellers",            hasMenu: false },
];

const TRENDING = ["Fenty Beauty Foundation", "COSRX Snail Cream", "Glass skin routine", "Huda Beauty Palette", "Charlotte Tilbury"];

// ── Component ────────────────────────────────────────────────────────────────

export default function Header() {
  const [isScrolled,        setIsScrolled]        = useState(false);
  const [activeMenu,        setActiveMenu]        = useState<string | null>(null);
  const [searchOpen,        setSearchOpen]        = useState(false);
  const [searchQuery,       setSearchQuery]       = useState("");
  const [mobileOpen,        setMobileOpen]        = useState(false);
  const [expandedMobile,    setExpandedMobile]    = useState<string | null>(null);
  const [promoVisible,      setPromoVisible]      = useState(true);
  const [searchSelectedIdx, setSearchSelectedIdx] = useState(-1);
  const [recentSearches,    setRecentSearches]    = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem("amara_recent_searches") ?? "[]"); } catch { return []; }
  });

  const menuTimeout    = useRef<ReturnType<typeof setTimeout> | null>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const { totalItems, openCart }    = useCart();
  const { items: wishlistItems }    = useWishlist();
  const { user, openAuthModal, logout } = useAuth();
  const { t, language, setLanguage } = useLanguage();

  useEffect(() => {
    const onScroll = () => {
      const scrolled = window.scrollY > 20;
      setIsScrolled(scrolled);
      setPromoVisible(window.scrollY < 80);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (searchOpen) setTimeout(() => searchInputRef.current?.focus(), 80);
  }, [searchOpen]);

  const searchResults = useMemo(() => {
    if (searchQuery.length < 2) return { prods: [], brands: [] as string[], categories: [] as string[] };
    const q = searchQuery.toLowerCase();
    const prods = products.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      (p.subcategory ?? "").toLowerCase().includes(q) ||
      (p.tags ?? []).some((t: string) => t.toLowerCase().includes(q)) ||
      (p.shades ?? []).some((s: string) => s.toLowerCase().includes(q)) ||
      (p.ingredients ?? "").toLowerCase().includes(q)
    ).slice(0, 6);
    const allBrands = [...new Set(products.map((p) => p.brand))];
    const brands = allBrands.filter(b => b.toLowerCase().includes(q)).slice(0, 3);
    const allCats = [...new Set(products.map((p) => p.category))];
    const categories = allCats.filter(c => c.toLowerCase().includes(q)).slice(0, 3);
    return { prods, brands, categories };
  }, [searchQuery]);

  const saveSearch = (q: string) => {
    if (!q.trim()) return;
    setRecentSearches(prev => {
      const next = [q, ...prev.filter(s => s !== q)].slice(0, 5);
      localStorage.setItem("amara_recent_searches", JSON.stringify(next));
      return next;
    });
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setSearchQuery("");
        setActiveMenu(null);
        setMobileOpen(false);
        setSearchSelectedIdx(-1);
      }
      if (!searchOpen) return;
      const total = searchResults.prods.length + searchResults.brands.length + searchResults.categories.length;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSearchSelectedIdx(i => total > 0 ? (i + 1) % total : -1);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSearchSelectedIdx(i => total > 0 ? (i <= 0 ? total - 1 : i - 1) : -1);
      } else if (e.key === "Enter" && searchQuery.trim().length >= 2) {
        e.preventDefault();
        saveSearch(searchQuery.trim());
        if (searchSelectedIdx >= 0 && searchSelectedIdx < searchResults.prods.length) {
          const p = searchResults.prods[searchSelectedIdx];
          window.location.href = `${import.meta.env.BASE_URL}product/${p.id}`;
        } else {
          window.location.href = `${import.meta.env.BASE_URL}shop?q=${encodeURIComponent(searchQuery.trim())}`;
        }
        setSearchOpen(false);
        setSearchQuery("");
        setSearchSelectedIdx(-1);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [searchOpen, searchQuery, searchResults, searchSelectedIdx]);

  const openMenu  = (name: string) => { if (menuTimeout.current) clearTimeout(menuTimeout.current); setActiveMenu(name); };
  const delayClose = () => { menuTimeout.current = setTimeout(() => setActiveMenu(null), 180); };
  const cancelClose = () => { if (menuTimeout.current) clearTimeout(menuTimeout.current); };

  const currentMenu = activeMenu ? MEGA[activeMenu] : null;

  return (
    <>
      {/* ① Promo Bar */}
      <div style={{
        background: "#1a1a1a",
        height: promoVisible ? "34px" : "0",
        overflow: "hidden",
        transition: "height 0.3s ease",
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <p style={{ fontSize: "11px", color: "rgba(255,255,255,0.75)", letterSpacing: "0.12em", textTransform: "uppercase", margin: 0, whiteSpace: "nowrap" }}>
          {t("promoBar")}
        </p>
      </div>

      {/* ② Main header */}
      <header
        style={{
          position: "sticky", top: 0, zIndex: 50,
          background: "#fff",
          borderBottom: "1px solid #e8e8e8",
          boxShadow: isScrolled ? "0 2px 16px rgba(0,0,0,0.07)" : "none",
          transition: "box-shadow 0.2s",
        }}
      >
        {/* Nav row */}
        <div style={{
          maxWidth: "1400px", margin: "0 auto",
          padding: "0 24px",
          display: "flex", alignItems: "center",
          height: "60px", gap: "24px",
        }}>

          {/* Hamburger — mobile only */}
          <button
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            style={{ background: "none", border: "none", cursor: "pointer", padding: "4px", color: "#1a1a1a", display: "flex" }}
            className="md:hidden"
          >
            <Menu style={{ width: "22px", height: "22px" }} />
          </button>

          {/* Logo */}
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none", flexShrink: 0 }}>
            <div style={{ width: "32px", height: "32px", borderRadius: "50%", overflow: "hidden", border: "1px solid rgba(193,161,96,0.5)" }}>
              <img src="/amara-logo.jpeg" alt="Amara Beauty" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
            <span style={{
              fontFamily: "Georgia, serif", fontSize: "15px",
              letterSpacing: "0.12em", textTransform: "uppercase",
              color: "#1a1a1a", fontWeight: 600,
            }}>
              Amara Beauty
            </span>
          </Link>

          {/* Desktop nav */}
          <nav
            style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}
            className="hidden md:flex"
          >
            {NAV_ITEMS.map((item) => (
              <div
                key={item.label}
                onMouseEnter={() => item.hasMenu ? openMenu(item.label) : (delayClose())}
                onMouseLeave={item.hasMenu ? delayClose : undefined}
                style={{ position: "relative", height: "60px", display: "flex", alignItems: "center" }}
              >
                <Link
                  href={item.href}
                  onClick={() => setActiveMenu(null)}
                  style={{
                    display: "flex", alignItems: "center", gap: "3px",
                    padding: "0 13px", height: "60px",
                    fontSize: "12px", fontWeight: 600,
                    letterSpacing: "0.06em", textTransform: "uppercase",
                    color: item.accent ? "#b8860b" : (activeMenu === item.label ? "#1a1a1a" : "#555"),
                    textDecoration: "none", whiteSpace: "nowrap",
                    borderBottom: activeMenu === item.label ? "2px solid #1a1a1a" : "2px solid transparent",
                    transition: "color 0.15s, border-color 0.15s",
                  }}
                >
                  {t(item.tKey)}
                  {item.hasMenu && (
                    <ChevronDown style={{
                      width: "11px", height: "11px", opacity: 0.45,
                      transform: activeMenu === item.label ? "rotate(180deg)" : "none",
                      transition: "transform 0.2s",
                    }} />
                  )}
                </Link>
              </div>
            ))}
          </nav>

          {/* Action icons */}
          <div style={{ display: "flex", alignItems: "center", gap: "18px", flexShrink: 0 }}>
            <button onClick={() => setSearchOpen(true)} aria-label="Search"
              style={{ background: "none", border: "none", cursor: "pointer", color: "#444", padding: 0, display: "flex" }}>
              <Search style={{ width: "19px", height: "19px" }} />
            </button>

            {/* Language Switcher */}
            <div className="hidden md:flex" style={{ display: "flex", alignItems: "center", gap: "2px", fontSize: "11px", fontWeight: 700, letterSpacing: "0.06em" }}>
              <button
                onClick={() => setLanguage("en")}
                style={{
                  background: "none", border: "none", cursor: "pointer", padding: "2px 4px",
                  color: language === "en" ? "#1a1a1a" : "#aaa",
                  fontWeight: 700, fontSize: "11px", letterSpacing: "0.06em",
                  borderBottom: language === "en" ? "1px solid #1a1a1a" : "1px solid transparent",
                  transition: "color 0.15s",
                }}
              >
                EN
              </button>
              <span style={{ color: "#ccc", fontSize: "11px" }}>|</span>
              <button
                onClick={() => setLanguage("so")}
                style={{
                  background: "none", border: "none", cursor: "pointer", padding: "2px 4px",
                  color: language === "so" ? "#1a1a1a" : "#aaa",
                  fontWeight: 700, fontSize: "11px", letterSpacing: "0.06em",
                  borderBottom: language === "so" ? "1px solid #1a1a1a" : "1px solid transparent",
                  transition: "color 0.15s",
                }}
              >
                SO
              </button>
            </div>

            {user ? (
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }} className="hidden md:flex">
                <div style={{ width: "26px", height: "26px", borderRadius: "50%", background: "#1a1a1a", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "11px", fontWeight: 700, flexShrink: 0 }}>
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <button onClick={logout}
                  style={{ fontSize: "11px", color: "#777", background: "none", border: "none", cursor: "pointer", letterSpacing: "0.05em", textTransform: "uppercase", whiteSpace: "nowrap" }}
                  data-testid="button-signout">
                  {t("signOut")}
                </button>
              </div>
            ) : (
              <button onClick={() => openAuthModal("login")}
                style={{ display: "flex", alignItems: "center", gap: "5px", background: "none", border: "none", cursor: "pointer", color: "#444", padding: 0 }}
                className="hidden md:flex"
                data-testid="button-signin-nav">
                <UserIcon style={{ width: "19px", height: "19px" }} />
                <span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase" }}>{t("signIn")}</span>
              </button>
            )}

            <Link href="/wishlist" style={{ position: "relative", color: "#444", lineHeight: 0 }} aria-label="Wishlist">
              <Heart style={{ width: "19px", height: "19px" }} />
              {wishlistItems.length > 0 && (
                <span style={{ position: "absolute", top: "-5px", right: "-5px", background: "#e63946", color: "#fff", fontSize: "9px", fontWeight: 700, width: "14px", height: "14px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {wishlistItems.length}
                </span>
              )}
            </Link>

            <button onClick={openCart} style={{ position: "relative", color: "#444", lineHeight: 0, background: "none", border: "none", cursor: "pointer", padding: 0 }}>
              <ShoppingBag style={{ width: "19px", height: "19px" }} />
              {totalItems > 0 && (
                <span style={{ position: "absolute", top: "-5px", right: "-5px", background: "#1a1a1a", color: "#fff", fontSize: "9px", fontWeight: 700, width: "14px", height: "14px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* ③ Mega menu panel */}
        <AnimatePresence>
          {activeMenu && currentMenu && (
            <motion.div
              key={activeMenu}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.15, ease: "easeOut" }}
              onMouseEnter={cancelClose}
              onMouseLeave={delayClose}
              style={{
                position: "absolute", left: 0, right: 0, top: "100%",
                background: "#fff",
                borderTop: "1px solid #f0f0f0",
                borderBottom: "1px solid #e8e8e8",
                boxShadow: "0 12px 40px rgba(0,0,0,0.1)",
                zIndex: 40,
              }}
            >
              <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "40px 32px", display: "flex", gap: "8px", alignItems: "flex-start" }}>

                {/* Quick links — permanent left column */}
                {currentMenu.quickLinks && (
                  <div style={{ minWidth: "148px", paddingRight: "28px", borderRight: "1px solid #ebebeb", marginRight: "16px", flexShrink: 0 }}>
                    <p style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", color: "#bbb", margin: "0 0 16px" }}>
                      {t("quickLinks")}
                    </p>
                    <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "11px" }}>
                      {currentMenu.quickLinks.map((link) => (
                        <li key={link.label}>
                          <Link
                            href={link.href}
                            onClick={() => setActiveMenu(null)}
                            style={{ fontSize: "14px", fontWeight: 600, color: "#1a1a1a", textDecoration: "none" }}
                            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.textDecoration = "underline"; }}
                            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.textDecoration = "none"; }}
                          >
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Columns */}
                {currentMenu.columns.map((col, ci) => (
                  <div key={ci} style={{ flex: 1, minWidth: "120px", paddingRight: "8px" }}>
                    <p style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", color: "#bbb", margin: "0 0 16px" }}>
                      {col.heading}
                    </p>
                    <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "11px" }}>
                      {col.links.map((link) => (
                        <li key={link.label}>
                          <Link
                            href={link.href}
                            onClick={() => setActiveMenu(null)}
                            style={{ fontSize: "14px", color: "#333", textDecoration: "none", transition: "color 0.1s" }}
                            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "#1a1a1a"; (e.currentTarget as HTMLElement).style.textDecoration = "underline"; }}
                            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "#333"; (e.currentTarget as HTMLElement).style.textDecoration = "none"; }}
                          >
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}

                {/* Banner tile */}
                <div style={{
                  flexShrink: 0, width: "220px",
                  background: currentMenu.banner.bg,
                  padding: "28px 24px",
                  display: "flex", flexDirection: "column",
                  marginLeft: "auto",
                }}>
                  <p style={{ fontSize: "17px", fontWeight: 300, fontFamily: "Georgia, serif", color: "#1a1a1a", lineHeight: 1.3, margin: "0 0 8px", whiteSpace: "pre-line" }}>
                    {currentMenu.banner.headline}
                  </p>
                  <p style={{ fontSize: "12px", color: "#777", margin: "0 0 24px" }}>{currentMenu.banner.sub}</p>
                  <Link
                    href={currentMenu.banner.href}
                    onClick={() => setActiveMenu(null)}
                    style={{
                      display: "inline-flex", alignItems: "center", gap: "5px",
                      fontSize: "11px", fontWeight: 700,
                      letterSpacing: "0.08em", textTransform: "uppercase",
                      color: "#1a1a1a", textDecoration: "none",
                      borderBottom: "1px solid #1a1a1a", paddingBottom: "2px",
                      width: "fit-content",
                    }}
                  >
                    {t("shopNow")} <ArrowRight style={{ width: "10px", height: "10px" }} />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ④ Search overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            style={{ position: "fixed", inset: 0, zIndex: 100, background: "rgba(0,0,0,0.38)" }}
            onClick={(e) => { if (e.target === e.currentTarget) { setSearchOpen(false); setSearchQuery(""); } }}
          >
            <motion.div
              initial={{ y: -12 }}
              animate={{ y: 0 }}
              exit={{ y: -12 }}
              transition={{ duration: 0.18 }}
              style={{ background: "#fff", padding: "24px", boxShadow: "0 4px 32px rgba(0,0,0,0.12)" }}
            >
              {/* Input row */}
              <div style={{ maxWidth: "760px", margin: "0 auto", display: "flex", alignItems: "center", gap: "12px", borderBottom: "2px solid #1a1a1a", paddingBottom: "14px" }}>
                <Search style={{ width: "20px", height: "20px", color: "#999", flexShrink: 0 }} />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t("searchPlaceholder")}
                  style={{ flex: 1, border: "none", outline: "none", fontSize: "18px", color: "#1a1a1a", background: "transparent" }}
                />
                <button onClick={() => { setSearchOpen(false); setSearchQuery(""); }}
                  style={{ background: "none", border: "none", cursor: "pointer", color: "#999", padding: "2px" }}>
                  <X style={{ width: "20px", height: "20px" }} />
                </button>
              </div>

              {/* Suggestions */}
              <div style={{ maxWidth: "760px", margin: "20px auto 4px" }}>
                {searchQuery.length < 2 ? (
                  <div>
                    {/* Recent searches */}
                    {recentSearches.length > 0 && (
                      <div style={{ marginBottom: "20px" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
                          <p style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "#bbb", margin: 0 }}>
                            Recent Searches
                          </p>
                          <button
                            onClick={() => { setRecentSearches([]); localStorage.removeItem("amara_recent_searches"); }}
                            style={{ fontSize: "10px", color: "#bbb", background: "none", border: "none", cursor: "pointer", padding: 0 }}
                          >
                            Clear
                          </button>
                        </div>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                          {recentSearches.map((s) => (
                            <button key={s} onClick={() => setSearchQuery(s)}
                              style={{ padding: "6px 12px", border: "1px solid #e0e0e0", borderRadius: "2px", fontSize: "12px", color: "#555", background: "#fafafa", cursor: "pointer", display: "flex", alignItems: "center", gap: "5px" }}>
                              🕐 {s}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                    <p style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "#bbb", margin: "0 0 12px" }}>
                      {t("trendingSearches")}
                    </p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                      {TRENDING.map((s) => (
                        <button key={s} onClick={() => setSearchQuery(s)}
                          style={{ padding: "7px 14px", border: "1px solid #e5e5e5", borderRadius: "2px", fontSize: "13px", color: "#444", background: "#fff", cursor: "pointer" }}>
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div style={{ display: "flex", gap: "40px", flexWrap: "wrap" }}>
                    {/* Products column */}
                    {searchResults.prods.length > 0 && (
                      <div style={{ flex: "2 1 320px" }}>
                        <p style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "#bbb", margin: "0 0 12px" }}>{t("searchProducts")}</p>
                        {searchResults.prods.map((p, i) => (
                          <Link key={p.id} href={`/product/${p.id}`}
                            onClick={() => { saveSearch(searchQuery); setSearchOpen(false); setSearchQuery(""); setSearchSelectedIdx(-1); }}
                            style={{ display: "flex", alignItems: "center", gap: "12px", padding: "9px 6px", textDecoration: "none", borderBottom: "1px solid #f5f5f5", background: searchSelectedIdx === i ? "#f8f8f8" : "transparent", borderRadius: "4px", transition: "all 0.1s" }}>
                            <img src={p.image} alt={p.name} style={{ width: "40px", height: "40px", objectFit: "cover", background: "#f5f5f5", flexShrink: 0 }} />
                            <div>
                              <p style={{ fontSize: "14px", color: "#1a1a1a", margin: "0 0 2px", fontWeight: 500 }}>{p.name}</p>
                              <p style={{ fontSize: "12px", color: "#888", margin: 0 }}>{p.brand} · ${p.price}</p>
                            </div>
                          </Link>
                        ))}
                      </div>
                    )}
                    {/* Brands + Categories column */}
                    {(searchResults.brands.length > 0 || searchResults.categories.length > 0) && (
                      <div style={{ flex: "1 1 180px" }}>
                        {searchResults.brands.length > 0 && (
                          <div style={{ marginBottom: searchResults.categories.length > 0 ? "20px" : "0" }}>
                            <p style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "#bbb", margin: "0 0 12px" }}>{t("searchBrands")}</p>
                            {searchResults.brands.map((b) => (
                              <Link key={b} href={`/brand/${b.toLowerCase().replace(/\s+/g, "-")}`}
                                onClick={() => { saveSearch(searchQuery); setSearchOpen(false); setSearchQuery(""); setSearchSelectedIdx(-1); }}
                                style={{ display: "flex", alignItems: "center", gap: "10px", padding: "10px 0", textDecoration: "none", borderBottom: "1px solid #f5f5f5" }}>
                                <div style={{ width: "30px", height: "30px", background: "#f5f5f5", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "11px", fontWeight: 700, color: "#888", flexShrink: 0 }}>
                                  {b.charAt(0)}
                                </div>
                                <div>
                                  <p style={{ fontSize: "14px", color: "#1a1a1a", margin: "0 0 1px", fontWeight: 500 }}>{b}</p>
                                  <p style={{ fontSize: "11px", color: "#aaa", margin: 0 }}>{t("viewAllProducts")}</p>
                                </div>
                              </Link>
                            ))}
                          </div>
                        )}
                        {searchResults.categories.length > 0 && (
                          <div>
                            <p style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "#bbb", margin: "0 0 12px" }}>Categories</p>
                            {searchResults.categories.map((c) => (
                              <Link key={c} href={`/shop?category=${encodeURIComponent(c)}`}
                                onClick={() => { saveSearch(searchQuery); setSearchOpen(false); setSearchQuery(""); setSearchSelectedIdx(-1); }}
                                style={{ display: "flex", alignItems: "center", gap: "10px", padding: "10px 0", textDecoration: "none", borderBottom: "1px solid #f5f5f5" }}>
                                <div style={{ width: "30px", height: "30px", background: "#f0f0f0", borderRadius: "4px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px", flexShrink: 0 }}>
                                  🏷️
                                </div>
                                <p style={{ fontSize: "14px", color: "#1a1a1a", margin: 0, fontWeight: 500 }}>{c}</p>
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                    {/* No results */}
                    {searchResults.prods.length === 0 && searchResults.brands.length === 0 && searchResults.categories.length === 0 && (
                      <p style={{ fontSize: "14px", color: "#888" }}>{t("noResultsFor")} "{searchQuery}"</p>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ⑤ Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "tween", duration: 0.28, ease: "easeOut" }}
            style={{ position: "fixed", inset: 0, background: "#fff", zIndex: 100, overflowY: "auto", display: "flex", flexDirection: "column" }}
          >
            {/* Drawer header */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 20px", borderBottom: "1px solid #f0f0f0", flexShrink: 0 }}>
              <Link href="/" onClick={() => setMobileOpen(false)}
                style={{ fontFamily: "Georgia, serif", fontSize: "16px", letterSpacing: "0.1em", color: "#1a1a1a", textDecoration: "none", fontWeight: 600, textTransform: "uppercase" }}>
                Amara Beauty
              </Link>
              <button onClick={() => setMobileOpen(false)} style={{ background: "none", border: "none", cursor: "pointer", padding: "4px" }}>
                <X style={{ width: "22px", height: "22px", color: "#1a1a1a" }} />
              </button>
            </div>

            {/* Accordion links */}
            <div style={{ flex: 1, overflowY: "auto" }}>
              {NAV_ITEMS.map((item) => (
                <div key={item.label} style={{ borderBottom: "1px solid #f5f5f5" }}>
                  {item.hasMenu ? (
                    <>
                      <button
                        onClick={() => setExpandedMobile(expandedMobile === item.label ? null : item.label)}
                        style={{
                          width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between",
                          padding: "16px 20px", background: "none", border: "none", cursor: "pointer",
                          fontSize: "13px", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", color: "#1a1a1a",
                        }}>
                        {t(item.tKey)}
                        <ChevronDown style={{
                          width: "15px", height: "15px", color: "#999",
                          transform: expandedMobile === item.label ? "rotate(180deg)" : "none",
                          transition: "transform 0.2s",
                        }} />
                      </button>
                      <AnimatePresence>
                        {expandedMobile === item.label && MEGA[item.label] && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            style={{ overflow: "hidden" }}>
                            <div style={{ padding: "0 20px 16px", background: "#fafafa" }}>
                              {MEGA[item.label].columns.map((col, ci) => (
                                <div key={ci} style={{ marginTop: "16px" }}>
                                  <p style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#bbb", margin: "0 0 10px" }}>
                                    {col.heading}
                                  </p>
                                  {col.links.map((link) => (
                                    <Link key={link.label} href={link.href}
                                      onClick={() => setMobileOpen(false)}
                                      style={{ display: "block", padding: "8px 0", fontSize: "14px", color: "#444", textDecoration: "none" }}>
                                      {link.label}
                                    </Link>
                                  ))}
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link href={item.href}
                      onClick={() => setMobileOpen(false)}
                      style={{
                        display: "block", padding: "16px 20px",
                        fontSize: "13px", fontWeight: 700, letterSpacing: "0.06em",
                        textTransform: "uppercase", textDecoration: "none",
                        color: item.accent ? "#b8860b" : "#1a1a1a",
                      }}>
                      {t(item.tKey)}
                    </Link>
                  )}
                </div>
              ))}
            </div>

            {/* Mobile bottom actions */}
            <div style={{ padding: "20px", borderTop: "1px solid #f0f0f0", display: "flex", flexDirection: "column", gap: "10px" }}>
              {/* Language switcher — mobile */}
              <div style={{ display: "flex", gap: "0", border: "1px solid #e5e5e5" }}>
                <button
                  onClick={() => setLanguage("en")}
                  style={{
                    flex: 1, padding: "10px", background: language === "en" ? "#1a1a1a" : "#fff",
                    color: language === "en" ? "#fff" : "#888",
                    border: "none", cursor: "pointer", fontSize: "12px", fontWeight: 700, letterSpacing: "0.08em",
                  }}
                >
                  English
                </button>
                <button
                  onClick={() => setLanguage("so")}
                  style={{
                    flex: 1, padding: "10px", background: language === "so" ? "#1a1a1a" : "#fff",
                    color: language === "so" ? "#fff" : "#888",
                    border: "none", borderLeft: "1px solid #e5e5e5", cursor: "pointer", fontSize: "12px", fontWeight: 700, letterSpacing: "0.08em",
                  }}
                >
                  Soomaali
                </button>
              </div>
              {!user ? (
                <button onClick={() => { setMobileOpen(false); openAuthModal("login"); }}
                  style={{ padding: "13px", background: "#1a1a1a", color: "#fff", border: "none", cursor: "pointer", fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }}
                  data-testid="button-mobile-signin">
                  {t("signIn")}
                </button>
              ) : (
                <button onClick={() => { setMobileOpen(false); logout(); }}
                  style={{ padding: "13px", background: "#f5f5f5", color: "#1a1a1a", border: "1px solid #e5e5e5", cursor: "pointer", fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }}
                  data-testid="button-mobile-signout">
                  {t("signOut")} ({user.name})
                </button>
              )}
              <a href="https://wa.me/252659994735" target="_blank" rel="noopener noreferrer"
                style={{ padding: "13px", background: "#25D366", color: "#fff", textDecoration: "none", textAlign: "center", fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }}>
                {t("whatsappUs")}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
