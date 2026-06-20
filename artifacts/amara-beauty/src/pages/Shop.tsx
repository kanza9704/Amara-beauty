import { useState, useMemo, useEffect } from "react";
import { useSearch } from "wouter/use-browser-location";
import { Link } from "wouter";
import { products, getBrands, getProductsByBrand } from "../data/products";
import ProductCard from "../components/ProductCard";
import { Slider } from "@/components/ui/slider";
import { Filter, Search, ChevronRight } from "lucide-react";

interface ShopProps {
  defaultFilter?: "all" | "best-sellers" | "new-arrivals";
}

const MAKEUP_SUBCATS = ["Foundation", "Concealer", "Powder", "Blush", "Bronzer", "Highlighter", "Lipstick", "Lip Gloss", "Eyeshadow", "Eyeliner", "Mascara"];
const SKINCARE_SUBCATS = ["Skincare meets Makeup", "Cleansers", "Toners", "Serums", "Essences", "Moisturizers", "Sunscreens", "Sheet Masks", "Body Care"];
const PERFUME_SUBCATS = ["Fruity", "Floral", "Gourmand"];
const BODY_SUBCATS = ["Body Lotion", "Body Milk", "Body SPF"];

export default function Shop({ defaultFilter = "all" }: ShopProps) {
  const searchString = useSearch();
  
  const searchParams = useMemo(() => new URLSearchParams(searchString), [searchString]);
  const initialCategory = searchParams.get("category") || "all";
  const initialBrand = searchParams.get("brand") || "all";
  const initialSubcategory = searchParams.get("subcategory") || "all";

  const [category, setCategory] = useState<string>(initialCategory);
  const [brand, setBrand] = useState<string>(initialBrand);
  const [subcategory, setSubcategory] = useState<string>(initialSubcategory);
  
  const [search, setSearch] = useState("");
  const [priceRange, setPriceRange] = useState([0, 200]);
  const [sort, setSort] = useState<string>("recommended");
  const [showFilters, setShowFilters] = useState(false);

  // Sync state with URL changes
  useEffect(() => {
    setCategory(searchParams.get("category") || "all");
    setBrand(searchParams.get("brand") || "all");
    setSubcategory(searchParams.get("subcategory") || "all");
  }, [searchParams]);

  const brands = getBrands();

  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    if (defaultFilter === "best-sellers") {
      filtered = filtered.filter((p) => p.isBestSeller);
    } else if (defaultFilter === "new-arrivals") {
      filtered = filtered.filter((p) => p.isNew);
    }

    if (category !== "all") {
      filtered = filtered.filter((p) => p.category === category);
    }
    if (brand !== "all") {
      filtered = filtered.filter((p) => p.brand === brand);
    }
    if (subcategory === "Skincare meets Makeup") {
      filtered = filtered.filter((p) => p.tags?.includes("Skincare meets Makeup"));
    } else if (subcategory !== "all") {
      filtered = filtered.filter((p) => p.subcategory === subcategory);
    }
    if (search) {
      filtered = filtered.filter((p) => 
        p.name.toLowerCase().includes(search.toLowerCase()) || 
        p.brand.toLowerCase().includes(search.toLowerCase()) ||
        (p.subcategory && p.subcategory.toLowerCase().includes(search.toLowerCase()))
      );
    }
    filtered = filtered.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);

    if (sort === "price-low") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sort === "price-high") {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sort === "newest") {
      filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    }

    return filtered;
  }, [category, brand, subcategory, search, priceRange, sort, defaultFilter]);

  const pageTitle = defaultFilter === "best-sellers" ? "Best Sellers" 
    : defaultFilter === "new-arrivals" ? "New Arrivals" 
    : brand !== "all" ? `${brand} Collection`
    : subcategory !== "all" ? `${subcategory}`
    : category !== "all" ? `${category} Collection` 
    : "Shop All";

  return (
    <div className="flex flex-col min-h-screen bg-background">
      
      {/* Brand Hero (if brand is selected) */}
      {brand !== "all" && defaultFilter === "all" && (
        <div className="relative h-[40vh] min-h-[300px] w-full flex items-center justify-center overflow-hidden bg-black mb-12">
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent z-10" />
          <img 
            src={`/images/collection-${brand.toLowerCase().includes('fenty') ? 'fenty' : brand.toLowerCase().includes('huda') ? 'huda' : 'makeup'}.png`} 
            alt={brand}
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute z-20 text-center px-4">
            <h1 className="text-5xl md:text-7xl font-serif text-white mb-4">{brand}</h1>
            <p className="text-primary tracking-[0.2em] uppercase font-bold text-sm">The Complete Collection</p>
          </div>
        </div>
      )}

      <div className={`container mx-auto px-4 ${brand !== "all" ? 'pt-0' : 'pt-32'} pb-24`}>
        
        {brand === "all" && (
          <div className="text-center mb-16 border-b border-border pb-12">
            <h1 className="text-4xl md:text-6xl font-serif text-foreground mb-6">{pageTitle}</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto uppercase tracking-widest text-sm">Discover the finest selection of luxury beauty products, curated just for you.</p>
          </div>
        )}

        <div className="flex flex-col lg:flex-row gap-10">
          {/* Sidebar Filters */}
          <aside className={`lg:w-64 flex-shrink-0 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <div className="sticky top-24 space-y-10 p-6 border border-border bg-card">
              
              <div>
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground mb-4 border-b border-border pb-2">Search</h3>
                <div className="relative">
                  <Search className="absolute left-3 top-2.5 w-4 h-4 text-muted-foreground" />
                  <input 
                    type="text" 
                    placeholder="Search..." 
                    className="w-full bg-background border border-border pl-10 pr-4 py-2 text-sm text-foreground focus:outline-none focus:border-primary transition-colors"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
              </div>

              {defaultFilter === "all" && (
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground mb-4 border-b border-border pb-2">Category</h3>
                  <div className="flex flex-col gap-3">
                    {["all", "Makeup", "Skincare", "Perfume", "Body Care"].map((cat) => (
                      <label key={cat} className="flex items-center gap-3 cursor-pointer text-foreground hover:text-primary transition-colors group">
                        <input 
                          type="radio" 
                          name="category" 
                          checked={category === cat} 
                          onChange={() => { setCategory(cat); setSubcategory("all"); }}
                          className="accent-primary w-4 h-4"
                        />
                        <span className="capitalize text-sm font-medium">{cat === "all" ? "All" : cat}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Subcategories */}
              {defaultFilter === "all" && (category === "Makeup" || category === "all") && (
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground mb-4 border-b border-border pb-2">Makeup</h3>
                  <div className="flex flex-col gap-3 max-h-48 overflow-y-auto pr-2 scrollbar-thin">
                    <label className="flex items-center gap-3 cursor-pointer text-foreground hover:text-primary transition-colors group">
                      <input 
                        type="radio" 
                        name="subcategory" 
                        checked={subcategory === "all" && category === "Makeup"} 
                        onChange={() => { setSubcategory("all"); setCategory("Makeup"); }}
                        className="accent-primary w-4 h-4"
                      />
                      <span className="text-sm font-medium">All Makeup</span>
                    </label>
                    {MAKEUP_SUBCATS.map((sub) => (
                      <label key={sub} className="flex items-center gap-3 cursor-pointer text-foreground hover:text-primary transition-colors group">
                        <input 
                          type="radio" 
                          name="subcategory" 
                          checked={subcategory === sub} 
                          onChange={() => { setSubcategory(sub); setCategory("Makeup"); }}
                          className="accent-primary w-4 h-4"
                        />
                        <span className="text-sm font-medium">{sub}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {defaultFilter === "all" && (category === "Skincare" || category === "all") && (
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground mb-4 border-b border-border pb-2">Skincare</h3>
                  <div className="flex flex-col gap-3 max-h-56 overflow-y-auto pr-2 scrollbar-thin">
                    <label className="flex items-center gap-3 cursor-pointer text-foreground hover:text-primary transition-colors group">
                      <input 
                        type="radio" 
                        name="subcategory" 
                        checked={subcategory === "all" && category === "Skincare"} 
                        onChange={() => { setSubcategory("all"); setCategory("Skincare"); }}
                        className="accent-primary w-4 h-4"
                      />
                      <span className="text-sm font-medium">All Skincare</span>
                    </label>
                    {SKINCARE_SUBCATS.map((sub) => (
                      <label key={sub} className={`flex items-center gap-3 cursor-pointer hover:text-primary transition-colors group ${sub === "Skincare meets Makeup" ? "text-primary font-semibold" : "text-foreground"}`}>
                        <input 
                          type="radio" 
                          name="subcategory" 
                          checked={subcategory === sub} 
                          onChange={() => { setSubcategory(sub); setCategory(sub === "Skincare meets Makeup" ? "all" : "Skincare"); }}
                          className="accent-primary w-4 h-4"
                        />
                        <span className="text-sm">{sub}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {defaultFilter === "all" && category === "Perfume" && (
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground mb-4 border-b border-border pb-2">Fragrance Family</h3>
                  <div className="flex flex-col gap-3">
                    <label className="flex items-center gap-3 cursor-pointer text-foreground hover:text-primary transition-colors">
                      <input type="radio" name="subcategory" checked={subcategory === "all"} onChange={() => setSubcategory("all")} className="accent-primary w-4 h-4" />
                      <span className="text-sm font-medium">All Fragrances</span>
                    </label>
                    {PERFUME_SUBCATS.map((sub) => (
                      <label key={sub} className="flex items-center gap-3 cursor-pointer text-foreground hover:text-primary transition-colors">
                        <input type="radio" name="subcategory" checked={subcategory === sub} onChange={() => setSubcategory(sub)} className="accent-primary w-4 h-4" />
                        <span className="text-sm font-medium">{sub}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {defaultFilter === "all" && category === "Body Care" && (
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground mb-4 border-b border-border pb-2">Body Care</h3>
                  <div className="flex flex-col gap-3">
                    <label className="flex items-center gap-3 cursor-pointer text-foreground hover:text-primary transition-colors">
                      <input type="radio" name="subcategory" checked={subcategory === "all"} onChange={() => setSubcategory("all")} className="accent-primary w-4 h-4" />
                      <span className="text-sm font-medium">All Body Care</span>
                    </label>
                    {BODY_SUBCATS.map((sub) => (
                      <label key={sub} className="flex items-center gap-3 cursor-pointer text-foreground hover:text-primary transition-colors">
                        <input type="radio" name="subcategory" checked={subcategory === sub} onChange={() => setSubcategory(sub)} className="accent-primary w-4 h-4" />
                        <span className="text-sm font-medium">{sub === "Body SPF" ? "Body SPF (Kroppssolskydd)" : sub}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground mb-4 border-b border-border pb-2">Brand</h3>
                <div className="relative">
                  <select 
                    value={brand} 
                    onChange={(e) => setBrand(e.target.value)}
                    className="w-full bg-background border border-border px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-primary appearance-none cursor-pointer"
                  >
                    <option value="all">All Brands</option>
                    {brands.map((b) => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                  <ChevronRight className="absolute right-3 top-3 w-4 h-4 text-muted-foreground pointer-events-none rotate-90" />
                </div>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground mb-4 border-b border-border pb-2">Price Range</h3>
                <Slider 
                  value={priceRange} 
                  max={200} 
                  step={5} 
                  onValueChange={setPriceRange}
                  className="mb-4"
                />
                <div className="flex justify-between text-sm text-foreground font-medium">
                  <span>${priceRange[0]}</span>
                  <span>${priceRange[1]}</span>
                </div>
              </div>

            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            <div className="flex flex-wrap justify-between items-center mb-8 gap-4 pb-4 border-b border-border">
              <button 
                className="lg:hidden flex items-center gap-2 text-foreground font-bold uppercase tracking-widest text-sm border border-border px-4 py-2"
                onClick={() => setShowFilters(!showFilters)}
              >
                <Filter className="w-4 h-4" /> Filters
              </button>

              <span className="text-muted-foreground text-sm uppercase tracking-wider font-semibold">
                {filteredProducts.length} Results
              </span>

              <div className="flex items-center gap-3">
                <span className="text-xs text-muted-foreground uppercase tracking-widest font-bold hidden sm:block">Sort By:</span>
                <div className="relative">
                  <select 
                    value={sort} 
                    onChange={(e) => setSort(e.target.value)}
                    className="bg-card border border-border text-foreground px-4 py-2 text-sm font-semibold uppercase tracking-wider focus:outline-none focus:border-primary cursor-pointer appearance-none pr-10"
                  >
                    <option value="recommended">Recommended</option>
                    <option value="newest">Newest</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                  </select>
                  <ChevronRight className="absolute right-3 top-2.5 w-4 h-4 text-foreground pointer-events-none rotate-90" />
                </div>
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="text-center py-32 border border-border bg-card">
                <p className="text-muted-foreground text-lg mb-6 font-serif">No products found matching your criteria.</p>
                <button 
                  onClick={() => { setCategory("all"); setBrand("all"); setSubcategory("all"); setSearch(""); setPriceRange([0,200]); }}
                  className="bg-primary text-primary-foreground px-8 py-3 uppercase tracking-widest font-semibold text-sm hover:opacity-90 transition-opacity"
                >
                  Clear all filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-12 md:gap-x-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}