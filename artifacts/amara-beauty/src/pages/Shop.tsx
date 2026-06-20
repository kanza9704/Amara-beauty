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

// ── Filter config ────────────────────────────────────────────────────────────

const CATEGORIES = ["Makeup", "Skincare", "Perfume", "Body Care"];
const MAKEUP_SUBCATS    = ["Foundation", "Concealer", "Powder", "Primer", "Blush", "Bronzer", "Highlighter", "Lipstick", "Lip Gloss", "Lip Liner", "Eyeshadow", "Eyeliner", "Mascara"];
const SKINCARE_SUBCATS  = ["Cleansers", "Toners", "Serums", "Essences", "Moisturizers", "Sunscreens", "Sheet Masks"];
const PERFUME_SUBCATS   = ["Fruity", "Floral", "Gourmand"];
const BODY_SUBCATS      = ["Body Lotion", "Body Milk", "Body SPF"];

const SUBCATS_BY_CAT: Record<string, string[]> = {
  Makeup:    MAKEUP_SUBCATS,
  Skincare:  SKINCARE_SUBCATS,
  Perfume:   PERFUME_SUBCATS,
  "Body Care": BODY_SUBCATS,
};

const SORT_OPTIONS = [
  { value: "recommended",  label: "Recommended" },
  { value: "newest",       label: "Newest" },
  { value: "best-sellers", label: "Best Sellers" },
  { value: "price-low",    label: "Price Low → High" },
  { value: "price-high",   label: "Price High → Low" },
  { value: "top-rated",    label: "Highest Rated" },
];

const DEFAULT_OPEN = new Set(["category", "price", "brand"]);

// ── Accordion section ────────────────────────────────────────────────────────

function FilterSection({
  id, label, open, onToggle, children,
}: {
  id: string; label: string; open: boolean; onToggle: () => void; children: React.ReactNode;
}) {
  return (
    <div style={{ borderBottom: "1px solid #f0f0f0" }}>
      <button
        onClick={onToggle}
        style={{
          width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "14px 0", background: "none", border: "none", cursor: "pointer",
        }}
      >
        <span style={{ fontSize: "13px", fontWeight: 600, color: "#1a1a1a", letterSpacing: "0.02em" }}>{label}</span>
        <ChevronDown style={{
          width: "14px", height: "14px", color: "#888",
          transform: open ? "rotate(180deg)" : "none",
          transition: "transform 0.2s",
          flexShrink: 0,
        }} />
      </button>
      {open && (
        <div style={{ paddingBottom: "16px" }}>{children}</div>
      )}
    </div>
  );
}

// ── Checkbox / Radio helpers ─────────────────────────────────────────────────

function CheckItem({
  label, checked, onChange,
}: { label: string; checked: boolean; onChange: () => void }) {
  return (
    <label style={{ display: "flex", alignItems: "center", gap: "10px", cursor: "pointer", padding: "5px 0" }}>
      <span style={{
        width: "16px", height: "16px", border: `1px solid ${checked ? "#1a1a1a" : "#ccc"}`,
        background: checked ? "#1a1a1a" : "#fff",
        borderRadius: "2px", display: "flex", alignItems: "center", justifyContent: "center",
        flexShrink: 0, transition: "all 0.1s",
      }}>
        {checked && <span style={{ width: "8px", height: "8px", background: "#fff", borderRadius: "1px" }} />}
      </span>
      <span style={{ fontSize: "13px", color: "#333", lineHeight: 1.4 }}>{label}</span>
    </label>
  );
}

function RadioItem({
  label, checked, onChange,
}: { label: string; checked: boolean; onChange: () => void }) {
  return (
    <label style={{ display: "flex", alignItems: "center", gap: "10px", cursor: "pointer", padding: "5px 0" }}>
      <span style={{
        width: "16px", height: "16px", border: `1px solid ${checked ? "#1a1a1a" : "#ccc"}`,
        borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
        flexShrink: 0, transition: "border-color 0.1s",
      }}>
        {checked && <span style={{ width: "8px", height: "8px", background: "#1a1a1a", borderRadius: "50%" }} />}
      </span>
      <span style={{ fontSize: "13px", color: "#333" }}>{label}</span>
    </label>
  );
}

// ── Main component ────────────────────────────────────────────────────────────

export default function Shop({ defaultFilter = "all" }: ShopProps) {
  const searchString  = useSearch();
  const searchParams  = useMemo(() => new URLSearchParams(searchString), [searchString]);

  // Filters
  const [category,    setCategory]    = useState<string>(searchParams.get("category") || "all");
  const [subcategory, setSubcategory] = useState<string>(searchParams.get("subcategory") || "all");
  const [selectedBrands, setSelectedBrands] = useState<Set<string>>(() => {
    const b = searchParams.get("brand");
    return b ? new Set([b]) : new Set();
  });
  const [priceRange,  setPriceRange]  = useState<[number, number]>([0, 200]);
  const [sort,        setSort]        = useState("recommended");
  const [openSections, setOpenSections] = useState<Set<string>>(DEFAULT_OPEN);
  const [sidebarOpen,  setSidebarOpen]  = useState(true);
  const [mobileSidebar, setMobileSidebar] = useState(false);

  // Sync URL params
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
    setOpenSections((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }, []);

  const toggleBrand = useCallback((b: string) => {
    setSelectedBrands((prev) => {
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
    let count = 0;
    if (category !== "all") count++;
    if (subcategory !== "all") count++;
    count += selectedBrands.size;
    if (priceRange[0] > 0 || priceRange[1] < 200) count++;
    return count;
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
    : category !== "all" ? category
    : "All Products";

  const subcatsForCat = category !== "all" ? (SUBCATS_BY_CAT[category] || []) : [];

  // ── Sidebar panel ────────────────────────────────────────────────────────

  const SidebarContent = () => (
    <div style={{ padding: "0" }}>
      {/* Clear all */}
      {activeFilterCount > 0 && (
        <button
          onClick={clearAll}
          style={{
            width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between",
            background: "#f8f8f8", border: "1px solid #e8e8e8",
            padding: "10px 14px", marginBottom: "16px", cursor: "pointer",
            fontSize: "12px", fontWeight: 600, color: "#1a1a1a", letterSpacing: "0.04em",
          }}
        >
          <span>Clear all filters ({activeFilterCount})</span>
          <X style={{ width: "13px", height: "13px" }} />
        </button>
      )}

      {/* Category */}
      {defaultFilter === "all" && (
        <FilterSection id="category" label="Category" open={openSections.has("category")} onToggle={() => toggleSection("category")}>
          <RadioItem label="All" checked={category === "all"} onChange={() => { setCategory("all"); setSubcategory("all"); }} />
          {CATEGORIES.map((cat) => (
            <RadioItem
              key={cat} label={cat}
              checked={category === cat}
              onChange={() => { setCategory(cat); setSubcategory("all"); }}
            />
          ))}
        </FilterSection>
      )}

      {/* Subcategory — only shown when a category is selected */}
      {subcatsForCat.length > 0 && (
        <FilterSection id="subcategory" label={category} open={openSections.has("subcategory") ?? true} onToggle={() => toggleSection("subcategory")}>
          <RadioItem label={`All ${category}`} checked={subcategory === "all"} onChange={() => setSubcategory("all")} />
          {subcatsForCat.map((sub) => (
            <RadioItem key={sub} label={sub} checked={subcategory === sub} onChange={() => setSubcategory(sub)} />
          ))}
        </FilterSection>
      )}

      {/* Price */}
      <FilterSection id="price" label="Price" open={openSections.has("price")} onToggle={() => toggleSection("price")}>
        <div style={{ paddingTop: "8px" }}>
          <Slider
            value={priceRange}
            max={200}
            step={5}
            onValueChange={(v) => setPriceRange(v as [number, number])}
          />
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: "12px" }}>
            <span style={{ fontSize: "13px", color: "#555" }}>${priceRange[0]}</span>
            <span style={{ fontSize: "13px", color: "#555" }}>${priceRange[1]}</span>
          </div>
        </div>
      </FilterSection>

      {/* Brand */}
      <FilterSection id="brand" label="Brand" open={openSections.has("brand")} onToggle={() => toggleSection("brand")}>
        <div style={{ maxHeight: "220px", overflowY: "auto", paddingRight: "4px" }}>
          {brands.map((b) => (
            <CheckItem key={b} label={b} checked={selectedBrands.has(b)} onChange={() => toggleBrand(b)} />
          ))}
        </div>
      </FilterSection>

      {/* Finish — placeholder */}
      <FilterSection id="finish" label="Finish" open={openSections.has("finish")} onToggle={() => toggleSection("finish")}>
        {["Matte", "Satin", "Glossy", "Dewy", "Natural", "Luminous"].map((f) => (
          <CheckItem key={f} label={f} checked={false} onChange={() => {}} />
        ))}
      </FilterSection>

      {/* Formula — placeholder */}
      <FilterSection id="formula" label="Formula" open={openSections.has("formula")} onToggle={() => toggleSection("formula")}>
        {["Liquid", "Powder", "Cream", "Stick", "Gel", "Serum"].map((f) => (
          <CheckItem key={f} label={f} checked={false} onChange={() => {}} />
        ))}
      </FilterSection>

      {/* Benefits — placeholder */}
      <FilterSection id="benefits" label="Benefits" open={openSections.has("benefits")} onToggle={() => toggleSection("benefits")}>
        {["Hydrating", "Long-lasting", "SPF Protection", "Buildable", "Vegan", "Cruelty-free"].map((b) => (
          <CheckItem key={b} label={b} checked={false} onChange={() => {}} />
        ))}
      </FilterSection>

      {/* Size — placeholder */}
      <FilterSection id="size" label="Size" open={openSections.has("size")} onToggle={() => toggleSection("size")}>
        {["Mini", "Travel", "Standard", "Full-size", "Jumbo"].map((s) => (
          <CheckItem key={s} label={s} checked={false} onChange={() => {}} />
        ))}
      </FilterSection>
    </div>
  );

  return (
    <div style={{ background: "#fff", minHeight: "100vh" }}>

      {/* Page header */}
      <div style={{ borderBottom: "1px solid #f0f0f0", padding: "32px 32px 24px" }}>
        {/* Breadcrumb */}
        <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "10px" }}>
          <Link href="/" style={{ fontSize: "12px", color: "#888", textDecoration: "none" }}>Home</Link>
          <span style={{ fontSize: "12px", color: "#ccc" }}>/</span>
          {category !== "all" && (
            <>
              <span style={{ fontSize: "12px", color: "#888" }}>{category}</span>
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
        <h1 style={{ fontSize: "clamp(24px,4vw,36px)", fontWeight: 300, fontFamily: "Georgia, serif", color: "#1a1a1a", margin: 0 }}>
          {subcategory !== "all" ? subcategory : pageTitle}
        </h1>
      </div>

      {/* Layout */}
      <div style={{ display: "flex", alignItems: "flex-start" }}>

        {/* ── Sidebar (desktop) ──────────────────────────────── */}
        <aside
          style={{
            width: sidebarOpen ? "260px" : "0",
            minWidth: sidebarOpen ? "260px" : "0",
            overflow: "hidden",
            borderRight: "1px solid #f0f0f0",
            transition: "min-width 0.25s ease, width 0.25s ease",
            flexShrink: 0,
            alignSelf: "stretch",
          }}
          className="hidden md:block"
        >
          <div style={{ padding: "24px 24px", width: "260px" }}>
            <SidebarContent />
          </div>
        </aside>

        {/* ── Right content ────────────────────────────────────── */}
        <main style={{ flex: 1, padding: "0 28px 60px", minWidth: 0 }}>

          {/* Top bar */}
          <div style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            padding: "20px 0 20px", borderBottom: "1px solid #f0f0f0", gap: "12px",
            flexWrap: "wrap",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              {/* Hide/Show Filters — desktop */}
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                style={{
                  display: "flex", alignItems: "center", gap: "6px",
                  background: "none", border: "1px solid #e8e8e8",
                  padding: "8px 14px", cursor: "pointer",
                  fontSize: "12px", fontWeight: 600, color: "#1a1a1a",
                  letterSpacing: "0.04em", textTransform: "uppercase",
                  transition: "border-color 0.15s",
                }}
                className="hidden md:flex"
              >
                <SlidersHorizontal style={{ width: "14px", height: "14px" }} />
                {sidebarOpen ? "Hide Filters" : "Show Filters"}
                {activeFilterCount > 0 && !sidebarOpen && (
                  <span style={{ background: "#1a1a1a", color: "#fff", fontSize: "10px", fontWeight: 700, width: "16px", height: "16px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    {activeFilterCount}
                  </span>
                )}
              </button>

              {/* Mobile filter button */}
              <button
                onClick={() => setMobileSidebar(true)}
                style={{
                  display: "flex", alignItems: "center", gap: "6px",
                  background: "none", border: "1px solid #e8e8e8",
                  padding: "8px 14px", cursor: "pointer",
                  fontSize: "12px", fontWeight: 600, color: "#1a1a1a",
                  letterSpacing: "0.04em", textTransform: "uppercase",
                }}
                className="flex md:hidden"
              >
                <SlidersHorizontal style={{ width: "14px", height: "14px" }} />
                Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
              </button>

              <span style={{ fontSize: "13px", color: "#888" }}>
                {filteredProducts.length} Products
              </span>
            </div>

            {/* Sort */}
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ fontSize: "12px", color: "#888", textTransform: "uppercase", letterSpacing: "0.04em" }}>Sort by:</span>
              <div style={{ position: "relative" }}>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  style={{
                    appearance: "none", border: "1px solid #e8e8e8",
                    background: "#fff", padding: "8px 32px 8px 12px",
                    fontSize: "13px", color: "#1a1a1a", cursor: "pointer",
                    outline: "none", fontWeight: 500,
                  }}
                >
                  {SORT_OPTIONS.map(o => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                </select>
                <ChevronDown style={{ position: "absolute", right: "10px", top: "50%", transform: "translateY(-50%)", width: "12px", height: "12px", color: "#888", pointerEvents: "none" }} />
              </div>
            </div>
          </div>

          {/* Active filter chips */}
          {activeFilterCount > 0 && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", padding: "12px 0 0" }}>
              {category !== "all" && (
                <button
                  onClick={() => { setCategory("all"); setSubcategory("all"); }}
                  style={{ display: "flex", alignItems: "center", gap: "4px", padding: "4px 10px", border: "1px solid #1a1a1a", background: "#fff", fontSize: "12px", color: "#1a1a1a", cursor: "pointer", borderRadius: "2px" }}
                >
                  {subcategory !== "all" ? subcategory : category} <X style={{ width: "11px", height: "11px" }} />
                </button>
              )}
              {[...selectedBrands].map(b => (
                <button
                  key={b}
                  onClick={() => toggleBrand(b)}
                  style={{ display: "flex", alignItems: "center", gap: "4px", padding: "4px 10px", border: "1px solid #1a1a1a", background: "#fff", fontSize: "12px", color: "#1a1a1a", cursor: "pointer", borderRadius: "2px" }}
                >
                  {b} <X style={{ width: "11px", height: "11px" }} />
                </button>
              ))}
              {(priceRange[0] > 0 || priceRange[1] < 200) && (
                <button
                  onClick={() => setPriceRange([0, 200])}
                  style={{ display: "flex", alignItems: "center", gap: "4px", padding: "4px 10px", border: "1px solid #1a1a1a", background: "#fff", fontSize: "12px", color: "#1a1a1a", cursor: "pointer", borderRadius: "2px" }}
                >
                  ${priceRange[0]}–${priceRange[1]} <X style={{ width: "11px", height: "11px" }} />
                </button>
              )}
            </div>
          )}

          {/* Product grid */}
          {filteredProducts.length === 0 ? (
            <div style={{ textAlign: "center", padding: "80px 24px", borderTop: "1px solid #f0f0f0", marginTop: "24px" }}>
              <p style={{ fontSize: "18px", color: "#888", fontFamily: "Georgia, serif", marginBottom: "20px" }}>
                No products match your filters.
              </p>
              <button
                onClick={clearAll}
                style={{ padding: "12px 28px", background: "#1a1a1a", color: "#fff", border: "none", cursor: "pointer", fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }}
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4" style={{ gap: "24px 16px", paddingTop: "24px" }}>
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </main>
      </div>

      {/* ── Mobile sidebar drawer ─────────────────────────────── */}
      {mobileSidebar && (
        <div
          style={{ position: "fixed", inset: 0, zIndex: 200, background: "rgba(0,0,0,0.4)" }}
          onClick={() => setMobileSidebar(false)}
        >
          <div
            style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: "min(340px,90vw)", background: "#fff", overflowY: "auto", padding: "24px" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <span style={{ fontSize: "15px", fontWeight: 700, color: "#1a1a1a" }}>Filters</span>
              <button onClick={() => setMobileSidebar(false)} style={{ background: "none", border: "none", cursor: "pointer", padding: "4px" }}>
                <X style={{ width: "20px", height: "20px", color: "#1a1a1a" }} />
              </button>
            </div>
            <SidebarContent />
            <button
              onClick={() => setMobileSidebar(false)}
              style={{ width: "100%", marginTop: "20px", padding: "14px", background: "#1a1a1a", color: "#fff", border: "none", cursor: "pointer", fontSize: "13px", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase" }}
            >
              View {filteredProducts.length} Products
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
