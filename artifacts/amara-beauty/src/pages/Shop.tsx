import { useState, useMemo, useEffect, useCallback } from "react";
import { useSearch } from "wouter/use-browser-location";
import { Link } from "wouter";
import { products, getBrands } from "../data/products";
import ProductCard from "../components/ProductCard";
import { Slider } from "@/components/ui/slider";
import { ChevronDown, SlidersHorizontal, X } from "lucide-react";

interface ShopProps {
  defaultFilter?: "all" | "best-sellers" | "new-arrivals";
}

const CATEGORIES = ["Makeup", "Skincare", "Perfume", "Body Care"];
const MAKEUP_SUBCATS   = ["Foundation", "Concealer", "Powder", "Primer", "Blush", "Bronzer", "Highlighter", "Lipstick", "Lip Gloss", "Lip Liner", "Eyeshadow", "Eyeliner", "Mascara"];
const SKINCARE_SUBCATS = ["Cleansers", "Toners", "Serums", "Essences", "Moisturizers", "Sunscreens", "Sheet Masks"];
const PERFUME_SUBCATS  = ["Fruity", "Floral", "Gourmand"];
const BODY_SUBCATS     = ["Body Lotion", "Body Milk", "Body SPF"];

const SUBCATS_BY_CAT: Record<string, string[]> = {
  Makeup: MAKEUP_SUBCATS,
  Skincare: SKINCARE_SUBCATS,
  Perfume: PERFUME_SUBCATS,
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
  { value: "price-low",    label: "Price Low → High" },
  { value: "price-high",   label: "Price High → Low" },
  { value: "top-rated",    label: "Highest Rated" },
];

const DEFAULT_OPEN = new Set(["category", "price", "brand", "subcategory"]);

const QUICK_PILLS = [
  { label: "SKINCARE MEETS MAKEUP", subcategory: "Skincare meets Makeup" },
  { label: "MAKEUP ROUTINE",        subcategory: "Makeup Routine" },
  { label: "MOST VISITED BRANDS",   subcategory: "Most Visited Brands" },
  { label: "FACE",                  subcategory: "Foundation" },
  { label: "LIPS",                  subcategory: "Lipstick" },
];

// ── Accordion section ──────────────────────────────────────────────────────

function FilterSection({
  label, open, onToggle, children,
}: {
  label: string; open: boolean; onToggle: () => void; children: React.ReactNode;
}) {
  return (
    <div style={{ borderBottom: "1px solid #e5e5e5" }}>
      <button
        onClick={onToggle}
        style={{
          width: "100%", height: "56px",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "0", background: "none", border: "none", cursor: "pointer",
        }}
      >
        <span style={{ fontSize: "15px", fontWeight: 700, color: "#1a1a1a" }}>{label}</span>
        <ChevronDown style={{
          width: "15px", height: "15px", color: "#666",
          transform: open ? "rotate(180deg)" : "none",
          transition: "transform 0.2s",
          flexShrink: 0,
        }} />
      </button>
      {open && (
        <div style={{ paddingBottom: "20px" }}>{children}</div>
      )}
    </div>
  );
}

// ── Input helpers ──────────────────────────────────────────────────────────

function CheckItem({ label, checked, onChange }: { label: string; checked: boolean; onChange: () => void }) {
  return (
    <label style={{ display: "flex", alignItems: "center", gap: "10px", cursor: "pointer", padding: "6px 0" }}>
      <span style={{
        width: "17px", height: "17px",
        border: `1.5px solid ${checked ? "#000" : "#ccc"}`,
        background: checked ? "#000" : "#fff",
        borderRadius: "2px", display: "flex", alignItems: "center", justifyContent: "center",
        flexShrink: 0, transition: "all 0.1s",
      }}>
        {checked && <span style={{ width: "9px", height: "9px", background: "#fff", borderRadius: "1px" }} />}
      </span>
      <span style={{ fontSize: "14px", color: "#333", lineHeight: 1.4 }}>{label}</span>
    </label>
  );
}

function RadioItem({ label, checked, onChange }: { label: string; checked: boolean; onChange: () => void }) {
  return (
    <label style={{ display: "flex", alignItems: "center", gap: "10px", cursor: "pointer", padding: "6px 0" }} onClick={onChange}>
      <span style={{
        width: "17px", height: "17px",
        border: `1.5px solid ${checked ? "#000" : "#ccc"}`,
        borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
        flexShrink: 0, transition: "border-color 0.1s",
      }}>
        {checked && <span style={{ width: "9px", height: "9px", background: "#000", borderRadius: "50%" }} />}
      </span>
      <span style={{ fontSize: "14px", color: "#333" }}>{label}</span>
    </label>
  );
}

// ── Main component ─────────────────────────────────────────────────────────

export default function Shop({ defaultFilter = "all" }: ShopProps) {
  const searchString = useSearch();
  const searchParams = useMemo(() => new URLSearchParams(searchString), [searchString]);

  const [category,       setCategory]       = useState<string>(searchParams.get("category") || "all");
  const [subcategory,    setSubcategory]    = useState<string>(searchParams.get("subcategory") || "all");
  const [selectedBrands, setSelectedBrands] = useState<Set<string>>(() => {
    const b = searchParams.get("brand");
    return b ? new Set([b]) : new Set();
  });
  const [priceRange,   setPriceRange]   = useState<[number, number]>([0, 200]);
  const [sort,         setSort]         = useState("recommended");
  const [openSections, setOpenSections] = useState<Set<string>>(DEFAULT_OPEN);
  const [sidebarOpen,  setSidebarOpen]  = useState(true);
  const [mobileSidebar, setMobileSidebar] = useState(false);

  useEffect(() => {
    const cat = searchParams.get("category") || "all";
    const sub = searchParams.get("subcategory") || "all";
    const br  = searchParams.get("brand") || "";
    setCategory(cat);
    setSubcategory(sub);
    setSelectedBrands(br ? new Set([br]) : new Set());
  }, [searchParams]);

  const brands = getBrands();

  const toggleSection = useCallback((id: string) => {
    setOpenSections(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }, []);

  const toggleBrand = useCallback((b: string) => {
    setSelectedBrands(prev => {
      const next = new Set(prev);
      next.has(b) ? next.delete(b) : next.add(b);
      return next;
    });
  }, []);

  const clearAll = useCallback(() => {
    setCategory("all");
    setSubcategory("all");
    setSelectedBrands(new Set());
    setPriceRange([0, 200]);
  }, []);

  const activeFilterCount = useMemo(() => {
    let n = 0;
    if (category !== "all") n++;
    if (subcategory !== "all") n++;
    n += selectedBrands.size;
    if (priceRange[0] > 0 || priceRange[1] < 200) n++;
    return n;
  }, [category, subcategory, selectedBrands, priceRange]);

  const filteredProducts = useMemo(() => {
    let list = [...products];
    if (defaultFilter === "best-sellers") list = list.filter(p => p.isBestSeller);
    else if (defaultFilter === "new-arrivals") list = list.filter(p => p.isNew);

    if (category !== "all") list = list.filter(p => p.category === category);
    if (subcategory === "Skincare meets Makeup") {
      list = list.filter(p => p.tags?.includes("Skincare meets Makeup"));
    } else if (subcategory !== "all") {
      list = list.filter(p => p.subcategory === subcategory);
    }
    if (selectedBrands.size > 0) list = list.filter(p => selectedBrands.has(p.brand));
    list = list.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

    if (sort === "price-low")    list.sort((a, b) => a.price - b.price);
    else if (sort === "price-high")   list.sort((a, b) => b.price - a.price);
    else if (sort === "newest")       list.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    else if (sort === "best-sellers") list.sort((a, b) => (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0));
    else if (sort === "top-rated")    list.sort((a, b) => b.rating - a.rating);

    return list;
  }, [category, subcategory, selectedBrands, priceRange, sort, defaultFilter]);

  const pageTitle =
    defaultFilter === "best-sellers" ? "Best Sellers"
    : defaultFilter === "new-arrivals" ? "New Arrivals"
    : subcategory !== "all" ? subcategory
    : category !== "all" ? category
    : "All Products";

  const editorialCopy =
    defaultFilter === "best-sellers" ? CATEGORY_COPY["Best Sellers"]
    : defaultFilter === "new-arrivals" ? CATEGORY_COPY["New Arrivals"]
    : category !== "all" ? CATEGORY_COPY[category]
    : undefined;

  const subcatsForCat = category !== "all" ? (SUBCATS_BY_CAT[category] || []) : [];

  // ── Sidebar content ─────────────────────────────────────────────────────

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
          <X style={{ width: "13px", height: "13px" }} />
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

      {/* Subcategory — dynamic when category selected */}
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
          <Slider value={priceRange} max={200} step={5} onValueChange={v => setPriceRange(v as [number, number])} />
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: "14px" }}>
            <span style={{ fontSize: "14px", color: "#444" }}>${priceRange[0]}</span>
            <span style={{ fontSize: "14px", color: "#444" }}>${priceRange[1]}</span>
          </div>
        </div>
      </FilterSection>

      {/* Brand */}
      <FilterSection label="Brand" open={openSections.has("brand")} onToggle={() => toggleSection("brand")}>
        <div style={{ maxHeight: "240px", overflowY: "auto", paddingRight: "4px" }}>
          {brands.map(b => (
            <CheckItem key={b} label={b} checked={selectedBrands.has(b)} onChange={() => toggleBrand(b)} />
          ))}
        </div>
      </FilterSection>

      {/* Rabatt (Discount) */}
      <FilterSection label="Rabatt" open={openSections.has("rabatt")} onToggle={() => toggleSection("rabatt")}>
        {["10% off or more", "20% off or more", "30% off or more", "40% off or more", "50% off or more"].map(r => (
          <CheckItem key={r} label={r} checked={false} onChange={() => {}} />
        ))}
      </FilterSection>

      {/* Färger (Colors) */}
      <FilterSection label="Färger" open={openSections.has("farger")} onToggle={() => toggleSection("farger")}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", paddingTop: "4px" }}>
          {[
            { label: "Nude", color: "#d4a27f" },
            { label: "Pink", color: "#f4a7b9" },
            { label: "Red",  color: "#c0392b" },
            { label: "Berry",color: "#8e2d6e" },
            { label: "Coral",color: "#e8724a" },
            { label: "Brown",color: "#7b3f00" },
            { label: "Peach",color: "#f4a460" },
          ].map(c => (
            <button
              key={c.label}
              title={c.label}
              style={{
                width: "28px", height: "28px", borderRadius: "50%",
                background: c.color, border: "2px solid #fff",
                boxShadow: "0 0 0 1.5px #ccc",
                cursor: "pointer",
              }}
              onClick={() => {}}
            />
          ))}
        </div>
      </FilterSection>

      {/* Format */}
      <FilterSection label="Format" open={openSections.has("format")} onToggle={() => toggleSection("format")}>
        {["Mini", "Travel Size", "Standard", "Full-size", "Jumbo", "Value Set"].map(f => (
          <CheckItem key={f} label={f} checked={false} onChange={() => {}} />
        ))}
      </FilterSection>
    </div>
  );

  return (
    <div style={{ background: "#fff", minHeight: "100vh" }}>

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
        <h1 style={{ fontSize: "clamp(26px, 4vw, 40px)", fontWeight: 300, fontFamily: "Georgia, serif", color: "#1a1a1a", margin: "0 0 12px" }}>
          {pageTitle}
        </h1>
        {editorialCopy && (
          <p style={{ fontSize: "14px", color: "#666", maxWidth: "640px", lineHeight: 1.6, margin: 0 }}>
            {editorialCopy}
          </p>
        )}
      </div>

      {/* Horizontal quick-filter pills — Sephora SE style */}
      <div style={{
        display: "flex", alignItems: "center", gap: "8px",
        padding: "16px 32px", overflowX: "auto",
        borderBottom: "1px solid #efefef",
        scrollbarWidth: "none",
      }}>
        {QUICK_PILLS.map((pill) => {
          const active = subcategory === pill.subcategory;
          return (
            <button
              key={pill.label}
              onClick={() => setSubcategory(active ? "all" : pill.subcategory)}
              style={{
                flexShrink: 0,
                padding: "9px 18px",
                border: `1.5px solid ${active ? "#1a1a1a" : "#d9d9d9"}`,
                background: active ? "#1a1a1a" : "#fff",
                color: active ? "#fff" : "#1a1a1a",
                fontSize: "11px", fontWeight: 700,
                letterSpacing: "0.07em",
                cursor: "pointer",
                transition: "all 0.14s ease",
                whiteSpace: "nowrap",
              }}
            >
              {pill.label}
            </button>
          );
        })}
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
            flexShrink: 0,
            alignSelf: "stretch",
          }}
          className="hidden md:block"
        >
          <div style={{ padding: "0 24px", width: "272px" }}>
            <SidebarContent />
          </div>
        </aside>

        {/* Right content */}
        <main style={{ flex: 1, padding: "0 32px 80px", minWidth: 0 }}>

          {/* Top bar */}
          <div style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            padding: "20px 0", borderBottom: "1px solid #e5e5e5", gap: "12px",
            flexWrap: "wrap",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
              {/* Dölj/Visa Filter — desktop */}
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                style={{
                  display: "flex", alignItems: "center", gap: "7px",
                  background: "none", border: "1px solid #d9d9d9",
                  padding: "0 16px", height: "44px", cursor: "pointer",
                  fontSize: "11px", fontWeight: 700, color: "#1a1a1a",
                  letterSpacing: "0.08em", textTransform: "uppercase",
                }}
                className="hidden md:flex"
              >
                <SlidersHorizontal style={{ width: "14px", height: "14px" }} />
                {sidebarOpen ? "Dölj Filter" : "Visa Filter"}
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

              {/* Product count — large per spec */}
              <span style={{ fontSize: "28px", fontWeight: 700, color: "#1a1a1a", lineHeight: 1 }}>
                {filteredProducts.length}
                <span style={{ fontSize: "14px", fontWeight: 400, color: "#888", marginLeft: "8px" }}>
                  Products
                </span>
              </span>
            </div>

            {/* Sort dropdown */}
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ fontSize: "13px", color: "#888" }}>Sort by:</span>
              <div style={{ position: "relative" }}>
                <select
                  value={sort}
                  onChange={e => setSort(e.target.value)}
                  style={{
                    appearance: "none",
                    border: "1px solid #d9d9d9",
                    background: "#fff",
                    height: "44px",
                    padding: "0 36px 0 14px",
                    fontSize: "14px", color: "#1a1a1a",
                    cursor: "pointer", outline: "none", fontWeight: 500,
                    boxShadow: "none",
                  }}
                >
                  {SORT_OPTIONS.map(o => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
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
                  style={{
                    display: "flex", alignItems: "center", gap: "5px",
                    padding: "5px 12px", border: "1px solid #1a1a1a", background: "#fff",
                    fontSize: "13px", color: "#1a1a1a", cursor: "pointer", borderRadius: "2px",
                  }}
                >
                  {subcategory !== "all" ? subcategory : category} <X style={{ width: "11px", height: "11px" }} />
                </button>
              )}
              {[...selectedBrands].map(b => (
                <button
                  key={b}
                  onClick={() => toggleBrand(b)}
                  style={{
                    display: "flex", alignItems: "center", gap: "5px",
                    padding: "5px 12px", border: "1px solid #1a1a1a", background: "#fff",
                    fontSize: "13px", color: "#1a1a1a", cursor: "pointer", borderRadius: "2px",
                  }}
                >
                  {b} <X style={{ width: "11px", height: "11px" }} />
                </button>
              ))}
              {(priceRange[0] > 0 || priceRange[1] < 200) && (
                <button
                  onClick={() => setPriceRange([0, 200])}
                  style={{
                    display: "flex", alignItems: "center", gap: "5px",
                    padding: "5px 12px", border: "1px solid #1a1a1a", background: "#fff",
                    fontSize: "13px", color: "#1a1a1a", cursor: "pointer", borderRadius: "2px",
                  }}
                >
                  ${priceRange[0]}–${priceRange[1]} <X style={{ width: "11px", height: "11px" }} />
                </button>
              )}
            </div>
          )}

          {/* Product grid */}
          {filteredProducts.length === 0 ? (
            <div style={{ textAlign: "center", padding: "100px 24px" }}>
              <p style={{ fontSize: "20px", color: "#888", fontFamily: "Georgia, serif", marginBottom: "8px" }}>
                No products found
              </p>
              <p style={{ fontSize: "14px", color: "#aaa", marginBottom: "24px" }}>
                Try adjusting or clearing your filters.
              </p>
              <button
                onClick={clearAll}
                style={{
                  padding: "14px 32px", background: "#000", color: "#fff",
                  border: "none", cursor: "pointer",
                  fontSize: "13px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase",
                }}
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div
              className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4"
              style={{ columnGap: "40px", rowGap: "48px", paddingTop: "32px" }}
            >
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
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
          Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
        </button>
      </div>

      {/* Mobile sidebar drawer */}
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
              <span style={{ fontSize: "17px", fontWeight: 700, color: "#1a1a1a" }}>Filters</span>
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
              View {filteredProducts.length} Products
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
