import { useState, useEffect, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { products as hardcodedProducts, Product } from "../data/products";
import {
  Lock, LayoutDashboard, Package, PlusCircle, Pencil, Trash2,
  X, Check, Search, LogOut, ChevronDown, ImageIcon, Star, TrendingUp,
  ShoppingBag, Users, ClipboardList, Upload, Eye, DollarSign,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const ADMIN_PASSWORD = "amara2024";
const STORAGE_EDITS_KEY  = "amara_admin_edits";
const STORAGE_CUSTOM_KEY = "amara_admin_custom";

const ALL_CATEGORIES = ["Makeup", "Skincare", "Perfume", "Body Care", "Hair Care"] as const;
type AdminCategory = typeof ALL_CATEGORIES[number];

type ProductEdits = Record<string, { name?: string; price?: number; inStock?: boolean }>;
type CustomProduct = Product & { inStock: boolean };
type Section = "dashboard" | "products" | "add" | "orders" | "customers";

// ── Mock Orders ─────────────────────────────────────────────────────────────
const ORDER_STATUSES = ["Processing", "Shipped", "Delivered", "Cancelled"] as const;
type OrderStatus = typeof ORDER_STATUSES[number];

interface MockOrder {
  id: string;
  customer: string;
  email: string;
  city: string;
  items: { name: string; qty: number; price: number }[];
  total: number;
  status: OrderStatus;
  date: string;
}

const MOCK_ORDERS: MockOrder[] = [
  {
    id: "ORD-10042", customer: "Amina Hassan", email: "amina.h@email.com", city: "Nairobi",
    items: [{ name: "Fenty Beauty Pro Filt'r Foundation", qty: 1, price: 38 }, { name: "Huda Easy Bake Powder", qty: 1, price: 35 }],
    total: 73, status: "Delivered", date: "2026-06-20",
  },
  {
    id: "ORD-10041", customer: "Fatima Al-Amin", email: "fatima.aa@email.com", city: "Kampala",
    items: [{ name: "Tom Ford Black Orchid EDP 50ml", qty: 1, price: 145 }],
    total: 145, status: "Shipped", date: "2026-06-22",
  },
  {
    id: "ORD-10040", customer: "Grace Wanjiru", email: "grace.w@email.com", city: "Nairobi",
    items: [{ name: "COSRX Snail Mucin 96% Power Essence", qty: 2, price: 25 }, { name: "ANUA Niacinamide Serum", qty: 1, price: 32 }],
    total: 82, status: "Processing", date: "2026-06-25",
  },
  {
    id: "ORD-10039", customer: "Yasmin Osman", email: "yasmin.o@email.com", city: "Dar es Salaam",
    items: [{ name: "Dior Miss Dior EDP 50ml", qty: 1, price: 118 }, { name: "Charlotte Tilbury Pillow Talk", qty: 1, price: 38 }],
    total: 156, status: "Delivered", date: "2026-06-18",
  },
  {
    id: "ORD-10038", customer: "Zara Mwangi", email: "zara.m@email.com", city: "Mombasa",
    items: [{ name: "YSL Black Opium EDP 50ml", qty: 1, price: 115 }],
    total: 115, status: "Delivered", date: "2026-06-15",
  },
  {
    id: "ORD-10037", customer: "Nadira Ibrahim", email: "nadira.i@email.com", city: "Kampala",
    items: [{ name: "Chanel Chance EDP 50ml", qty: 1, price: 145 }, { name: "Rare Beauty Soft Pinch Blush", qty: 1, price: 23 }],
    total: 168, status: "Shipped", date: "2026-06-23",
  },
  {
    id: "ORD-10036", customer: "Leila Abdirahman", email: "leila.a@email.com", city: "Nairobi",
    items: [{ name: "Charlotte Tilbury Hollywood Flawless Filter", qty: 1, price: 49 }, { name: "ABH DipBrow Pomade", qty: 1, price: 24 }],
    total: 73, status: "Delivered", date: "2026-06-12",
  },
  {
    id: "ORD-10035", customer: "Aisha Kimani", email: "aisha.k@email.com", city: "Nairobi",
    items: [{ name: "Gucci Bloom EDP 50ml", qty: 1, price: 125 }],
    total: 125, status: "Processing", date: "2026-06-26",
  },
  {
    id: "ORD-10034", customer: "Rania Saleh", email: "rania.s@email.com", city: "Dar es Salaam",
    items: [{ name: "Lancôme La Vie Est Belle EDP 50ml", qty: 1, price: 105 }, { name: "COSRX AHA/BHA Clarifying Toner", qty: 2, price: 18 }],
    total: 141, status: "Delivered", date: "2026-06-10",
  },
  {
    id: "ORD-10033", customer: "Sophia Ndirangu", email: "sophia.n@email.com", city: "Nairobi",
    items: [{ name: "Kayali Vanilla 28 EDP 50ml", qty: 1, price: 110 }, { name: "Huda Beauty FauxFilter Foundation", qty: 1, price: 40 }],
    total: 150, status: "Cancelled", date: "2026-06-08",
  },
];

// ── Mock Customers (derived) ─────────────────────────────────────────────────
interface MockCustomer {
  name: string;
  email: string;
  city: string;
  orders: number;
  totalSpent: number;
  lastOrder: string;
  status: "VIP" | "Regular" | "New";
}

const MOCK_CUSTOMERS: MockCustomer[] = Array.from(
  MOCK_ORDERS.reduce((map, o) => {
    if (!map.has(o.email)) {
      map.set(o.email, { name: o.customer, email: o.email, city: o.city, orders: 0, totalSpent: 0, lastOrder: o.date });
    }
    const c = map.get(o.email)!;
    c.orders++;
    c.totalSpent += o.total;
    if (o.date > c.lastOrder) c.lastOrder = o.date;
    return map;
  }, new Map<string, Omit<MockCustomer, "status">>()).values()
).map(c => ({
  ...c,
  status: (c.totalSpent > 200 ? "VIP" : c.orders === 1 ? "New" : "Regular") as MockCustomer["status"],
}));

// ── Helpers ──────────────────────────────────────────────────────────────────
function loadEdits(): ProductEdits {
  try { return JSON.parse(localStorage.getItem(STORAGE_EDITS_KEY) || "{}"); } catch { return {}; }
}
function loadCustom(): CustomProduct[] {
  try { return JSON.parse(localStorage.getItem(STORAGE_CUSTOM_KEY) || "[]"); } catch { return []; }
}

// ── Password Gate ─────────────────────────────────────────────────────────────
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
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-sm">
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

// ── Edit Modal ────────────────────────────────────────────────────────────────
interface EditModalProps {
  product: Product & { inStock?: boolean };
  edits: ProductEdits;
  onSave: (id: string, changes: { name: string; price: number; inStock: boolean }) => void;
  onClose: () => void;
}

function EditModal({ product, edits, onSave, onClose }: EditModalProps) {
  const current = edits[product.id] || {};
  const [name, setName]     = useState(current.name  ?? product.name);
  const [price, setPrice]   = useState(String(current.price ?? product.price));
  const [inStock, setInStock] = useState(current.inStock ?? ((product as CustomProduct).inStock ?? true));

  const handleSave = () => {
    const parsed = parseFloat(price);
    if (!name.trim() || isNaN(parsed) || parsed < 0) return;
    onSave(product.id, { name: name.trim(), price: parsed, inStock });
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 16 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
          className="bg-[#111] border border-white/10 w-full max-w-md p-8 relative"
          onClick={e => e.stopPropagation()}
        >
          <button onClick={onClose} className="absolute top-4 right-4 text-white/40 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-4 mb-8">
            <img src={product.image} alt={product.name} className="w-16 h-16 object-cover bg-white/5"
              onError={e => { (e.target as HTMLImageElement).src = "/images/product-fenty-1.png"; }} />
            <div>
              <p className="text-[#D4AF37] text-xs uppercase tracking-widest mb-1">{product.brand}</p>
              <p className="text-white/60 text-sm line-clamp-2">{product.name}</p>
            </div>
          </div>
          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-widest text-[#D4AF37]/70">Product Title</label>
              <input type="text" value={name} onChange={e => setName(e.target.value)}
                className="bg-[#0A0A0A] border border-white/10 focus:border-[#D4AF37] focus:outline-none px-4 py-3 text-white text-sm transition-colors"
                data-testid="input-edit-name" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-widest text-[#D4AF37]/70">Price (USD)</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D4AF37]/60 text-sm">$</span>
                <input type="number" min="0" step="0.01" value={price} onChange={e => setPrice(e.target.value)}
                  className="bg-[#0A0A0A] border border-white/10 focus:border-[#D4AF37] focus:outline-none pl-8 pr-4 py-3 text-white text-sm transition-colors w-full"
                  data-testid="input-edit-price" />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-widest text-[#D4AF37]/70">Stock Availability</label>
              <div className="flex gap-3">
                {[true, false].map(val => (
                  <button key={String(val)} type="button" onClick={() => setInStock(val)}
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
            <button onClick={handleSave}
              className="flex-1 py-3 bg-[#D4AF37] text-black font-bold uppercase tracking-widest text-sm hover:bg-[#E8D7A5] transition-colors flex items-center justify-center gap-2"
              data-testid="button-save-edit"
            >
              <Check className="w-4 h-4" /> Save Changes
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// ── Order Status Badge ────────────────────────────────────────────────────────
function StatusBadge({ status }: { status: OrderStatus }) {
  const colors: Record<OrderStatus, string> = {
    Processing: "text-amber-400 bg-amber-400/10",
    Shipped:    "text-blue-400 bg-blue-400/10",
    Delivered:  "text-green-400 bg-green-400/10",
    Cancelled:  "text-red-400 bg-red-400/10",
  };
  return (
    <span className={`text-[10px] uppercase tracking-widest font-bold px-2 py-1 ${colors[status]}`}>{status}</span>
  );
}

// ── Stats Card ────────────────────────────────────────────────────────────────
function StatCard({ icon: Icon, label, value, sub, gold }: { icon: React.ElementType; label: string; value: string; sub: string; gold?: boolean }) {
  return (
    <div className={`border p-6 flex flex-col gap-3 ${gold ? "bg-[#D4AF37]/5 border-[#D4AF37]/20" : "bg-[#111] border-white/8"}`}>
      <div className="flex items-center justify-between">
        <span className="text-xs uppercase tracking-widest text-white/40">{label}</span>
        <Icon className={`w-4 h-4 ${gold ? "text-[#D4AF37]" : "text-[#D4AF37]/60"}`} />
      </div>
      <p className="text-3xl font-serif text-white">{value}</p>
      <p className="text-xs text-white/40">{sub}</p>
    </div>
  );
}

// ── Main Admin Component ──────────────────────────────────────────────────────
export default function Admin() {
  const [unlocked, setUnlocked]           = useState(() => sessionStorage.getItem("amara_admin_auth") === "1");
  const [section, setSection]             = useState<Section>("dashboard");
  const [edits, setEdits]                 = useState<ProductEdits>(loadEdits);
  const [customProducts, setCustomProducts] = useState<CustomProduct[]>(loadCustom);
  const [editTarget, setEditTarget]       = useState<(Product & { inStock?: boolean }) | null>(null);
  const [search, setSearch]               = useState("");
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [orderSearch, setOrderSearch]     = useState("");
  const [orderStatus, setOrderStatus]     = useState<OrderStatus | "All">("All");
  const [customerSearch, setCustomerSearch] = useState("");
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);
  const { toast } = useToast();

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [imagePreview, setImagePreview]   = useState<string>("");

  const [newProduct, setNewProduct] = useState({
    name: "", brand: "", category: "Makeup" as AdminCategory,
    subcategory: "", price: "", image: "", description: "",
  });
  const [formError, setFormError]     = useState("");
  const [formSuccess, setFormSuccess] = useState(false);

  useEffect(() => { if (unlocked) sessionStorage.setItem("amara_admin_auth", "1"); }, [unlocked]);
  useEffect(() => { localStorage.setItem(STORAGE_EDITS_KEY, JSON.stringify(edits)); }, [edits]);
  useEffect(() => { localStorage.setItem(STORAGE_CUSTOM_KEY, JSON.stringify(customProducts)); }, [customProducts]);

  const allProducts: (Product & { inStock?: boolean })[] = useMemo(() => [
    ...hardcodedProducts.map(p => ({ ...p, inStock: edits[p.id]?.inStock ?? true })),
    ...customProducts,
  ], [edits, customProducts]);

  const displayProducts = useMemo(() => {
    const q = search.toLowerCase();
    return allProducts.map(p => ({
      ...p,
      name:    edits[p.id]?.name    ?? p.name,
      price:   edits[p.id]?.price   ?? p.price,
      inStock: edits[p.id]?.inStock ?? ((p as CustomProduct).inStock ?? true),
    })).filter(p => !q || p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q));
  }, [allProducts, edits, search]);

  const filteredOrders = useMemo(() => {
    let list = MOCK_ORDERS;
    if (orderStatus !== "All") list = list.filter(o => o.status === orderStatus);
    if (orderSearch.trim()) {
      const q = orderSearch.toLowerCase();
      list = list.filter(o => o.customer.toLowerCase().includes(q) || o.id.toLowerCase().includes(q) || o.city.toLowerCase().includes(q));
    }
    return list;
  }, [orderStatus, orderSearch]);

  const filteredCustomers = useMemo(() => {
    const q = customerSearch.toLowerCase();
    return q ? MOCK_CUSTOMERS.filter(c => c.name.toLowerCase().includes(q) || c.city.toLowerCase().includes(q)) : MOCK_CUSTOMERS;
  }, [customerSearch]);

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

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      const dataUrl = ev.target?.result as string;
      setImagePreview(dataUrl);
      setNewProduct(p => ({ ...p, image: dataUrl }));
    };
    reader.readAsDataURL(file);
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
      category: newProduct.category as Product["category"], subcategory: newProduct.subcategory.trim(),
      price, rating: 5.0, reviews: 0,
      image: newProduct.image.trim() || "/images/product-fenty-1.png",
      description: newProduct.description.trim(), isNew: true, isBestSeller: false, inStock: true,
    };
    setCustomProducts(prev => [p, ...prev]);
    setNewProduct({ name: "", brand: "", category: "Makeup", subcategory: "", price: "", image: "", description: "" });
    setImagePreview("");
    setFormSuccess(true);
    setTimeout(() => setFormSuccess(false), 3000);
    toast({ title: "Product Added", description: `${p.name} has been added to the catalog.`, className: "bg-[#111] border-[#D4AF37] text-white" });
  };

  const inStockCount   = displayProducts.filter(p => p.inStock !== false).length;
  const outOfStockCount = displayProducts.length - inStockCount;
  const brands          = Array.from(new Set(allProducts.map(p => p.brand)));
  const totalRevenue    = MOCK_ORDERS.filter(o => o.status !== "Cancelled").reduce((s, o) => s + o.total, 0);
  const deliveredCount  = MOCK_ORDERS.filter(o => o.status === "Delivered").length;

  if (!unlocked) return <PasswordGate onUnlock={() => setUnlocked(true)} />;

  const navItems: { id: Section; label: string; icon: React.ElementType }[] = [
    { id: "dashboard",  label: "Dashboard",        icon: LayoutDashboard },
    { id: "products",   label: "Manage Products",  icon: Package },
    { id: "add",        label: "Add Product",      icon: PlusCircle },
    { id: "orders",     label: "Orders",           icon: ClipboardList },
    { id: "customers",  label: "Customers",        icon: Users },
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
            <button key={item.id} onClick={() => setSection(item.id)} data-testid={`nav-admin-${item.id}`}
              className={`flex items-center gap-3 px-4 py-3 text-sm uppercase tracking-widest font-medium transition-colors text-left ${section === item.id ? "bg-[#D4AF37]/10 text-[#D4AF37] border-l-2 border-[#D4AF37]" : "text-white/40 hover:text-white/80 hover:bg-white/5"}`}
            >
              <item.icon className="w-4 h-4" /> {item.label}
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

      {/* Mobile bottom nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-[#0D0D0D] border-t border-white/8 flex z-40">
        {navItems.map(item => (
          <button key={item.id} onClick={() => setSection(item.id)}
            className={`flex-1 flex flex-col items-center gap-1 py-3 text-[10px] uppercase tracking-widest transition-colors ${section === item.id ? "text-[#D4AF37]" : "text-white/30"}`}
          >
            <item.icon className="w-5 h-5" />
            {item.label.split(" ")[0]}
          </button>
        ))}
      </div>

      {/* Main */}
      <main className="flex-1 md:ml-64 pb-20 md:pb-0">
        {/* Top bar */}
        <div className="border-b border-white/8 px-8 py-5 flex items-center justify-between sticky top-0 bg-[#0A0A0A]/95 backdrop-blur z-30">
          <div>
            <h1 className="font-serif text-2xl text-white">
              {section === "dashboard" && "Dashboard"}
              {section === "products"  && "Manage Products"}
              {section === "add"       && "Add New Product"}
              {section === "orders"    && "Orders"}
              {section === "customers" && "Customers"}
            </h1>
            <p className="text-white/30 text-xs uppercase tracking-widest mt-1">
              {section === "products"  ? `${allProducts.length} total products` :
               section === "orders"   ? `${MOCK_ORDERS.length} total orders` :
               section === "customers"? `${MOCK_CUSTOMERS.length} registered customers` :
               "Amara Beauty Store"}
            </p>
          </div>
          <a href="/" className="text-[#D4AF37]/60 text-xs uppercase tracking-widest hover:text-[#D4AF37] transition-colors hidden md:block">
            ← Back to Store
          </a>
        </div>

        <div className="p-6 md:p-10">

          {/* ── DASHBOARD ── */}
          {section === "dashboard" && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-8">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard icon={ShoppingBag} label="Total Products" value={String(allProducts.length)} sub={`${customProducts.length} custom added`} />
                <StatCard icon={DollarSign}  label="Revenue (Demo)"  value={`$${totalRevenue.toLocaleString()}`} sub={`${deliveredCount} delivered orders`} gold />
                <StatCard icon={ClipboardList} label="Total Orders"  value={String(MOCK_ORDERS.length)} sub={`${MOCK_ORDERS.filter(o => o.status === "Processing").length} processing now`} />
                <StatCard icon={Users}       label="Customers"       value={String(MOCK_CUSTOMERS.length)} sub={`${MOCK_CUSTOMERS.filter(c => c.status === "VIP").length} VIP customers`} />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Top Brands */}
                <div className="bg-[#111] border border-white/8 p-6 lg:col-span-2">
                  <h2 className="font-serif text-xl text-white mb-6 flex items-center gap-2"><TrendingUp className="w-4 h-4 text-[#D4AF37]" /> Top Brands</h2>
                  <div className="flex flex-col gap-3">
                    {brands.slice(0, 8).map(brand => {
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

                {/* Quick Actions */}
                <div className="bg-[#111] border border-white/8 p-6">
                  <h2 className="font-serif text-xl text-white mb-6">Quick Actions</h2>
                  <div className="flex flex-col gap-3">
                    {[
                      { label: "Manage Products", sub: "Edit prices, titles, stock", icon: Package,       id: "products"  },
                      { label: "Add New Product", sub: "Expand your catalog",       icon: PlusCircle,    id: "add"       },
                      { label: "View Orders",     sub: "Track and manage orders",   icon: ClipboardList, id: "orders"    },
                      { label: "Customers",       sub: "View customer profiles",    icon: Users,         id: "customers" },
                    ].map(a => (
                      <button key={a.id} onClick={() => setSection(a.id as Section)}
                        className="flex items-center gap-3 p-3 bg-white/3 border border-white/8 hover:border-[#D4AF37]/30 text-left transition-colors group"
                      >
                        <a.icon className="w-4 h-4 text-[#D4AF37]/60 group-hover:text-[#D4AF37] transition-colors" />
                        <div>
                          <p className="text-white text-sm font-medium group-hover:text-[#D4AF37] transition-colors">{a.label}</p>
                          <p className="text-white/40 text-xs">{a.sub}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Recent Orders */}
              <div className="bg-[#111] border border-white/8 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-serif text-xl text-white">Recent Orders</h2>
                  <button onClick={() => setSection("orders")} className="text-[#D4AF37]/60 text-xs uppercase tracking-widest hover:text-[#D4AF37] transition-colors">
                    View All →
                  </button>
                </div>
                <div className="flex flex-col divide-y divide-white/5">
                  {MOCK_ORDERS.slice(0, 5).map(order => (
                    <div key={order.id} className="flex items-center justify-between py-3">
                      <div>
                        <p className="text-white text-sm font-medium">{order.customer}</p>
                        <p className="text-white/40 text-xs">{order.id} · {order.city}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-white text-sm font-medium">${order.total}</span>
                        <StatusBadge status={order.status} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* ── PRODUCTS ── */}
          {section === "products" && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-6">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                  <input type="text" placeholder="Search by name or brand..." value={search} onChange={e => setSearch(e.target.value)}
                    className="w-full bg-[#111] border border-white/10 focus:border-[#D4AF37] focus:outline-none pl-11 pr-4 py-3 text-white text-sm transition-colors"
                    data-testid="input-admin-search" />
                </div>
                <div className="flex gap-3">
                  <div className="flex gap-1 items-center text-xs text-white/40 bg-[#111] border border-white/8 px-4">
                    <Check className="w-3 h-3 text-green-400" /><span className="text-green-400">{inStockCount}</span>
                    <span className="mx-1 text-white/20">·</span>
                    <X className="w-3 h-3 text-red-400" /><span className="text-red-400">{outOfStockCount}</span>
                  </div>
                  <button onClick={() => setSection("add")} className="bg-[#D4AF37] text-black font-bold uppercase tracking-widest px-6 py-3 text-sm hover:bg-[#E8D7A5] transition-colors flex items-center gap-2 whitespace-nowrap">
                    <PlusCircle className="w-4 h-4" /> Add Product
                  </button>
                </div>
              </div>

              <div className="bg-[#111] border border-white/8 overflow-hidden">
                <div className="grid grid-cols-[auto_1fr_auto_auto_auto] gap-4 px-6 py-3 border-b border-white/8 text-[10px] uppercase tracking-widest text-white/30">
                  <span>Image</span><span>Product</span><span className="text-right">Price</span><span className="text-center">Stock</span><span className="text-right">Actions</span>
                </div>
                <div className="divide-y divide-white/5 max-h-[60vh] overflow-y-auto">
                  {displayProducts.length === 0 && (
                    <div className="py-16 text-center text-white/30 text-sm">No products found.</div>
                  )}
                  {displayProducts.map((product, idx) => {
                    const isCustom    = customProducts.some(c => c.id === product.id);
                    const pendingDelete = deleteConfirm === product.id;
                    return (
                      <motion.div key={product.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: idx * 0.02 }}
                        className="grid grid-cols-[auto_1fr_auto_auto_auto] gap-4 px-6 py-4 items-center hover:bg-white/3 transition-colors"
                        data-testid={`row-product-${product.id}`}
                      >
                        <img src={product.image} alt={product.name} className="w-12 h-14 object-cover bg-white/5"
                          onError={e => { (e.target as HTMLImageElement).src = "/images/product-fenty-1.png"; }} />
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap mb-1">
                            <p className="text-white text-sm font-medium line-clamp-1">{product.name}</p>
                            {isCustom && <span className="text-[10px] bg-[#D4AF37]/20 text-[#D4AF37] px-2 py-0.5 uppercase tracking-widest">Custom</span>}
                            {edits[product.id] && <span className="text-[10px] bg-blue-500/20 text-blue-400 px-2 py-0.5 uppercase tracking-widest">Edited</span>}
                          </div>
                          <p className="text-[#D4AF37]/60 text-xs uppercase tracking-widest">{product.brand} · {product.category} · {product.subcategory}</p>
                        </div>
                        <span className="text-white font-medium text-sm text-right">${product.price.toFixed(2)}</span>
                        <span className={`text-[10px] uppercase tracking-widest font-bold text-center px-2 py-1 ${product.inStock !== false ? "text-green-400 bg-green-400/10" : "text-red-400 bg-red-400/10"}`}>
                          {product.inStock !== false ? "In Stock" : "Out"}
                        </span>
                        <div className="flex items-center gap-2 justify-end">
                          <button onClick={() => setEditTarget(product)}
                            className="text-white/40 hover:text-[#D4AF37] transition-colors p-1.5 hover:bg-[#D4AF37]/10"
                            data-testid={`button-edit-${product.id}`} title="Edit">
                            <Pencil className="w-4 h-4" />
                          </button>
                          {isCustom && !pendingDelete && (
                            <button onClick={() => setDeleteConfirm(product.id)}
                              className="text-white/40 hover:text-red-400 transition-colors p-1.5 hover:bg-red-400/10"
                              data-testid={`button-delete-${product.id}`} title="Delete">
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

          {/* ── ADD PRODUCT ── */}
          {section === "add" && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl">
              <div className="bg-[#111] border border-white/8 p-8">
                <h2 className="font-serif text-2xl text-white mb-2">New Product</h2>
                <p className="text-white/40 text-sm mb-8">Fill in the details below to add a new product to your catalog.</p>

                <AnimatePresence>
                  {formSuccess && (
                    <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                      className="bg-green-500/10 border border-green-500/30 text-green-400 text-sm px-4 py-3 flex items-center gap-2 mb-6">
                      <Check className="w-4 h-4" /> Product added successfully!
                    </motion.div>
                  )}
                  {formError && (
                    <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                      className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm px-4 py-3 mb-6">
                      {formError}
                    </motion.div>
                  )}
                </AnimatePresence>

                <form onSubmit={handleAddProduct} className="flex flex-col gap-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-2 md:col-span-2">
                      <label className="text-xs uppercase tracking-widest text-[#D4AF37]/70">Product Title *</label>
                      <input type="text" value={newProduct.name} onChange={e => setNewProduct(p => ({ ...p, name: e.target.value }))}
                        placeholder="e.g. Pro Filt'r Foundation"
                        className="bg-[#0A0A0A] border border-white/10 focus:border-[#D4AF37] focus:outline-none px-4 py-3 text-white text-sm transition-colors"
                        data-testid="input-new-name" />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-xs uppercase tracking-widest text-[#D4AF37]/70">Brand *</label>
                      <input type="text" value={newProduct.brand} onChange={e => setNewProduct(p => ({ ...p, brand: e.target.value }))}
                        placeholder="e.g. Fenty Beauty"
                        className="bg-[#0A0A0A] border border-white/10 focus:border-[#D4AF37] focus:outline-none px-4 py-3 text-white text-sm transition-colors"
                        data-testid="input-new-brand" />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-xs uppercase tracking-widest text-[#D4AF37]/70">Price (USD) *</label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D4AF37]/60 text-sm">$</span>
                        <input type="number" min="0" step="0.01" value={newProduct.price}
                          onChange={e => setNewProduct(p => ({ ...p, price: e.target.value }))} placeholder="0.00"
                          className="bg-[#0A0A0A] border border-white/10 focus:border-[#D4AF37] focus:outline-none pl-8 pr-4 py-3 text-white text-sm transition-colors w-full"
                          data-testid="input-new-price" />
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-xs uppercase tracking-widest text-[#D4AF37]/70">Category *</label>
                      <div className="relative">
                        <select value={newProduct.category} onChange={e => setNewProduct(p => ({ ...p, category: e.target.value as AdminCategory }))}
                          className="w-full bg-[#0A0A0A] border border-white/10 focus:border-[#D4AF37] focus:outline-none px-4 py-3 text-white text-sm transition-colors appearance-none"
                          data-testid="select-new-category">
                          {ALL_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 pointer-events-none" />
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-xs uppercase tracking-widest text-[#D4AF37]/70">Subcategory *</label>
                      <input type="text" value={newProduct.subcategory} onChange={e => setNewProduct(p => ({ ...p, subcategory: e.target.value }))}
                        placeholder="e.g. Foundation"
                        className="bg-[#0A0A0A] border border-white/10 focus:border-[#D4AF37] focus:outline-none px-4 py-3 text-white text-sm transition-colors"
                        data-testid="input-new-subcategory" />
                    </div>

                    {/* Image upload */}
                    <div className="flex flex-col gap-2 md:col-span-2">
                      <label className="text-xs uppercase tracking-widest text-[#D4AF37]/70 flex items-center gap-2"><ImageIcon className="w-3 h-3" /> Product Image</label>
                      <div className="flex gap-3">
                        {imagePreview ? (
                          <div className="relative w-20 h-24 flex-shrink-0">
                            <img src={imagePreview} alt="Preview" className="w-full h-full object-cover bg-white/5" />
                            <button type="button" onClick={() => { setImagePreview(""); setNewProduct(p => ({ ...p, image: "" })); if (fileInputRef.current) fileInputRef.current.value = ""; }}
                              className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center">
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                        ) : (
                          <button type="button" onClick={() => fileInputRef.current?.click()}
                            className="w-20 h-24 border border-dashed border-white/20 hover:border-[#D4AF37]/50 flex flex-col items-center justify-center gap-1 transition-colors flex-shrink-0 group">
                            <Upload className="w-4 h-4 text-white/30 group-hover:text-[#D4AF37]/60 transition-colors" />
                            <span className="text-[10px] text-white/30 group-hover:text-[#D4AF37]/60">Upload</span>
                          </button>
                        )}
                        <div className="flex-1 flex flex-col gap-2">
                          <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                          <input type="text" value={imagePreview ? "" : newProduct.image}
                            onChange={e => { setNewProduct(p => ({ ...p, image: e.target.value })); setImagePreview(""); }}
                            placeholder="Or paste image URL / /images/file.png"
                            disabled={!!imagePreview}
                            className="bg-[#0A0A0A] border border-white/10 focus:border-[#D4AF37] focus:outline-none px-4 py-3 text-white text-sm transition-colors disabled:opacity-40"
                            data-testid="input-new-image" />
                          <button type="button" onClick={() => fileInputRef.current?.click()}
                            className="flex items-center gap-2 px-4 py-2 border border-white/10 hover:border-[#D4AF37]/50 text-white/50 hover:text-[#D4AF37]/80 text-xs uppercase tracking-widest transition-colors">
                            <Upload className="w-3 h-3" /> Choose File
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2 md:col-span-2">
                      <label className="text-xs uppercase tracking-widest text-[#D4AF37]/70">Description</label>
                      <textarea value={newProduct.description} onChange={e => setNewProduct(p => ({ ...p, description: e.target.value }))}
                        rows={3} placeholder="Describe the product..."
                        className="bg-[#0A0A0A] border border-white/10 focus:border-[#D4AF37] focus:outline-none px-4 py-3 text-white text-sm transition-colors resize-none"
                        data-testid="input-new-description" />
                    </div>
                  </div>

                  <div className="flex gap-3 mt-2">
                    <button type="button" onClick={() => { setNewProduct({ name: "", brand: "", category: "Makeup", subcategory: "", price: "", image: "", description: "" }); setImagePreview(""); if (fileInputRef.current) fileInputRef.current.value = ""; }}
                      className="px-6 py-3 border border-white/10 text-white/50 uppercase tracking-widest text-sm hover:border-white/30 transition-colors">
                      Clear
                    </button>
                    <button type="submit"
                      className="flex-1 bg-[#D4AF37] text-black font-bold uppercase tracking-widest py-3 text-sm hover:bg-[#E8D7A5] transition-colors flex items-center justify-center gap-2"
                      data-testid="button-add-product">
                      <PlusCircle className="w-4 h-4" /> Add to Catalog
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          )}

          {/* ── ORDERS ── */}
          {section === "orders" && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-6">
              {/* Filters */}
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                  <input type="text" placeholder="Search by customer, order ID or city..."
                    value={orderSearch} onChange={e => setOrderSearch(e.target.value)}
                    className="w-full bg-[#111] border border-white/10 focus:border-[#D4AF37] focus:outline-none pl-11 pr-4 py-3 text-white text-sm transition-colors" />
                </div>
                <div className="flex gap-2">
                  {(["All", ...ORDER_STATUSES] as const).map(s => (
                    <button key={s} onClick={() => setOrderStatus(s as typeof orderStatus)}
                      className={`px-4 py-2 text-xs uppercase tracking-widest border transition-colors ${orderStatus === s ? "bg-[#D4AF37] text-black border-[#D4AF37]" : "border-white/10 text-white/50 hover:border-white/30"}`}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Stats row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {ORDER_STATUSES.map(s => {
                  const count = MOCK_ORDERS.filter(o => o.status === s).length;
                  const colors: Record<OrderStatus, string> = { Processing: "text-amber-400", Shipped: "text-blue-400", Delivered: "text-green-400", Cancelled: "text-red-400" };
                  return (
                    <div key={s} className="bg-[#111] border border-white/8 p-4 flex flex-col gap-1">
                      <span className="text-[10px] uppercase tracking-widest text-white/40">{s}</span>
                      <span className={`text-2xl font-serif ${colors[s]}`}>{count}</span>
                    </div>
                  );
                })}
              </div>

              {/* Orders table */}
              <div className="bg-[#111] border border-white/8 overflow-hidden">
                <div className="hidden sm:grid grid-cols-[auto_1fr_auto_auto_auto] gap-4 px-6 py-3 border-b border-white/8 text-[10px] uppercase tracking-widest text-white/30">
                  <span>Order</span><span>Customer</span><span className="text-right">Total</span><span className="text-center">Status</span><span className="text-right">Actions</span>
                </div>
                <div className="divide-y divide-white/5">
                  {filteredOrders.length === 0 && <div className="py-16 text-center text-white/30 text-sm">No orders found.</div>}
                  {filteredOrders.map((order, idx) => (
                    <div key={order.id}>
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: idx * 0.04 }}
                        className="grid grid-cols-1 sm:grid-cols-[auto_1fr_auto_auto_auto] gap-2 sm:gap-4 px-6 py-4 items-center hover:bg-white/3 transition-colors"
                      >
                        <div className="text-[#D4AF37]/70 text-xs font-mono">{order.id}</div>
                        <div>
                          <p className="text-white text-sm font-medium">{order.customer}</p>
                          <p className="text-white/40 text-xs">{order.city} · {order.date}</p>
                        </div>
                        <span className="text-white font-medium text-sm text-right">${order.total}</span>
                        <div className="flex justify-center"><StatusBadge status={order.status} /></div>
                        <button onClick={() => setExpandedOrder(expandedOrder === order.id ? null : order.id)}
                          className="text-white/30 hover:text-[#D4AF37] transition-colors p-1.5 hover:bg-[#D4AF37]/10 justify-self-end" title="View items">
                          <Eye className="w-4 h-4" />
                        </button>
                      </motion.div>
                      <AnimatePresence>
                        {expandedOrder === order.id && (
                          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden bg-[#0D0D0D] border-t border-white/5">
                            <div className="px-6 py-4 flex flex-col gap-2">
                              <p className="text-[10px] uppercase tracking-widest text-white/30 mb-2">Order Items</p>
                              {order.items.map((item, i) => (
                                <div key={i} className="flex items-center justify-between">
                                  <span className="text-white/70 text-sm">{item.name} <span className="text-white/30">×{item.qty}</span></span>
                                  <span className="text-[#D4AF37]/70 text-sm">${item.price}</span>
                                </div>
                              ))}
                              <div className="flex items-center justify-between pt-3 mt-1 border-t border-white/8">
                                <span className="text-white text-sm font-bold">Total</span>
                                <span className="text-[#D4AF37] text-sm font-bold">${order.total}</span>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* ── CUSTOMERS ── */}
          {section === "customers" && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-6">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                  <input type="text" placeholder="Search by name or city..."
                    value={customerSearch} onChange={e => setCustomerSearch(e.target.value)}
                    className="w-full bg-[#111] border border-white/10 focus:border-[#D4AF37] focus:outline-none pl-11 pr-4 py-3 text-white text-sm transition-colors" />
                </div>
                <div className="flex items-center gap-3 bg-[#111] border border-white/8 px-4 text-xs text-white/40">
                  <span className="text-amber-400 font-bold">{MOCK_CUSTOMERS.filter(c => c.status === "VIP").length}</span> VIP ·
                  <span className="text-blue-400 font-bold">{MOCK_CUSTOMERS.filter(c => c.status === "Regular").length}</span> Regular ·
                  <span className="text-green-400 font-bold">{MOCK_CUSTOMERS.filter(c => c.status === "New").length}</span> New
                </div>
              </div>

              <div className="bg-[#111] border border-white/8 overflow-hidden">
                <div className="hidden sm:grid grid-cols-[1fr_auto_auto_auto_auto] gap-4 px-6 py-3 border-b border-white/8 text-[10px] uppercase tracking-widest text-white/30">
                  <span>Customer</span><span className="text-center">Orders</span><span className="text-right">Spent</span><span className="text-right">Last Order</span><span className="text-center">Status</span>
                </div>
                <div className="divide-y divide-white/5">
                  {filteredCustomers.length === 0 && <div className="py-16 text-center text-white/30 text-sm">No customers found.</div>}
                  {filteredCustomers.map((customer, idx) => (
                    <motion.div key={customer.email} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: idx * 0.04 }}
                      className="grid grid-cols-1 sm:grid-cols-[1fr_auto_auto_auto_auto] gap-2 sm:gap-4 px-6 py-4 items-center hover:bg-white/3 transition-colors"
                    >
                      <div>
                        <p className="text-white text-sm font-medium">{customer.name}</p>
                        <p className="text-white/40 text-xs">{customer.email} · {customer.city}</p>
                      </div>
                      <span className="text-center text-white text-sm">{customer.orders}</span>
                      <span className="text-right text-[#D4AF37] text-sm font-medium">${customer.totalSpent}</span>
                      <span className="text-right text-white/40 text-xs">{customer.lastOrder}</span>
                      <div className="flex justify-center">
                        <span className={`text-[10px] uppercase tracking-widest font-bold px-2 py-1 ${
                          customer.status === "VIP"     ? "text-amber-400 bg-amber-400/10" :
                          customer.status === "Regular" ? "text-blue-400 bg-blue-400/10"  :
                          "text-green-400 bg-green-400/10"
                        }`}>
                          {customer.status}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

        </div>
      </main>
    </div>
  );
}
