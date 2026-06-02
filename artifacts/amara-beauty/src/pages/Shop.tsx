import { useState, useMemo } from "react";
import { useSearch } from "wouter/use-browser-location";
import { products, getBrands } from "../data/products";
import ProductCard from "../components/ProductCard";
import { Slider } from "@/components/ui/slider";
import { Filter, Search } from "lucide-react";

interface ShopProps {
  defaultFilter?: "all" | "best-sellers" | "new-arrivals";
}

export default function Shop({ defaultFilter = "all" }: ShopProps) {
  const searchString = useSearch();
  const searchParams = new URLSearchParams(searchString);
  const initialCategory = searchParams.get("category") || "all";

  const [category, setCategory] = useState<string>(initialCategory);
  const [brand, setBrand] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [priceRange, setPriceRange] = useState([0, 200]);
  const [sort, setSort] = useState<string>("recommended");
  const [showFilters, setShowFilters] = useState(false);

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
    if (search) {
      filtered = filtered.filter((p) => 
        p.name.toLowerCase().includes(search.toLowerCase()) || 
        p.brand.toLowerCase().includes(search.toLowerCase())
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
  }, [category, brand, search, priceRange, sort, defaultFilter]);

  const pageTitle = defaultFilter === "best-sellers" ? "Best Sellers" 
    : defaultFilter === "new-arrivals" ? "New Arrivals" 
    : category !== "all" ? `${category} Collection` 
    : "Shop All";

  return (
    <div className="container mx-auto px-4 py-32">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-serif text-foreground mb-4">{pageTitle}</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">Discover the finest selection of luxury beauty products, curated just for you.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className={`lg:w-64 flex-shrink-0 ${showFilters ? 'block' : 'hidden lg:block'}`}>
          <div className="sticky top-24 space-y-8 p-6 border border-border bg-card">
            
            <div>
              <h3 className="text-lg font-serif font-semibold mb-4 text-foreground border-b border-border pb-2">Search</h3>
              <div className="relative">
                <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                <input 
                  type="text" 
                  placeholder="Search products..." 
                  className="w-full bg-background border border-border pl-10 pr-4 py-2 text-sm text-foreground focus:outline-none focus:border-primary transition-colors"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>

            {defaultFilter === "all" && (
              <div>
                <h3 className="text-lg font-serif font-semibold mb-4 text-foreground border-b border-border pb-2">Category</h3>
                <div className="flex flex-col gap-2">
                  {["all", "Makeup", "Skincare"].map((cat) => (
                    <label key={cat} className="flex items-center gap-2 cursor-pointer text-muted-foreground hover:text-foreground">
                      <input 
                        type="radio" 
                        name="category" 
                        checked={category === cat} 
                        onChange={() => setCategory(cat)}
                        className="accent-primary"
                      />
                      <span className="capitalize">{cat}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            <div>
              <h3 className="text-lg font-serif font-semibold mb-4 text-foreground border-b border-border pb-2">Brand</h3>
              <select 
                value={brand} 
                onChange={(e) => setBrand(e.target.value)}
                className="w-full bg-background border border-border px-4 py-2 text-sm text-foreground focus:outline-none focus:border-primary"
              >
                <option value="all">All Brands</option>
                {brands.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </div>

            <div>
              <h3 className="text-lg font-serif font-semibold mb-4 text-foreground border-b border-border pb-2">Price Range</h3>
              <Slider 
                value={priceRange} 
                max={200} 
                step={5} 
                onValueChange={setPriceRange}
                className="mb-4"
              />
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>${priceRange[0]}</span>
                <span>${priceRange[1]}</span>
              </div>
            </div>

          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1">
          <div className="flex justify-between items-center mb-6">
            <button 
              className="lg:hidden flex items-center gap-2 text-foreground font-semibold uppercase tracking-widest text-sm"
              onClick={() => setShowFilters(!showFilters)}
            >
              <Filter className="w-4 h-4" /> Filters
            </button>

            <span className="text-muted-foreground text-sm hidden md:block">
              Showing {filteredProducts.length} results
            </span>

            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground uppercase tracking-widest hidden sm:block">Sort By:</span>
              <select 
                value={sort} 
                onChange={(e) => setSort(e.target.value)}
                className="bg-transparent border-none text-foreground text-sm font-semibold uppercase tracking-widest focus:outline-none cursor-pointer"
              >
                <option value="recommended">Recommended</option>
                <option value="newest">Newest</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 border border-border bg-card">
              <p className="text-muted-foreground text-lg mb-4">No products found matching your criteria.</p>
              <button 
                onClick={() => { setCategory("all"); setBrand("all"); setSearch(""); setPriceRange([0,200]); }}
                className="text-primary hover:underline"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}