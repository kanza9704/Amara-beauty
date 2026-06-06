import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { products as hardcodedProducts, Product } from "../data/products";
import {
  Lock, LayoutDashboard, Package, PlusCircle, Pencil, Trash2,
  X, Check, Search, LogOut, ChevronDown, ImageIcon, Star, TrendingUp, ShoppingBag
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const ADMIN_PASSWORD = "amara2024";
const STORAGE_EDITS_KEY = "amara_admin_edits";
const STORAGE_CUSTOM_KEY = "amara_admin_custom";

type ProductEdits = Record<string, { name?: string; price?: number; inStock?: boolean }>;
type CustomProduct = Product & { inStock: boolean };

type Section = "dashboard" | "products" | "add";

function loadEdits(): ProductEdits {
  try { return JSON.parse(localStorage.getItem(STORAGE_EDITS_KEY) || "{}"); } catch { return {}; }
}
function loadCustom(): CustomProduct[] {
  try { return JSON.parse(localStorage.getItem(STORAGE_CUSTOM_KEY) || "[]"); } catch { return []; }
}

// ── Password Gate ──────────────────────────────────────────────────────────
function PasswordGate({ onUnlock }: { onUnlock: () => void }) {
  const [pw, setPw] = useState("");
  const [error, setError] = useState(false);
  const [show, setShow] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pw === ADMIN_PASSWORD) { onUnlock(); }
    else { setError(true); setTimeout(() => setError(false), 2000); }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-sm"
      >
        <div className="flex flex-col items-center mb-10">
          <div className="w-16 h-16 rounded-full border border-[#D4AF37]/40 overflow-hidden mb-5">
            <img src="/amara-logo.jpeg" alt="Amara Beauty" className="w-full h-full object-cover" />
          </div>
          <h1 className="font-serif text-3xl text-white tracking-widest mb-1">Admin Portal</h1>
          <p className="text-[#D4AF37]/60 text-xs uppercase tracking-widest">Amara Beauty Store</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label className="text-xs uppercase tracking-widest text-[#D4AF37]/70">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#D4AF37]/40" />
              <input
                type={show ? "text" : "password"}
                value={pw}
                onChange={e => setPw(e.target.value)}
                placeholder="Enter admin password"
                className={`w-full bg-[#111] border ${error ? "border-red-500" : "border-white/10"} focus:border-[#D4AF37] focus:outline-none px-10 py-3 text-white text-sm transition-colors`}
                data-testid="input-admin-password"
              />
              <button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#D4AF37]/40 hover:text-[#D4AF37] text-xs uppercase tracking-widest">
                {show ? "Hide" : "Show"}
              </button>
            </div>
            {error && <p className="text-red-400 text-xs">Incorrect password. Try again.</p>}
          </div>
          <button
            type="submit"
            className="bg-[#D4AF37] text-black font-bold uppercase tracking-widest py-3 text-sm hover:bg-[#E8D7A5] transition-colors mt-2"
            data-testid="button-admin-login"
          >
            Enter Dashboard
          </button>
        </form>
        <p className="text-center text-[#D4AF37]/30 text-xs mt-8">Demo password: <span className="text-[#D4AF37]/60">amara2024</span></p>
      </motion.div>
    </div>
  );
}

// ── Edit Modal ─────────────────────────────────────────────────────────────
interface EditModalProps {
  product: Product & { inStock?: boolean };
  edits: ProductEdits;
  onSave: (id: string, changes: { name: string; price: number; inStock: boolean }) => void;
  onClose: () => void;
}

function EditModal({ product, edits, onSave, onClose }: EditModalProps) {
  const current = edits[product.id] || {};
  const [name, setName] = useState(current.name ?? product.name);
  const [price, setPrice] = useState(String(current.price ?? product.price));
  const [inStock, setInStock] = useState(current.inStock ?? ((product as CustomProduct).inStock ?? true));

  const handleSave = () => {
    const parsed = parseFloat(price);
    if (!name.trim() || isNaN(parsed) || parsed < 0) return;
    onSave(product.id, { name: name.trim(), price: parsed, inStock });
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-[#111] border border-white/10 w-full max-w-md p-8 relative"
          onClick={e => e.stopPropagation()}
        >
          <button onClick={onClose} className="absolute top-4 right-4 text-white/40 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-4 mb-8">
            <img src={product.image} alt={product.name} className="w-16 h-16 object-cover bg-white/5" onError={e => { (e.target as HTMLImageElement).src = "/images/product-fenty-1.png"; }} />
            <div>
              <p className="text-[#D4AF37] text-xs uppercase tracking-widest mb-1">{product.brand}</p>
              <p className="text-white/60 text-sm line-clamp-2">{product.name}</p>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-widest text-[#D4AF37]/70">Product Title</label>
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                className="bg-[#0A0A0A] border border-white/10 focus:border-[#D4AF37] focus:outline-none px-4 py-3 text-white text-sm transition-colors"
                data-testid="input-edit-name"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-widest text-[#D4AF37]/70">Price (USD)</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D4AF37]/60 text-sm">$</span>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={price}
                  onChange={e => setPrice(e.target.value)}
                  className="bg-[#0A0A0A] border border-white/10 focus:border-[#D4AF37] focus:outline-none pl-8 pr-4 py-3 text-white text-sm transition-colors w-full"
                  data-testid="input-edit-price"
                />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-widest text-[#D4AF37]/70">Stock Availability</label>
              <div className="flex gap-3">
                {[true, false].map(val => (
                  <button
                    key={String(val)}
                    type="button"
                    onClick={() => setInStock(val)}
                    className={`flex-1 py-3 text-sm uppercase tracking-widest font-medium transition-colors border ${inStock === val ? "bg-[#D4AF37] text-black border-[#D4AF37]" : "bg-transparent text-white/50 border-white/10 hover:border-white/30"}`}
                    data-testid={`button-stock-${val ? "in" : "out"}`}
                  >
                    {val ? "In Stock" : "Out of Stock"}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex gap-3 mt-8">
            <button onClick={onClose} className="flex-1 py-3 border border-white/10 text-white/60 uppercase tracking-widest text-sm hover:border-white/30 transition-colors">
              Cancel
            </button>
            <button onClick={handleSave} className="flex-1 py-3 bg-[#D4AF37] text-black font-bold uppercase tracking-widest text-sm hover:bg-[#E8D7A5] transition-colors flex items-center justify-center gap-2" data-testid="button-save-edit">
              <Check className="w-4 h-4" /> Save Changes
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// ── Stats Card ─────────────────────────────────────────────────────────────
function StatCard({ icon: Icon, label, value, sub }: { icon: React.ElementType; label: string; value: string; sub: string }) {
  return (
    <div className="bg-[#111] border border-white/8 p-6 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="text-xs uppercase tracking-widest text-white/40">{label}</span>
        <Icon className="w-4 h-4 text-[#D4AF37]/60" />
      </div>
      <p className="text-3xl font-serif text-white">{value}</p>
      <p className="text-xs text-white/40">{sub}</p>
    </div>
  );
}

// ── Main Admin Component ───────────────────────────────────────────────────
export default function Admin() {
  const [unlocked, setUnlocked] = useState(() => sessionStorage.getItem("amara_admin_auth") === "1");
  const [section, setSection] = useState<Section>("dashboard");
  const [edits, setEdits] = useState<ProductEdits>(loadEdits);
  const [customProducts, setCustomProducts] = useState<CustomProduct[]>(loadCustom);
  const [editTarget, setEditTarget] = useState<(Product & { inStock?: boolean }) | null>(null);
  const [search, setSearch] = useState("");
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const { toast } = useToast();

  // New product form state
  const [newProduct, setNewProduct] = useState({
    name: "", brand: "", category: "Makeup" as "Makeup" | "Skincare",
    subcategory: "", price: "", image: "", description: "",
  });
  const [formError, setFormError] = useState("");
  const [formSuccess, setFormSuccess] = useState(false);

  useEffect(() => {
    if (unlocked) sessionStorage.setItem("amara_admin_auth", "1");
  }, [unlocked]);

  useEffect(() => {
    localStorage.setItem(STORAGE_EDITS_KEY, JSON.stringify(edits));
  }, [edits]);

  useEffect(() => {
    localStorage.setItem(STORAGE_CUSTOM_KEY, JSON.stringify(customProducts));
  }, [customProducts]);

  const allProducts: (Product & { inStock?: boolean })[] = useMemo(() => [
    ...hardcodedProducts.map(p => ({ ...p, inStock: edits[p.id]?.inStock ?? true })),
    ...customProducts,
  ], [edits, customProducts]);

  const displayProducts = useMemo(() => {
    const q = search.toLowerCase();
    return allProducts.map(p => ({
      ...p,
      name: edits[p.id]?.name ?? p.name,
      price: edits[p.id]?.price ?? p.price,
      inStock: edits[p.id]?.inStock ?? ((p as CustomProduct).inStock ?? true),
    })).filter(p => !q || p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q));
  }, [allProducts, edits, search]);

  const handleSaveEdit = (id: string, changes: { name: string; price: number; inStock: boolean }) => {
    setEdits(prev => ({ ...prev, [id]: changes }));
    setEditTarget(null);
    toast({ title: "Product Updated", description: "Changes saved successfully.", className: "bg-[#111] border-[#D4AF37] text-white" });
  };

  const handleDelete = (id: string) => {
    setCustomProducts(prev => prev.filter(p => p.id !== id));
    setDeleteConfirm(null);
    toast({ title: "Product Removed", description: "Custom product deleted.", className: "bg-[#111] border-red-500/50 text-white" });
  };

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");
    const price = parseFloat(newProduct.price);
    if (!newProduct.name.trim() || !newProduct.brand.trim() || !newProduct.subcategory.trim() || isNaN(price)) {
      setFormError("Please fill in all required fields with valid values.");
      return;
    }
    const id = `custom-${Date.now()}`;
    const p: CustomProduct = {
      id, name: newProduct.name.trim(), brand: newProduct.brand.trim(),
      category: newProduct.category, subcategory: newProduct.subcategory.trim(),
      price, rating: 5.0, reviews: 0,
      image: newProduct.image.trim() || "/images/product-fenty-1.png",
      description: newProduct.description.trim(), isNew: true, isBestSeller: false, inStock: true,
    };
    setCustomProducts(prev => [p, ...prev]);
    setNewProduct({ name: "", brand: "", category: "Makeup", subcategory: "", price: "", image: "", description: "" });
    setFormSuccess(true);
    setTimeout(() => setFormSuccess(false), 3000);
    toast({ title: "Product Added", description: `${p.name} has been added to the catalog.`, className: "bg-[#111] border-[#D4AF37] text-white" });
  };

  const inStockCount = displayProducts.filter(p => p.inStock !== false).length;
  const outOfStockCount = displayProducts.length - inStockCount;
  const brands = Array.from(new Set(allProducts.map(p => p.brand)));

  if (!unlocked) return <PasswordGate onUnlock={() => setUnlocked(true)} />;

  const navItems: { id: Section; label: string; icon: React.ElementType }[] = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "products", label: "Manage Products", icon: Package },
    { id: "add", label: "Add Product", icon: PlusCircle },
  ];

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex">
      {editTarget && (
        <EditModal product={editTarget} edits={edits} onSave={handleSaveEdit} onClose={() => setEditTarget(null)} />
      )}

      {/* Sidebar */}
      <aside className="hidden md:flex flex-col w-64 min-h-screen bg-[#0D0D0D] border-r border-white/8 fixed left-0 top-0 bottom-0">
        <div className="p-6 border-b border-white/8">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full border border-[#D4AF37]/40 overflow-hidden flex-shrink-0">
              <img src="/amara-logo.jpeg" alt="Amara" className="w-full h-full object-cover" />
            </div>
            <div>
              <p className="text-white font-serif tracking-wider text-sm">Amara Beauty</p>
              <p className="text-[#D4AF37]/50 text-[10px] uppercase tracking-widest">Admin Portal</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 flex flex-col gap-1 mt-2">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => setSection(item.id)}
              data-testid={`nav-admin-${item.id}`}
              className={`flex items-center gap-3 px-4 py-3 text-sm uppercase tracking-widest font-medium transition-colors text-left ${section === item.id ? "bg-[#D4AF37]/10 text-[#D4AF37] border-l-2 border-[#D4AF37]" : "text-white/40 hover:text-white/80 hover:bg-white/5"}`}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-white/8">
          <button
            onClick={() => { sessionStorage.removeItem("amara_admin_auth"); setUnlocked(false); }}
            className="flex items-center gap-3 px-4 py-3 text-sm uppercase tracking-widest text-white/30 hover:text-red-400 transition-colors w-full"
            data-testid="button-admin-logout"
          >
            <LogOut className="w-4 h-4" /> Log Out
          </button>
        </div>
      </aside>

      {/* Mobile nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-[#0D0D0D] border-t border-white/8 flex z-40">
        {navItems.map(item => (
          <button key={item.id} onClick={() => setSection(item.id)} className={`flex-1 flex flex-col items-center gap-1 py-3 text-[10px] uppercase tracking-widest transition-colors ${section === item.id ? "text-[#D4AF37]" : "text-white/30"}`}>
            <item.icon className="w-5 h-5" />
            {item.label.split(" ")[0]}
          </button>
        ))}
      </div>

      {/* Main content */}
      <main className="flex-1 md:ml-64 pb-20 md:pb-0">
        <div className="border-b border-white/8 px-8 py-5 flex items-center justify-between sticky top-0 bg-[#0A0A0A]/95 backdrop-blur z-30">
          <div>
            <h1 className="font-serif text-2xl text-white">
              {section === "dashboard" && "Dashboard"}
              {section === "products" && "Manage Products"}
              {section === "add" && "Add New Product"}
            </h1>
            <p className="text-white/30 text-xs uppercase tracking-widest mt-1">
              {section === "products" ? `${allProducts.length} total products` : "Amara Beauty Store"}
            </p>
          </div>
          <a href="/" className="text-[#D4AF37]/60 text-xs uppercase tracking-widest hover:text-[#D4AF37] transition-colors hidden md:block">
            ← Back to Store
          </a>
        </div>

        <div className="p-6 md:p-10">
          {/* Dashboard */}
          {section === "dashboard" && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-8">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard icon={ShoppingBag} label="Total Products" value={String(allProducts.length)} sub={`${customProducts.length} custom added`} />
                <StatCard icon={Check} label="In Stock" value={String(inStockCount)} sub="Available for purchase" />
                <StatCard icon={X} label="Out of Stock" value={String(outOfStockCount)} sub="Needs restock" />
                <StatCard icon={Star} label="Brands" value={String(brands.length)} sub="Across all categories" />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-[#111] border border-white/8 p-6">
                  <h2 className="font-serif text-xl text-white mb-6 flex items-center gap-2"><TrendingUp className="w-4 h-4 text-[#D4AF37]" /> Top Brands</h2>
                  <div className="flex flex-col gap-3">
                    {brands.map(brand => {
                      const count = allProducts.filter(p => p.brand === brand).length;
                      return (
                        <div key={brand} className="flex items-center justify-between">
                          <span className="text-white/70 text-sm">{brand}</span>
                          <div className="flex items-center gap-3">
                            <div className="w-24 h-1 bg-white/10 rounded-full overflow-hidden">
                              <div className="h-full bg-[#D4AF37]" style={{ width: `${(count / allProducts.length) * 100}%` }} />
                            </div>
                            <span className="text-[#D4AF37]/70 text-xs w-6 text-right">{count}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="bg-[#111] border border-white/8 p-6">
                  <h2 className="font-serif text-xl text-white mb-6">Quick Actions</h2>
                  <div className="flex flex-col gap-3">
                    <button onClick={() => setSection("products")} className="flex items-center gap-3 p-4 bg-[#D4AF37]/5 border border-[#D4AF37]/20 hover:border-[#D4AF37]/50 text-left transition-colors group">
                      <Package className="w-4 h-4 text-[#D4AF37]" />
                      <div>
                        <p className="text-white text-sm font-medium group-hover:text-[#D4AF37] transition-colors">Manage Products</p>
                        <p className="text-white/40 text-xs">Edit prices, titles, stock</p>
                      </div>
                    </button>
                    <button onClick={() => setSection("add")} className="flex items-center gap-3 p-4 bg-white/3 border border-white/8 hover:border-white/20 text-left transition-colors group">
                      <PlusCircle className="w-4 h-4 text-white/40 group-hover:text-white/70 transition-colors" />
                      <div>
                        <p className="text-white text-sm font-medium">Add New Product</p>
                        <p className="text-white/40 text-xs">Expand your catalog</p>
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Products Table */}
          {section === "products" && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-6">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                  <input
                    type="text"
                    placeholder="Search by name or brand..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    className="w-full bg-[#111] border border-white/10 focus:border-[#D4AF37] focus:outline-none pl-11 pr-4 py-3 text-white text-sm transition-colors"
                    data-testid="input-admin-search"
                  />
                </div>
                <button onClick={() => setSection("add")} className="bg-[#D4AF37] text-black font-bold uppercase tracking-widest px-6 py-3 text-sm hover:bg-[#E8D7A5] transition-colors flex items-center gap-2 whitespace-nowrap">
                  <PlusCircle className="w-4 h-4" /> Add Product
                </button>
              </div>

              <div className="bg-[#111] border border-white/8 overflow-hidden">
                {/* Table header */}
                <div className="grid grid-cols-[auto_1fr_auto_auto_auto] gap-4 px-6 py-3 border-b border-white/8 text-[10px] uppercase tracking-widest text-white/30">
                  <span>Image</span>
                  <span>Product</span>
                  <span className="text-right">Price</span>
                  <span className="text-center">Stock</span>
                  <span className="text-right">Actions</span>
                </div>

                <div className="divide-y divide-white/5 max-h-[60vh] overflow-y-auto">
                  {displayProducts.length === 0 && (
                    <div className="py-16 text-center text-white/30 text-sm">No products found.</div>
                  )}
                  {displayProducts.map((product, idx) => {
                    const isCustom = customProducts.some(c => c.id === product.id);
                    const pendingDelete = deleteConfirm === product.id;
                    return (
                      <motion.div
                        key={product.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: idx * 0.02 }}
                        className="grid grid-cols-[auto_1fr_auto_auto_auto] gap-4 px-6 py-4 items-center hover:bg-white/3 transition-colors"
                        data-testid={`row-product-${product.id}`}
                      >
                        <img src={product.image} alt={product.name} className="w-12 h-14 object-cover bg-white/5" onError={e => { (e.target as HTMLImageElement).src = "/images/product-fenty-1.png"; }} />
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap mb-1">
                            <p className="text-white text-sm font-medium line-clamp-1">{product.name}</p>
                            {isCustom && <span className="text-[10px] bg-[#D4AF37]/20 text-[#D4AF37] px-2 py-0.5 uppercase tracking-widest">Custom</span>}
                            {edits[product.id] && <span className="text-[10px] bg-blue-500/20 text-blue-400 px-2 py-0.5 uppercase tracking-widest">Edited</span>}
                          </div>
                          <p className="text-[#D4AF37]/60 text-xs uppercase tracking-widest">{product.brand} · {product.subcategory}</p>
                        </div>
                        <span className="text-white font-medium text-sm text-right">${product.price.toFixed(2)}</span>
                        <span className={`text-[10px] uppercase tracking-widest font-bold text-center px-2 py-1 ${product.inStock !== false ? "text-green-400 bg-green-400/10" : "text-red-400 bg-red-400/10"}`}>
                          {product.inStock !== false ? "In Stock" : "Out"}
                        </span>
                        <div className="flex items-center gap-2 justify-end">
                          <button
                            onClick={() => setEditTarget(product)}
                            className="text-white/40 hover:text-[#D4AF37] transition-colors p-1.5 hover:bg-[#D4AF37]/10"
                            data-testid={`button-edit-${product.id}`}
                            title="Edit"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          {isCustom && !pendingDelete && (
                            <button
                              onClick={() => setDeleteConfirm(product.id)}
                              className="text-white/40 hover:text-red-400 transition-colors p-1.5 hover:bg-red-400/10"
                              data-testid={`button-delete-${product.id}`}
                              title="Delete"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                          {isCustom && pendingDelete && (
                            <div className="flex items-center gap-1">
                              <button onClick={() => handleDelete(product.id)} className="text-[10px] uppercase tracking-widest text-red-400 hover:text-red-300 px-2 py-1 border border-red-400/30 hover:border-red-400">Confirm</button>
                              <button onClick={() => setDeleteConfirm(null)} className="text-[10px] uppercase tracking-widest text-white/30 hover:text-white/60 px-2 py-1">Cancel</button>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}

          {/* Add Product Form */}
          {section === "add" && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl">
              <div className="bg-[#111] border border-white/8 p-8">
                <h2 className="font-serif text-2xl text-white mb-2">New Product</h2>
                <p className="text-white/40 text-sm mb-8">Fill in the details below to add a new product to your catalog.</p>

                <AnimatePresence>
                  {formSuccess && (
                    <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="bg-green-500/10 border border-green-500/30 text-green-400 text-sm px-4 py-3 flex items-center gap-2 mb-6">
                      <Check className="w-4 h-4" /> Product added successfully!
                    </motion.div>
                  )}
                  {formError && (
                    <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm px-4 py-3 mb-6">
                      {formError}
                    </motion.div>
                  )}
                </AnimatePresence>

                <form onSubmit={handleAddProduct} className="flex flex-col gap-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-2 md:col-span-2">
                      <label className="text-xs uppercase tracking-widest text-[#D4AF37]/70">Product Title *</label>
                      <input type="text" value={newProduct.name} onChange={e => setNewProduct(p => ({ ...p, name: e.target.value }))} placeholder="e.g. Pro Filt'r Foundation" className="bg-[#0A0A0A] border border-white/10 focus:border-[#D4AF37] focus:outline-none px-4 py-3 text-white text-sm transition-colors" data-testid="input-new-name" />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-xs uppercase tracking-widest text-[#D4AF37]/70">Brand *</label>
                      <input type="text" value={newProduct.brand} onChange={e => setNewProduct(p => ({ ...p, brand: e.target.value }))} placeholder="e.g. Fenty Beauty" className="bg-[#0A0A0A] border border-white/10 focus:border-[#D4AF37] focus:outline-none px-4 py-3 text-white text-sm transition-colors" data-testid="input-new-brand" />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-xs uppercase tracking-widest text-[#D4AF37]/70">Price (USD) *</label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D4AF37]/60 text-sm">$</span>
                        <input type="number" min="0" step="0.01" value={newProduct.price} onChange={e => setNewProduct(p => ({ ...p, price: e.target.value }))} placeholder="0.00" className="bg-[#0A0A0A] border border-white/10 focus:border-[#D4AF37] focus:outline-none pl-8 pr-4 py-3 text-white text-sm transition-colors w-full" data-testid="input-new-price" />
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-xs uppercase tracking-widest text-[#D4AF37]/70">Category *</label>
                      <div className="relative">
                        <select value={newProduct.category} onChange={e => setNewProduct(p => ({ ...p, category: e.target.value as "Makeup" | "Skincare" }))} className="w-full bg-[#0A0A0A] border border-white/10 focus:border-[#D4AF37] focus:outline-none px-4 py-3 text-white text-sm transition-colors appearance-none" data-testid="select-new-category">
                          <option value="Makeup">Makeup</option>
                          <option value="Skincare">Skincare</option>
                        </select>
                        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 pointer-events-none" />
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-xs uppercase tracking-widest text-[#D4AF37]/70">Subcategory *</label>
                      <input type="text" value={newProduct.subcategory} onChange={e => setNewProduct(p => ({ ...p, subcategory: e.target.value }))} placeholder="e.g. Foundation" className="bg-[#0A0A0A] border border-white/10 focus:border-[#D4AF37] focus:outline-none px-4 py-3 text-white text-sm transition-colors" data-testid="input-new-subcategory" />
                    </div>
                    <div className="flex flex-col gap-2 md:col-span-2">
                      <label className="text-xs uppercase tracking-widest text-[#D4AF37]/70 flex items-center gap-2"><ImageIcon className="w-3 h-3" /> Image URL</label>
                      <input type="text" value={newProduct.image} onChange={e => setNewProduct(p => ({ ...p, image: e.target.value }))} placeholder="https://... or /images/product.png" className="bg-[#0A0A0A] border border-white/10 focus:border-[#D4AF37] focus:outline-none px-4 py-3 text-white text-sm transition-colors" data-testid="input-new-image" />
                    </div>
                    <div className="flex flex-col gap-2 md:col-span-2">
                      <label className="text-xs uppercase tracking-widest text-[#D4AF37]/70">Description</label>
                      <textarea value={newProduct.description} onChange={e => setNewProduct(p => ({ ...p, description: e.target.value }))} rows={3} placeholder="Describe the product..." className="bg-[#0A0A0A] border border-white/10 focus:border-[#D4AF37] focus:outline-none px-4 py-3 text-white text-sm transition-colors resize-none" data-testid="input-new-description" />
                    </div>
                  </div>

                  <div className="flex gap-3 mt-2">
                    <button type="button" onClick={() => setNewProduct({ name: "", brand: "", category: "Makeup", subcategory: "", price: "", image: "", description: "" })} className="px-6 py-3 border border-white/10 text-white/50 uppercase tracking-widest text-sm hover:border-white/30 transition-colors">
                      Clear
                    </button>
                    <button type="submit" className="flex-1 bg-[#D4AF37] text-black font-bold uppercase tracking-widest py-3 text-sm hover:bg-[#E8D7A5] transition-colors flex items-center justify-center gap-2" data-testid="button-add-product">
                      <PlusCircle className="w-4 h-4" /> Add to Catalog
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          )}
        </div>
      </main>
    </div>
  );
}
