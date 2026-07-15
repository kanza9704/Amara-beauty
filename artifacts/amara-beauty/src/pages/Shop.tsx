import { useState, useMemo, useEffect, useCallback } from "react";
import { useSearch } from "wouter/use-browser-location";
import { Link } from "wouter";
import { products, getBrands, Product } from "../data/products";
import ProductCard from "../components/ProductCard";
import { Slider } from "@/components/ui/slider";
import { ChevronDown, SlidersHorizontal, X, Heart, ShoppingBag, ChevronLeft, ChevronRight } from "lucide-react";
import { useCart } from "../contexts/CartContext";
import { useWishlist } from "../contexts/WishlistContext";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "../contexts/LanguageContext";

interface ShopProps {
  defaultFilter?: "all" | "best-sellers" | "new-arrivals";
}

const CATEGORIES = ["Makeup", "Skincare", "Perfume", "Body Care"];

const MAKEUP_SUBCATS   = ["Foundation","Concealer","Powder","Primer","Setting Spray","Blush","Bronzer","Highlighter","Contour","Lipstick","Lip Gloss","Lip Liner","Lip Oil","Eyeshadow","Eyeliner","Mascara","Brow","Lashes"];
const SKINCARE_SUBCATS = ["Cleansers","Toners","Serums","Essences","Moisturizers","Sunscreens","Sheet Masks","Eye Cream"];
const PERFUME_SUBCATS  = ["Fruity","Floral","Gourmand","Woody","Fresh","Chypre"];
const FRAGRANCE_FAMILIES = ["Floral","Fruity","Gourmand","Woody","Fresh","Chypre","Oriental"];
const FRAGRANCE_GENDERS  = ["Feminine","Masculine","Unisex"];
const PERFUME_SIZES      = ["30 ml", "50 ml", "75 ml", "100 ml", "150 ml", "200 ml"];
const BODY_SUBCATS     = ["Body Lotion","Body Milk","Body SPF","Body Scrub","Body Oil"];

const SUBCATS_BY_CAT: Record<string, string[]> = {
  Makeup:      MAKEUP_SUBCATS,
  Skincare:    SKINCARE_SUBCATS,
  Perfume:     PERFUME_SUBCATS,
  "Body Care": BODY_SUBCATS,
};

const CATEGORY_COPY: Record<string, string> = {
  Makeup: "Discover bestselling complexion, lip, eye and glow essentials from the world's most-loved beauty brands.",
  Skincare: "Explore our curated selection of Korean and global skincare — cleansers, serums, moisturizers and more, chosen for East African skin.",
  Perfume: "Find your signature scent from iconic fragrance houses. From fresh florals to warm gourmands, delivered across East Africa.",
  "Body Care": "Nourish from head to toe with body lotions, milks and SPF from the brands you trust most.",
  "Best Sellers": "The products your community can't stop talking about. Cult favourites, proven performers, and top-rated bestsellers.",
  "New Arrivals": "Fresh drops from your favourite brands — be the first to discover the newest launches before everyone else.",
};

const SORT_OPTIONS = [
  { value: "recommended",  label: "Recommended" },
  { value: "newest",       label: "Newest" },
  { value: "best-sellers", label: "Best Sellers" },
  { value: "top-rated",    label: "Highest Rated" },
  { value: "price-low",    label: "Price Low → High" },
  { value: "price-high",   label: "Price High → Low" },
];

const SKIN_TYPES     = ["Dry","Oily","Combination","Normal","Sensitive","All Skin Types"];
const SKIN_CONCERNS  = ["Acne","Dark Spots","Aging","Hydration","Redness","Uneven Texture","Pores","Brightening"];
const FINISHES       = ["Matte","Dewy","Natural","Satin","Luminous","Shimmer"];
const COVERAGES      = ["Sheer","Light","Medium","Full"];
const UNDERTONES     = ["Warm","Cool","Neutral","Universal"];
const KEY_INGREDIENTS = ["Niacinamide","Retinol","Hyaluronic Acid","Vitamin C","AHA/BHA","Peptides","Snail Mucin","Centella","Propolis","Ceramides"];

const PER_PAGE = 24;
const DEFAULT_OPEN = new Set(["category","price","brand","subcategory"]);

const QUICK_PILLS = [
  { label: "SKINCARE MEETS MAKEUP", tag: "Skincare meets Makeup" },
  { label: "BESTSELLERS",           filter: "best-sellers" },
  { label: "NEW ARRIVALS",          filter: "new-arrivals" },
  { label: "VEGAN",                 special: "vegan" },
  { label: "CRUELTY FREE",          special: "crueltyFree" },
  { label: "SPF",                   special: "spf" },
];

// ── Brand normalizer (case-insensitive matching) ────────────────────────────
  const normalizeBrand = (value: string) => value.trim().toLowerCase();

  // ── Accordion section ──────────────────────────────────────────────────────

function FilterSection({ label, open, onToggle, children }: {
  label: string; open: boolean; onToggle: () => void; children: React.ReactNode;
}) {
  return (
    <div style={{ borderBottom: "1px solid #e5e5e5" }}>
      <button
        onClick={onToggle}
        style={{
          width: "100%", height: "52px",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "0", background: "none", border: "none", cursor: "pointer",
        }}
      >
        <span style={{ fontSize: "14px", fontWeight: 700, color: "#1a1a1a" }}>{label}</span>
        <ChevronDown style={{
          width: "14px", height: "14px", color: "#666",
          transform: open ? "rotate(180deg)" : "none",
          transition: "transform 0.2s", flexShrink: 0,
        }} />
      </button>
      {open && <div style={{ paddingBottom: "18px" }}>{children}</div>}
    </div>
  );
}

function CheckItem({ label, checked, onChange }: { label: string; checked: boolean; onChange: () => void }) {
  return (
    <label style={{ display: "flex", alignItems: "center", gap: "10px", cursor: "pointer", padding: "5px 0" }} onClick={onChange}>
      <span style={{
        width: "16px", height: "16px",
        border: `1.5px solid ${checked ? "#000" : "#ccc"}`,
        background: checked ? "#000" : "#fff",
        borderRadius: "2px", display: "flex", alignItems: "center", justifyContent: "center",
        flexShrink: 0, transition: "all 0.1s",
      }}>
        {checked && <span style={{ width: "8px", height: "8px", background: "#fff", borderRadius: "1px" }} />}
      </span>
      <span style={{ fontSize: "13px", color: "#333", lineHeight: 1.4 }}>{label}</span>
    </label>
  );
}

function RadioItem({ label, checked, onChange }: { label: string; checked: boolean; onChange: () => void }) {
  return (
    <label style={{ display: "flex", alignItems: "center", gap: "10px", cursor: "pointer", padding: "5px 0" }} onClick={onChange}>
      <span style={{
        width: "16px", height: "16px",
        border: `1.5px solid ${checked ? "#000" : "#ccc"}`,
        borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
        flexShrink: 0, transition: "border-color 0.1s",
      }}>
        {checked && <span style={{ width: "8px", height: "8px", background: "#000", borderRadius: "50%" }} />}
      </span>
      <span style={{ fontSize: "13px", color: "#333" }}>{label}</span>
    </label>
  );
}

function ToggleChip({ label, active, onChange }: { label: string; active: boolean; onChange: () => void }) {
  return (
    <button
      onClick={onChange}
      style={{
        padding: "6px 12px",
        border: `1.5px solid ${active ? "#1a1a1a" : "#d9d9d9"}`,
        background: active ? "#1a1a1a" : "#fff",
        color: active ? "#fff" : "#333",
        fontSize: "12px", fontWeight: 600, letterSpacing: "0.03em",
        cursor: "pointer", borderRadius: "2px",
        transition: "all 0.14s",
        margin: "3px 4px 3px 0",
      }}
    >
      {label}
    </button>
  );
}

// ── Quick View Modal ────────────────────────────────────────────────────────

function QuickViewModal({ product, onClose }: { product: Product; onClose: () => void }) {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { toast } = useToast();
  const { t } = useLanguage();
  const [selectedShade, setSelectedShade] = useState(product.shades?.[0] ?? "");
  const [imgError, setImgError] = useState(false);

  const inWishlist = isInWishlist(product.id);

  const handleAdd = () => {
    addToCart(product, 1);
    toast({ title: "Added to Bag", description: `${product.name} added.` });
    onClose();
  };

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [onClose]);

  return (
    <div
      style={{
        position: "fixed", inset: 0, zIndex: 1000,
        background: "rgba(0,0,0,0.55)",
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: "20px",
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: "#fff",
          maxWidth: "720px", width: "100%",
          display: "grid", gridTemplateColumns: "1fr 1fr",
          position: "relative",
          maxHeight: "90vh", overflow: "hidden",
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Close */}
        <button
          onClick={onClose}
          style={{
            position: "absolute", top: "14px", right: "14px", zIndex: 2,
            background: "#fff", border: "1px solid #e0e0e0",
            width: "32px", height: "32px", borderRadius: "50%",
            display: "flex", alignItems: "center", justifyContent: "center",
            cursor: "pointer",
          }}
        >
          <X style={{ width: "14px", height: "14px" }} />
        </button>

        {/* Image */}
        <div style={{ background: "#f5f5f5", aspectRatio: "3/4", position: "relative", overflow: "hidden" }}>
          <img
            src={imgError ? "/images/type-foundation.png" : product.image}
            alt={product.name}
            onError={() => setImgError(true)}
            style={{ width: "100%", height: "100%", objectFit: "contain", padding: "32px" }}
          />
        </div>

        {/* Info */}
        <div style={{ padding: "32px 28px 28px", overflowY: "auto", display: "flex", flexDirection: "column", gap: "14px" }}>
          <p style={{ fontSize: "10px", fontWeight: 700, color: "#888", letterSpacing: "0.07em", textTransform: "uppercase", margin: 0 }}>
            {product.brand}
          </p>
          <h2 style={{ fontSize: "17px", fontWeight: 500, color: "#1a1a1a", margin: 0, lineHeight: 1.3 }}>
            {product.name}
          </h2>

          {/* Rating */}
          <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
            {[1,2,3,4,5].map(i => (
              <span key={i} style={{ fontSize: "13px", color: i <= Math.round(product.rating) ? "#d4a017" : "#e0e0e0" }}>★</span>
            ))}
            <span style={{ fontSize: "12px", color: "#888", marginLeft: "4px" }}>
              {product.rating} ({product.reviews?.toLocaleString()})
            </span>
          </div>

          {/* Price */}
          <p style={{ fontSize: "18px", fontWeight: 700, color: "#1a1a1a", margin: 0 }}>
            ${product.price.toFixed(2)}
          </p>

          {/* Description snippet */}
          {product.description && (
            <p style={{ fontSize: "13px", color: "#555", lineHeight: 1.6, margin: 0,
              display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
              {product.description}
            </p>
          )}

          {/* Shades */}
          {product.shades && product.shades.length > 0 && (
            <div>
              <p style={{ fontSize: "12px", color: "#888", marginBottom: "8px" }}>
                Color: <strong style={{ color: "#1a1a1a" }}>{selectedShade}</strong>
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {product.shades.slice(0, 12).map(shade => {
                  const hex = product.shadeColors?.[shade] ?? "#ccc";
                  return (
                    <button
                      key={shade}
                      title={shade}
                      onClick={() => setSelectedShade(shade)}
                      style={{
                        width: "28px", height: "28px", borderRadius: "50%",
                        background: hex,
                        border: "none",
                        boxShadow: selectedShade === shade
                          ? "0 0 0 2px #fff, 0 0 0 3.5px #1a1a1a"
                          : "0 0 0 1px #ddd",
                        cursor: "pointer",
                        transition: "box-shadow 0.12s",
                      }}
                    />
                  );
                })}
              </div>
            </div>
          )}

          {/* Actions */}
          <div style={{ display: "flex", gap: "8px", marginTop: "auto" }}>
            <button
              onClick={handleAdd}
              style={{
                flex: 1, height: "46px",
                background: "#1a1a1a", color: "#fff",
                border: "none", cursor: "pointer",
                fontSize: "12px", fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase",
                display: "flex", alignItems: "center", justifyContent: "center", gap: "7px",
              }}
            >
              <ShoppingBag style={{ width: "14px", height: "14px" }} />
              {t("addToBag")}
            </button>
            <button
              onClick={() => toggleWishlist(product)}
              style={{
                width: "46px", height: "46px",
                border: "1px solid #ddd", background: "#fff",
                display: "flex", alignItems: "center", justifyContent: "center",
                cursor: "pointer",
              }}
            >
              <Heart style={{
                width: "16px", height: "16px",
                fill: inWishlist ? "#c0392b" : "none",
                color: inWishlist ? "#c0392b" : "#333",
              }} />
            </button>
          </div>

          <Link
            href={`/product/${product.id}`}
            onClick={onClose}
            style={{ fontSize: "12px", color: "#888", textDecoration: "underline", textAlign: "center" }}
          >
            {t("viewFullDetails")}
          </Link>
        </div>
      </div>
    </div>
  );
}

// ── Pagination ──────────────────────────────────────────────────────────────

function Pagination({ page, pageCount, onPage }: { page: number; pageCount: number; onPage: (p: number) => void }) {
  if (pageCount <= 1) return null;

  const pages: (number | "…")[] = [];
  if (pageCount <= 7) {
    for (let i = 1; i <= pageCount; i++) pages.push(i);
  } else {
    pages.push(1);
    if (page > 3) pages.push("…");
    for (let i = Math.max(2, page - 1); i <= Math.min(pageCount - 1, page + 1); i++) pages.push(i);
    if (page < pageCount - 2) pages.push("…");
    pages.push(pageCount);
  }

  const btnBase: React.CSSProperties = {
    width: "38px", height: "38px",
    display: "flex", alignItems: "center", justifyContent: "center",
    border: "1px solid #e0e0e0", background: "#fff",
    cursor: "pointer", fontSize: "13px", color: "#333",
    transition: "all 0.12s",
  };

  return (
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "center",
      gap: "4px", paddingTop: "56px", paddingBottom: "16px",
    }}>
      <button
        onClick={() => onPage(page - 1)}
        disabled={page === 1}
        style={{
          ...btnBase,
          width: "auto", padding: "0 14px", gap: "4px",
          opacity: page === 1 ? 0.4 : 1,
          cursor: page === 1 ? "default" : "pointer",
        }}
      >
        <ChevronLeft style={{ width: "14px", height: "14px" }} />
        Prev
      </button>

      {pages.map((p, i) =>
        p === "…" ? (
          <span key={`ellipsis-${i}`} style={{ width: "38px", textAlign: "center", color: "#888", fontSize: "13px" }}>…</span>
        ) : (
          <button
            key={p}
            onClick={() => onPage(p)}
            style={{
              ...btnBase,
              background: p === page ? "#1a1a1a" : "#fff",
              color: p === page ? "#fff" : "#333",
              border: p === page ? "1px solid #1a1a1a" : "1px solid #e0e0e0",
              fontWeight: p === page ? 700 : 400,
            }}
          >
            {p}
          </button>
        )
      )}

      <button
        onClick={() => onPage(page + 1)}
        disabled={page === pageCount}
        style={{
          ...btnBase,
          width: "auto", padding: "0 14px", gap: "4px",
          opacity: page === pageCount ? 0.4 : 1,
          cursor: page === pageCount ? "default" : "pointer",
        }}
      >
        Next
        <ChevronRight style={{ width: "14px", height: "14px" }} />
      </button>
    </div>
  );
}

// ── Main component ─────────────────────────────────────────────────────────

export default function Shop({ defaultFilter = "all" }: ShopProps) {
  const { t } = useLanguage();
  const searchString = useSearch();
  const searchParams = useMemo(() => new URLSearchParams(searchString), [searchString]);

  const [category,        setCategory]        = useState<string>(searchParams.get("category") || "all");
  const [subcategory,     setSubcategory]      = useState<string>(searchParams.get("subcategory") || "all");
  const [selectedBrands,  setSelectedBrands]   = useState<string[]>(() => {
    const b = searchParams.get("brand");
    return b ? [b] : [];
  });
  const [priceRange,      setPriceRange]       = useState<[number, number]>([0, 500]);
  const [sort,            setSort]             = useState("recommended");
  const [openSections,    setOpenSections]     = useState<Set<string>>(DEFAULT_OPEN);
  const [sidebarOpen,     setSidebarOpen]      = useState(true);
  const [mobileSidebar,   setMobileSidebar]    = useState(false);
  const [page,            setPage]             = useState(1);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [searchText, setSearchText] = useState(() => searchParams.get("q") || "");

  // ── New filter states ──────────────────────────────────────────────────
  const [filterVegan,        setFilterVegan]       = useState(false);
  const [filterCrueltyFree,  setFilterCrueltyFree] = useState(false);
  const [filterSPF,          setFilterSPF]         = useState(false);
  const [skinTypes,          setSkinTypes]         = useState<Set<string>>(new Set());
  const [skinConcerns,       setSkinConcerns]      = useState<Set<string>>(new Set());
  const [finishes,           setFinishes]          = useState<Set<string>>(new Set());
  const [coverages,          setCoverages]         = useState<Set<string>>(new Set());
  const [undertones,         setUndertones]        = useState<Set<string>>(new Set());
  const [keyIngredients,     setKeyIngredients]    = useState<Set<string>>(new Set());
  // ── Fragrance-specific filter states ─────────────────────────────────
  const [fragranceFamilies,  setFragranceFamilies] = useState<Set<string>>(new Set());
  const [fragranceGenders,   setFragranceGenders]  = useState<Set<string>>(new Set());
  const [filterSizes,        setFilterSizes]       = useState<Set<string>>(new Set());
  const [brandSearch,        setBrandSearch]        = useState("");

  useEffect(() => {
    const cat = searchParams.get("category") || "all";
    const sub = searchParams.get("subcategory") || "all";
    const br  = searchParams.get("brand") || "";
    const q   = searchParams.get("q") || "";
    setCategory(cat);
    setSubcategory(sub);
    setSelectedBrands(br ? [br] : []);
    setSearchText(q);
  }, [searchParams]);

  const brands = getBrands();

  // Reset page whenever any filter changes
  useEffect(() => { setPage(1); },
    [category, subcategory, selectedBrands, priceRange, sort, filterVegan, filterCrueltyFree, filterSPF, skinTypes, skinConcerns, finishes, coverages, undertones, keyIngredients, searchText, fragranceFamilies, fragranceGenders, filterSizes]);

  const toggleSection   = useCallback((id: string) => {
    setOpenSections(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });
  }, []);
  const toggleBrand     = useCallback((b: string) => {
    setSelectedBrands(prev => prev.includes(b) ? prev.filter(x => x !== b) : [...prev, b]);
  }, []);
  const toggleSet       = useCallback((setter: React.Dispatch<React.SetStateAction<Set<string>>>, value: string) => {
    setter(prev => { const n = new Set(prev); n.has(value) ? n.delete(value) : n.add(value); return n; });
  }, []);

  const clearAll = useCallback(() => {
    setCategory("all"); setSubcategory("all");
    setSelectedBrands([]); setPriceRange([0, 500]);
    setFilterVegan(false); setFilterCrueltyFree(false); setFilterSPF(false);
    setSkinTypes(new Set()); setSkinConcerns(new Set());
    setFinishes(new Set()); setCoverages(new Set()); setUndertones(new Set());
    setKeyIngredients(new Set()); setSearchText("");
    setFragranceFamilies(new Set()); setFragranceGenders(new Set()); setFilterSizes(new Set());
    setPage(1);
  }, []);

  const activeFilterCount = useMemo(() => {
    let n = 0;
    if (category !== "all") n++;
    if (subcategory !== "all") n++;
    n += selectedBrands.length;
    if (priceRange[0] > 0 || priceRange[1] < 500) n++;
    if (filterVegan) n++;
    if (filterCrueltyFree) n++;
    if (filterSPF) n++;
    n += skinTypes.size + skinConcerns.size + finishes.size + coverages.size + undertones.size + keyIngredients.size;
    n += (category === "Perfume" ? fragranceFamilies.size + fragranceGenders.size : 0) + filterSizes.size;
    return n;
  }, [category, subcategory, selectedBrands, priceRange, filterVegan, filterCrueltyFree, filterSPF, skinTypes, skinConcerns, finishes, coverages, undertones, keyIngredients, fragranceFamilies, fragranceGenders, filterSizes]);

  const filteredProducts = useMemo(() => {
    let list = [...products];
    if (defaultFilter === "best-sellers")  list = list.filter(p => p.isBestSeller);
    else if (defaultFilter === "new-arrivals") list = list.filter(p => p.isNew);

    if (category !== "all") list = list.filter(p => p.category === category);
    if (subcategory === "Skincare meets Makeup") {
      list = list.filter(p => p.tags?.includes("Skincare meets Makeup"));
    } else if (subcategory !== "all") {
      list = list.filter(p => p.subcategory === subcategory);
    }
    if (selectedBrands.length > 0) {
        list = list.filter(p =>
          selectedBrands.some(b => normalizeBrand(b) === normalizeBrand(p.brand))
        );
      }
    list = list.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

    if (filterVegan)       list = list.filter(p => p.vegan);
    if (filterCrueltyFree) list = list.filter(p => p.crueltyFree);
    if (filterSPF)         list = list.filter(p => p.hasSPF);

    if (skinTypes.size > 0)
      list = list.filter(p => p.skinType?.some(t => skinTypes.has(t)));
    if (skinConcerns.size > 0)
      list = list.filter(p => p.skinConcern?.some(c => skinConcerns.has(c)));
    if (finishes.size > 0)
      list = list.filter(p => p.finish && finishes.has(p.finish));
    if (coverages.size > 0)
      list = list.filter(p => p.coverage && coverages.has(p.coverage));
    if (undertones.size > 0)
      list = list.filter(p => p.undertone && undertones.has(p.undertone));
    if (keyIngredients.size > 0)
      list = list.filter(p => p.keyIngredients?.some(i => keyIngredients.has(i)));

    if (fragranceFamilies.size > 0)
      list = list.filter(p => p.fragranceFamily && fragranceFamilies.has(p.fragranceFamily));
    if (fragranceGenders.size > 0)
      list = list.filter(p => p.gender && fragranceGenders.has(p.gender));
    if (filterSizes.size > 0)
      list = list.filter(p => p.sizes && p.sizes.some(s => filterSizes.has(s.label)));

    if (searchText.trim()) {
      const words = searchText.trim().toLowerCase().split(/\s+/).filter(Boolean);
      list = list.filter(p => {
        const haystack = [
          p.name, p.brand, p.subcategory, p.description,
          ...(p.tags ?? [])
        ].join(' ').toLowerCase();
        return words.every(w => haystack.includes(w));
      });
    }

    return list;
  }, [category, subcategory, selectedBrands, priceRange, defaultFilter, filterVegan, filterCrueltyFree, filterSPF, skinTypes, skinConcerns, finishes, coverages, undertones, keyIngredients, searchText, fragranceFamilies, fragranceGenders, filterSizes]);

  const sortedProducts = useMemo(() => {
    const list = [...filteredProducts];
    if (sort === "price-low")    list.sort((a, b) => a.price - b.price);
    else if (sort === "price-high")   list.sort((a, b) => b.price - a.price);
    else if (sort === "newest")       list.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    else if (sort === "best-sellers") list.sort((a, b) => (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0));
    else if (sort === "top-rated")    list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [filteredProducts, sort]);

  const pageCount = Math.ceil(sortedProducts.length / PER_PAGE);

  const paginatedProducts = useMemo(() => {
    const start = (page - 1) * PER_PAGE;
    return sortedProducts.slice(start, start + PER_PAGE);
  }, [sortedProducts, page]);

  const pageTitle =
    defaultFilter === "best-sellers" ? "Best Sellers"
    : defaultFilter === "new-arrivals" ? "New Arrivals"
    : subcategory !== "all" ? subcategory
    : category !== "all" ? category
    : selectedBrands.length === 1 ? selectedBrands[0]
    : "All Products";

  const editorialCopy =
    defaultFilter === "best-sellers" ? CATEGORY_COPY["Best Sellers"]
    : defaultFilter === "new-arrivals" ? CATEGORY_COPY["New Arrivals"]
    : category !== "all" ? CATEGORY_COPY[category]
    : undefined;

  const subcatsForCat = category !== "all" ? (SUBCATS_BY_CAT[category] || []) : [];

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  const handlePage = useCallback((p: number) => { setPage(p); scrollToTop(); }, []);

  // ── Sidebar ──────────────────────────────────────────────────────────────

  const SidebarContent = () => (
    <div>
      {activeFilterCount > 0 && (
        <button
          onClick={clearAll}
          style={{
            width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between",
            background: "#f5f5f5", border: "1px solid #e5e5e5",
            padding: "10px 14px", marginBottom: "8px", cursor: "pointer",
            fontSize: "12px", fontWeight: 600, color: "#1a1a1a", letterSpacing: "0.04em",
          }}
        >
          <span>Clear all ({activeFilterCount})</span>
          <X style={{ width: "12px", height: "12px" }} />
        </button>
      )}

      {/* Category */}
      {defaultFilter === "all" && (
        <FilterSection label="Category" open={openSections.has("category")} onToggle={() => toggleSection("category")}>
          <RadioItem label="All" checked={category === "all"} onChange={() => { setCategory("all"); setSubcategory("all"); }} />
          {CATEGORIES.map(cat => (
            <RadioItem key={cat} label={cat} checked={category === cat} onChange={() => { setCategory(cat); setSubcategory("all"); }} />
          ))}
        </FilterSection>
      )}

      {/* Subcategory */}
      {subcatsForCat.length > 0 && (
        <FilterSection label={category} open={openSections.has("subcategory")} onToggle={() => toggleSection("subcategory")}>
          <RadioItem label={`All ${category}`} checked={subcategory === "all"} onChange={() => setSubcategory("all")} />
          {subcatsForCat.map(sub => (
            <RadioItem key={sub} label={sub} checked={subcategory === sub} onChange={() => setSubcategory(sub)} />
          ))}
        </FilterSection>
      )}

      {/* Price */}
      <FilterSection label="Price" open={openSections.has("price")} onToggle={() => toggleSection("price")}>
        <div style={{ paddingTop: "8px" }}>
          <Slider value={priceRange} max={500} step={5} onValueChange={v => setPriceRange(v as [number, number])} />
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: "12px" }}>
            <span style={{ fontSize: "13px", color: "#444" }}>${priceRange[0]}</span>
            <span style={{ fontSize: "13px", color: "#444" }}>${priceRange[1]}</span>
          </div>
        </div>
      </FilterSection>

      {/* Brand */}
      <FilterSection label="Brand" open={openSections.has("brand")} onToggle={() => toggleSection("brand")}>
        {/* Brand search */}
        <div style={{ position: "relative", marginBottom: "10px" }}>
          <svg style={{ position: "absolute", left: "9px", top: "50%", transform: "translateY(-50%)", width: "12px", height: "12px", color: "#aaa", pointerEvents: "none" }}
            viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="8.5" cy="8.5" r="5.5" /><path d="M13 13l3 3" strokeLinecap="round" />
          </svg>
          <input
            type="text"
            placeholder="Search brands..."
            value={brandSearch}
            onChange={e => setBrandSearch(e.target.value)}
            style={{
              width: "100%", height: "34px",
              paddingLeft: "28px", paddingRight: "8px",
              border: "1px solid #e0e0e0", background: "#fafafa",
              fontSize: "12px", color: "#1a1a1a", outline: "none",
              boxSizing: "border-box", borderRadius: "2px",
            }}
          />
        </div>
        {selectedBrands.length > 0 && (
          <button
            onClick={() => setSelectedBrands([])}
            style={{
              fontSize: "11px", color: "#888", background: "none", border: "none",
              cursor: "pointer", padding: "0 0 8px", textDecoration: "underline",
            }}
          >
            Clear brands ({selectedBrands.length})
          </button>
        )}
        <div style={{ maxHeight: "220px", overflowY: "auto", paddingRight: "4px" }}>
          {brands
            .filter(b => !brandSearch.trim() || b.toLowerCase().includes(brandSearch.trim().toLowerCase()))
            .map(b => (
              <CheckItem key={b} label={b} checked={selectedBrands.includes(b)} onChange={() => toggleBrand(b)} />
            ))}
        </div>
      </FilterSection>

      {/* ── PERFUME SIZE ─────────────────────────────────── */}
      {category === "Perfume" && (
        <FilterSection label="Size" open={openSections.has("perfSize")} onToggle={() => toggleSection("perfSize")}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
            {PERFUME_SIZES.map(sizeLabel => (
              <button
                key={sizeLabel}
                onClick={() => setFilterSizes(prev => { const n = new Set(prev); n.has(sizeLabel) ? n.delete(sizeLabel) : n.add(sizeLabel); return n; })}
                style={{
                  padding: "4px 12px", fontSize: "12px", border: "1px solid",
                  borderColor: filterSizes.has(sizeLabel) ? "#1a1a1a" : "#d1d1d1",
                  background: filterSizes.has(sizeLabel) ? "#1a1a1a" : "transparent",
                  color: filterSizes.has(sizeLabel) ? "#fff" : "#555",
                  cursor: "pointer", transition: "all 0.15s",
                }}
              >
                {sizeLabel}
              </button>
            ))}
          </div>
        </FilterSection>
      )}

      {/* ── FRAGRANCE FAMILY — only shown for Perfume ────── */}
      {category === "Perfume" && (
        <FilterSection label="Fragrance Family" open={openSections.has("fragranceFamily")} onToggle={() => toggleSection("fragranceFamily")}>
          <div style={{ display: "flex", flexWrap: "wrap" }}>
            {FRAGRANCE_FAMILIES.map(f => (
              <ToggleChip key={f} label={f} active={fragranceFamilies.has(f)} onChange={() => toggleSet(setFragranceFamilies, f)} />
            ))}
          </div>
        </FilterSection>
      )}

      {/* ── FRAGRANCE GENDER ─────────────────────────────── */}
      {category === "Perfume" && (
        <FilterSection label="Fragrance Gender" open={openSections.has("fragranceGender")} onToggle={() => toggleSection("fragranceGender")}>
          {FRAGRANCE_GENDERS.map(g => (
            <CheckItem key={g} label={g} checked={fragranceGenders.has(g)} onChange={() => toggleSet(setFragranceGenders, g)} />
          ))}
        </FilterSection>
      )}

      {/* ── ETHICAL ──────────────────────────────────────── */}
      <FilterSection label="Ethical" open={openSections.has("ethical")} onToggle={() => toggleSection("ethical")}>
        <CheckItem label="Vegan" checked={filterVegan} onChange={() => setFilterVegan(v => !v)} />
        <CheckItem label="Cruelty Free" checked={filterCrueltyFree} onChange={() => setFilterCrueltyFree(v => !v)} />
        <CheckItem label="Has SPF" checked={filterSPF} onChange={() => setFilterSPF(v => !v)} />
      </FilterSection>

      {/* ── SKIN TYPE ─────────────────────────────────────── */}
      <FilterSection label="Skin Type" open={openSections.has("skinType")} onToggle={() => toggleSection("skinType")}>
        {SKIN_TYPES.map(t => (
          <CheckItem key={t} label={t} checked={skinTypes.has(t)} onChange={() => toggleSet(setSkinTypes, t)} />
        ))}
      </FilterSection>

      {/* ── SKIN CONCERN ─────────────────────────────────── */}
      <FilterSection label="Skin Concern" open={openSections.has("skinConcern")} onToggle={() => toggleSection("skinConcern")}>
        {SKIN_CONCERNS.map(c => (
          <CheckItem key={c} label={c} checked={skinConcerns.has(c)} onChange={() => toggleSet(setSkinConcerns, c)} />
        ))}
      </FilterSection>

      {/* ── KEY INGREDIENTS ───────────────────────────────── */}
      <FilterSection label="Key Ingredients" open={openSections.has("ingredients")} onToggle={() => toggleSection("ingredients")}>
        <div style={{ display: "flex", flexWrap: "wrap" }}>
          {KEY_INGREDIENTS.map(ing => (
            <ToggleChip key={ing} label={ing} active={keyIngredients.has(ing)} onChange={() => toggleSet(setKeyIngredients, ing)} />
          ))}
        </div>
      </FilterSection>

      {/* ── FINISH ────────────────────────────────────────── */}
      <FilterSection label="Finish" open={openSections.has("finish")} onToggle={() => toggleSection("finish")}>
        <div style={{ display: "flex", flexWrap: "wrap" }}>
          {FINISHES.map(f => (
            <ToggleChip key={f} label={f} active={finishes.has(f)} onChange={() => toggleSet(setFinishes, f)} />
          ))}
        </div>
      </FilterSection>

      {/* ── COVERAGE ─────────────────────────────────────── */}
      <FilterSection label="Coverage" open={openSections.has("coverage")} onToggle={() => toggleSection("coverage")}>
        {COVERAGES.map(c => (
          <RadioItem key={c} label={c} checked={coverages.has(c)} onChange={() => {
            setCoverages(prev => {
              const n = new Set(prev);
              n.has(c) ? n.delete(c) : n.add(c);
              return n;
            });
          }} />
        ))}
      </FilterSection>

      {/* ── UNDERTONE ─────────────────────────────────────── */}
      <FilterSection label="Undertone" open={openSections.has("undertone")} onToggle={() => toggleSection("undertone")}>
        <div style={{ display: "flex", flexWrap: "wrap" }}>
          {UNDERTONES.map(u => (
            <ToggleChip key={u} label={u} active={undertones.has(u)} onChange={() => toggleSet(setUndertones, u)} />
          ))}
        </div>
      </FilterSection>

      {/* ── FORMAT ────────────────────────────────────────── */}
      <FilterSection label="Format" open={openSections.has("format")} onToggle={() => toggleSection("format")}>
        {["Mini", "Travel Size", "Standard", "Full-size", "Jumbo", "Value Set"].map(f => (
          <CheckItem key={f} label={f} checked={false} onChange={() => {}} />
        ))}
      </FilterSection>

      {/* ── DISCOUNT ──────────────────────────────────────── */}
      <FilterSection label="Discount" open={openSections.has("discount")} onToggle={() => toggleSection("discount")}>
        {["10% off or more", "20% off or more", "30% off or more", "50% off or more"].map(r => (
          <CheckItem key={r} label={r} checked={false} onChange={() => {}} />
        ))}
      </FilterSection>
    </div>
  );

  // ── Render ────────────────────────────────────────────────────────────────

  return (
    <div style={{ background: "#fff", minHeight: "100vh" }}>

      {/* Quick View Modal */}
      {quickViewProduct && (
        <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
      )}

      {/* Page header */}
      <div style={{ borderBottom: "1px solid #e5e5e5", padding: "28px 32px 24px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "10px" }}>
          <Link href="/" style={{ fontSize: "12px", color: "#888", textDecoration: "none" }}>Home</Link>
          <span style={{ fontSize: "12px", color: "#ccc" }}>/</span>
          {category !== "all" && (
            <>
              <span style={{ fontSize: "12px", color: subcategory !== "all" ? "#888" : "#1a1a1a" }}>{category}</span>
              {subcategory !== "all" && (
                <>
                  <span style={{ fontSize: "12px", color: "#ccc" }}>/</span>
                  <span style={{ fontSize: "12px", color: "#1a1a1a" }}>{subcategory}</span>
                </>
              )}
            </>
          )}
          {category === "all" && <span style={{ fontSize: "12px", color: "#1a1a1a" }}>{pageTitle}</span>}
        </div>
        <h1 style={{ fontSize: "clamp(26px,4vw,40px)", fontWeight: 300, fontFamily: "Georgia, serif", color: "#1a1a1a", margin: "0 0 10px" }}>
          {pageTitle}
        </h1>
        {editorialCopy && (
          <p style={{ fontSize: "14px", color: "#666", maxWidth: "640px", lineHeight: 1.6, margin: 0 }}>
            {editorialCopy}
          </p>
        )}
      </div>

      {/* Category / Subcategory chip bar */}
      <div style={{
        borderBottom: "1px solid #efefef",
        overflowX: "auto",
        scrollbarWidth: "none",
      }}>
        {/* Subcategory chips — shown when a category is active */}
        {subcatsForCat.length > 0 && (
          <div style={{
            display: "flex", alignItems: "center", gap: "6px",
            padding: "12px 32px",
            borderBottom: "1px solid #f2f2f2",
          }}>
            <button
              onClick={() => setSubcategory("all")}
              style={{
                flexShrink: 0,
                padding: "8px 16px",
                border: `1.5px solid ${subcategory === "all" ? "#1a1a1a" : "#d9d9d9"}`,
                background: subcategory === "all" ? "#1a1a1a" : "#fff",
                color: subcategory === "all" ? "#fff" : "#1a1a1a",
                fontSize: "11px", fontWeight: 700,
                letterSpacing: "0.06em",
                cursor: "pointer", transition: "all 0.14s",
                whiteSpace: "nowrap",
              }}
            >
              All {category}
            </button>
            {subcatsForCat.map(sub => {
              const active = subcategory === sub;
              return (
                <button
                  key={sub}
                  onClick={() => setSubcategory(active ? "all" : sub)}
                  style={{
                    flexShrink: 0,
                    padding: "8px 16px",
                    border: `1.5px solid ${active ? "#1a1a1a" : "#d9d9d9"}`,
                    background: active ? "#1a1a1a" : "#fff",
                    color: active ? "#fff" : "#1a1a1a",
                    fontSize: "11px", fontWeight: 700,
                    letterSpacing: "0.06em",
                    cursor: "pointer", transition: "all 0.14s",
                    whiteSpace: "nowrap",
                  }}
                >
                  {sub}
                </button>
              );
            })}
          </div>
        )}

        {/* Special filter pills — always visible */}
        <div style={{
          display: "flex", alignItems: "center", gap: "8px",
          padding: "11px 32px",
        }}>
          {QUICK_PILLS.map(pill => {
            const activeTag = pill.tag ? subcategory === pill.tag : false;
            const activeSpl = pill.special === "vegan" ? filterVegan
                            : pill.special === "crueltyFree" ? filterCrueltyFree
                            : pill.special === "spf" ? filterSPF : false;
            const active = activeTag || activeSpl;

            const handleClick = () => {
              if (pill.tag) setSubcategory(activeTag ? "all" : pill.tag);
              else if (pill.special === "vegan") setFilterVegan(v => !v);
              else if (pill.special === "crueltyFree") setFilterCrueltyFree(v => !v);
              else if (pill.special === "spf") setFilterSPF(v => !v);
            };

            return (
              <button
                key={pill.label}
                onClick={handleClick}
                style={{
                  flexShrink: 0,
                  padding: "7px 16px",
                  border: `1.5px solid ${active ? "#1a1a1a" : "#e0e0e0"}`,
                  background: active ? "#1a1a1a" : "#fafafa",
                  color: active ? "#fff" : "#555",
                  fontSize: "10px", fontWeight: 700,
                  letterSpacing: "0.07em",
                  cursor: "pointer", transition: "all 0.14s",
                  whiteSpace: "nowrap",
                  borderRadius: "20px",
                }}
              >
                {pill.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Layout */}
      <div style={{ display: "flex", alignItems: "flex-start" }}>

        {/* Sidebar (desktop) */}
        <aside
          style={{
            width: sidebarOpen ? "272px" : "0",
            minWidth: sidebarOpen ? "272px" : "0",
            overflow: "hidden",
            borderRight: "1px solid #e5e5e5",
            transition: "min-width 0.25s ease, width 0.25s ease",
            flexShrink: 0, alignSelf: "stretch",
          }}
          className="hidden md:block"
        >
          <div style={{ padding: "0 24px", width: "272px" }}>
            <SidebarContent />
          </div>
        </aside>

        {/* Main */}
        <main style={{ flex: 1, padding: "0 32px 80px", minWidth: 0 }}>

          {/* Top bar */}
          <div style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            padding: "20px 0", borderBottom: "1px solid #e5e5e5", gap: "12px", flexWrap: "wrap",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: "20px", flexWrap: "wrap", flex: 1, minWidth: 0 }}>
              {/* Toggle filter button */}
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                style={{
                  alignItems: "center", gap: "7px",
                  background: "none", border: "1px solid #d9d9d9",
                  padding: "0 16px", height: "44px", cursor: "pointer",
                  fontSize: "11px", fontWeight: 700, color: "#1a1a1a",
                  letterSpacing: "0.08em", textTransform: "uppercase",
                  flexShrink: 0,
                }}
                className="hidden md:flex"
              >
                <SlidersHorizontal style={{ width: "14px", height: "14px" }} />
                {sidebarOpen ? t("hideFilters") : t("showFilters")}
                {activeFilterCount > 0 && !sidebarOpen && (
                  <span style={{
                    background: "#000", color: "#fff", fontSize: "10px", fontWeight: 700,
                    width: "18px", height: "18px", borderRadius: "50%",
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    {activeFilterCount}
                  </span>
                )}
              </button>

              {/* Search input */}
              <div style={{ position: "relative", flex: 1, maxWidth: "340px", minWidth: "160px" }}>
                <svg
                  style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", width: "14px", height: "14px", color: "#aaa", pointerEvents: "none" }}
                  viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2"
                >
                  <circle cx="8.5" cy="8.5" r="5.5" />
                  <path d="M13 13l3 3" strokeLinecap="round" />
                </svg>
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchText}
                  onChange={e => { setSearchText(e.target.value); setPage(1); }}
                  style={{
                    width: "100%", height: "44px",
                    paddingLeft: "36px", paddingRight: searchText ? "32px" : "12px",
                    border: "1px solid #d9d9d9", background: "#fff",
                    fontSize: "13px", color: "#1a1a1a",
                    outline: "none", boxSizing: "border-box",
                  }}
                  onFocus={e => { e.currentTarget.style.borderColor = "#1a1a1a"; }}
                  onBlur={e => { e.currentTarget.style.borderColor = "#d9d9d9"; }}
                />
                {searchText && (
                  <button
                    onClick={() => { setSearchText(""); setPage(1); }}
                    style={{
                      position: "absolute", right: "8px", top: "50%", transform: "translateY(-50%)",
                      background: "none", border: "none", cursor: "pointer", padding: "4px",
                      display: "flex", alignItems: "center",
                    }}
                  >
                    <X style={{ width: "13px", height: "13px", color: "#888" }} />
                  </button>
                )}
              </div>

              {/* Product count */}
              <span style={{ flexShrink: 0, display: "flex", alignItems: "baseline", gap: "6px" }}>
                <span style={{ fontSize: "24px", fontWeight: 700, color: "#1a1a1a", lineHeight: 1 }}>{filteredProducts.length}</span>
                <span style={{ fontSize: "13px", fontWeight: 400, color: "#888" }}>{filteredProducts.length === 1 ? "Product" : "Products"}</span>
              </span>
            </div>

            {/* Sort */}
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ fontSize: "13px", color: "#888" }}>{t("sortBy")}</span>
              <div style={{ position: "relative" }}>
                <select
                  value={sort}
                  onChange={e => setSort(e.target.value)}
                  style={{
                    appearance: "none",
                    border: "1px solid #d9d9d9", background: "#fff",
                    height: "44px", padding: "0 36px 0 14px",
                    fontSize: "14px", color: "#1a1a1a",
                    cursor: "pointer", outline: "none", fontWeight: 500,
                  }}
                >
                  {SORT_OPTIONS.map(o => {
                    const labelMap: Record<string, string> = {
                      "recommended":  t("recommended"),
                      "newest":       t("newest"),
                      "best-sellers": t("bestSellers"),
                      "top-rated":    t("topRated"),
                      "price-low":    t("priceLowHigh"),
                      "price-high":   t("priceHighLow"),
                    };
                    return <option key={o.value} value={o.value}>{labelMap[o.value] ?? o.label}</option>;
                  })}
                </select>
                <ChevronDown style={{
                  position: "absolute", right: "12px", top: "50%",
                  transform: "translateY(-50%)", width: "13px", height: "13px",
                  color: "#666", pointerEvents: "none",
                }} />
              </div>
            </div>
          </div>

          {/* Active filter chips */}
          {activeFilterCount > 0 && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", padding: "14px 0 0" }}>
              {category !== "all" && (
                <button
                  onClick={() => { setCategory("all"); setSubcategory("all"); }}
                  style={{ display: "flex", alignItems: "center", gap: "5px", padding: "5px 12px", border: "1px solid #1a1a1a", background: "#fff", fontSize: "12px", color: "#1a1a1a", cursor: "pointer" }}
                >
                  {subcategory !== "all" ? subcategory : category} <X style={{ width: "10px", height: "10px" }} />
                </button>
              )}
              {selectedBrands.map(b => (
                <button key={b} onClick={() => toggleBrand(b)}
                  style={{ display: "flex", alignItems: "center", gap: "5px", padding: "5px 12px", border: "1px solid #1a1a1a", background: "#fff", fontSize: "12px", color: "#1a1a1a", cursor: "pointer" }}
                >
                  {b} <X style={{ width: "10px", height: "10px" }} />
                </button>
              ))}
              {(priceRange[0] > 0 || priceRange[1] < 500) && (
                <button onClick={() => setPriceRange([0, 500])}
                  style={{ display: "flex", alignItems: "center", gap: "5px", padding: "5px 12px", border: "1px solid #1a1a1a", background: "#fff", fontSize: "12px", color: "#1a1a1a", cursor: "pointer" }}
                >
                  ${priceRange[0]}–${priceRange[1]} <X style={{ width: "10px", height: "10px" }} />
                </button>
              )}
              {[...filterSizes].map(sizeLabel => (
                <button key={sizeLabel} onClick={() => setFilterSizes(prev => { const n = new Set(prev); n.delete(sizeLabel); return n; })}
                  style={{ display: "flex", alignItems: "center", gap: "5px", padding: "5px 12px", border: "1px solid #1a1a1a", background: "#fff", fontSize: "12px", color: "#1a1a1a", cursor: "pointer" }}
                >
                  {sizeLabel} <X style={{ width: "10px", height: "10px" }} />
                </button>
              ))}
              {filterVegan && (
                <button onClick={() => setFilterVegan(false)}
                  style={{ display: "flex", alignItems: "center", gap: "5px", padding: "5px 12px", border: "1px solid #1a1a1a", background: "#fff", fontSize: "12px", color: "#1a1a1a", cursor: "pointer" }}
                >
                  Vegan <X style={{ width: "10px", height: "10px" }} />
                </button>
              )}
              {filterCrueltyFree && (
                <button onClick={() => setFilterCrueltyFree(false)}
                  style={{ display: "flex", alignItems: "center", gap: "5px", padding: "5px 12px", border: "1px solid #1a1a1a", background: "#fff", fontSize: "12px", color: "#1a1a1a", cursor: "pointer" }}
                >
                  Cruelty Free <X style={{ width: "10px", height: "10px" }} />
                </button>
              )}
              {filterSPF && (
                <button onClick={() => setFilterSPF(false)}
                  style={{ display: "flex", alignItems: "center", gap: "5px", padding: "5px 12px", border: "1px solid #1a1a1a", background: "#fff", fontSize: "12px", color: "#1a1a1a", cursor: "pointer" }}
                >
                  Has SPF <X style={{ width: "10px", height: "10px" }} />
                </button>
              )}
              {[...skinTypes].map(t => (
                <button key={t} onClick={() => toggleSet(setSkinTypes, t)}
                  style={{ display: "flex", alignItems: "center", gap: "5px", padding: "5px 12px", border: "1px solid #1a1a1a", background: "#fff", fontSize: "12px", color: "#1a1a1a", cursor: "pointer" }}
                >
                  {t} <X style={{ width: "10px", height: "10px" }} />
                </button>
              ))}
              {[...keyIngredients].map(i => (
                <button key={i} onClick={() => toggleSet(setKeyIngredients, i)}
                  style={{ display: "flex", alignItems: "center", gap: "5px", padding: "5px 12px", border: "1px solid #1a1a1a", background: "#fff", fontSize: "12px", color: "#1a1a1a", cursor: "pointer" }}
                >
                  {i} <X style={{ width: "10px", height: "10px" }} />
                </button>
              ))}
            </div>
          )}

          {/* Product grid */}
          {sortedProducts.length === 0 ? (
            <div style={{ textAlign: "center", padding: "100px 24px" }}>
              <p style={{ fontSize: "22px", color: "#888", fontFamily: "Georgia, serif", marginBottom: "8px" }}>
                {t("noProductsFound")}
              </p>
              <p style={{ fontSize: "14px", color: "#aaa", marginBottom: "28px", lineHeight: 1.6 }}>
                Try removing some filters or{category !== "all" ? ` browse all ${category} products` : " browse all products"}.
              </p>
              <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
                <button
                  onClick={clearAll}
                  style={{
                    padding: "13px 28px", background: "#000", color: "#fff",
                    border: "none", cursor: "pointer",
                    fontSize: "12px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase",
                  }}
                >
                  {t("clearFilters")}
                </button>
                {category !== "all" && (
                  <button
                    onClick={() => { setSubcategory("all"); setSelectedBrands([]); setPriceRange([0, 500]); setFilterVegan(false); setFilterCrueltyFree(false); setFilterSPF(false); setSkinTypes(new Set()); setSkinConcerns(new Set()); setFinishes(new Set()); setCoverages(new Set()); setUndertones(new Set()); setKeyIngredients(new Set()); setPage(1); }}
                    style={{
                      padding: "13px 28px", background: "#fff", color: "#1a1a1a",
                      border: "1.5px solid #1a1a1a", cursor: "pointer",
                      fontSize: "12px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase",
                    }}
                  >
                    View All {category}
                  </button>
                )}
              </div>
            </div>
          ) : (
            <>
              <div
                className="shop-product-grid"
                style={{ paddingTop: "32px" }}
              >
                {paginatedProducts.map(product => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onQuickView={setQuickViewProduct}
                  />
                ))}
              </div>

              <Pagination page={page} pageCount={pageCount} onPage={handlePage} />
            </>
          )}
        </main>
      </div>

      {/* Mobile sticky filter button */}
      <div
        className="flex md:hidden"
        style={{
          position: "fixed", bottom: "24px", left: "50%",
          transform: "translateX(-50%)", zIndex: 100,
        }}
      >
        <button
          onClick={() => setMobileSidebar(true)}
          style={{
            display: "flex", alignItems: "center", gap: "8px",
            background: "#000", color: "#fff",
            border: "none", borderRadius: "24px",
            padding: "14px 28px", cursor: "pointer",
            fontSize: "14px", fontWeight: 700, letterSpacing: "0.04em",
            boxShadow: "0 4px 20px rgba(0,0,0,0.28)",
          }}
        >
          <SlidersHorizontal style={{ width: "16px", height: "16px" }} />
          {t("filters")} {activeFilterCount > 0 && `(${activeFilterCount})`}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileSidebar && (
        <div
          style={{ position: "fixed", inset: 0, zIndex: 200, background: "rgba(0,0,0,0.45)" }}
          onClick={() => setMobileSidebar(false)}
        >
          <div
            style={{
              position: "absolute", left: 0, top: 0, bottom: 0,
              width: "min(340px, 90vw)", background: "#fff",
              overflowY: "auto", padding: "24px",
            }}
            onClick={e => e.stopPropagation()}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
              <span style={{ fontSize: "17px", fontWeight: 700, color: "#1a1a1a" }}>{t("filters")}</span>
              <button onClick={() => setMobileSidebar(false)} style={{ background: "none", border: "none", cursor: "pointer", padding: "4px" }}>
                <X style={{ width: "22px", height: "22px", color: "#1a1a1a" }} />
              </button>
            </div>
            <SidebarContent />
            <button
              onClick={() => setMobileSidebar(false)}
              style={{
                width: "100%", marginTop: "24px", height: "52px",
                background: "#000", color: "#fff", border: "none", cursor: "pointer",
                fontSize: "14px", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase",
              }}
            >
              View {sortedProducts.length} Products
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
