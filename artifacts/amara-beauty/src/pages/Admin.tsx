import { useState, useEffect } from "react";
  import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
  
  const BASE = (import.meta.env.BASE_URL || "").replace(/\/$/, "");

  function api(path: string, opts?: RequestInit) {
    return fetch(BASE + "/api" + path, {
      headers: { "Content-Type": "application/json" },
      ...opts,
    });
  }

  function useAdminAuth() {
    const [legacyAuth, setLegacyAuth] = useState(false);
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
      if (sessionStorage.getItem("amara_admin_auth") === "amara2024") setLegacyAuth(true);
    }, []);

    const isAdmin = legacyAuth;
    const isLoaded = true;

    const login = (pw: string) => {
      if (pw === "amara2024") {
        sessionStorage.setItem("amara_admin_auth", "amara2024");
        setLegacyAuth(true);
        setError("");
      } else {
        setError("Invalid password");
      }
    };

    return { isAdmin, isLoaded, password, setPassword, error, login };
  }

  type Section = "dashboard" | "products" | "orders" | "customers" | "brands" | "categories" | "coupons" | "inventory" | "reviews";

  const SECTIONS: { id: Section; label: string; icon: string }[] = [
    { id: "dashboard", label: "Dashboard", icon: "📊" },
    { id: "products", label: "Products", icon: "💄" },
    { id: "orders", label: "Orders", icon: "📦" },
    { id: "customers", label: "Customers", icon: "👥" },
    { id: "brands", label: "Brands", icon: "✨" },
    { id: "categories", label: "Categories", icon: "🗂️" },
    { id: "coupons", label: "Coupons", icon: "🎟️" },
    { id: "inventory", label: "Inventory", icon: "📋" },
    { id: "reviews", label: "Reviews", icon: "⭐" },
  ];

  function StatCard({ label, value, sub }: { label: string; value: string | number; sub?: string }) {
    return (
      <div className="bg-white rounded-xl p-6 shadow-sm border border-[#f0e8e0]">
        <p className="text-sm text-gray-500 mb-1">{label}</p>
        <p className="text-3xl font-bold text-[#1a1a2e]">{value}</p>
        {sub && <p className="text-xs text-gray-400 mt-1">{sub}</p>}
      </div>
    );
  }

  const STATUS_COLORS: Record<string, string> = {
    pending: "bg-yellow-100 text-yellow-800",
    processing: "bg-blue-100 text-blue-800",
    shipped: "bg-purple-100 text-purple-800",
    delivered: "bg-green-100 text-green-800",
    cancelled: "bg-red-100 text-red-800",
    paid: "bg-green-100 text-green-800",
    active: "bg-green-100 text-green-800",
    inactive: "bg-gray-100 text-gray-800",
    approved: "bg-green-100 text-green-800",
    cod: "bg-gray-100 text-gray-700",
    customer: "bg-blue-100 text-blue-700",
    admin: "bg-purple-100 text-purple-700",
  };

  function Badge({ status }: { status: string }) {
    const cls = STATUS_COLORS[status] || "bg-gray-100 text-gray-700";
    return <span className={"px-2 py-0.5 rounded-full text-xs font-medium " + cls}>{status}</span>;
  }

  function Stars({ rating }: { rating: number }) {
    return (
      <span className="text-yellow-400 text-xs">
        {rating >= 1 ? "★" : "☆"}
        {rating >= 2 ? "★" : "☆"}
        {rating >= 3 ? "★" : "☆"}
        {rating >= 4 ? "★" : "☆"}
        {rating >= 5 ? "★" : "☆"}
      </span>
    );
  }

  function DashboardSection() {
    const { data } = useQuery({
      queryKey: ["admin-dashboard"],
      queryFn: () => api("/admin/dashboard").then(r => r.json()),
    });
    if (!data) return <div className="text-center py-12 text-gray-400">Loading...</div>;
    return (
      <div>
        <h2 className="text-2xl font-bold text-[#1a1a2e] mb-6">Dashboard</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard label="Total Products" value={(data.productCount || 0).toLocaleString()} />
          <StatCard label="Total Orders" value={(data.orderCount || 0).toLocaleString()} />
          <StatCard label="Revenue" value={"$" + (data.revenue || 0).toLocaleString()} />
          <StatCard label="Customers" value={(data.userCount || 0).toLocaleString()} />
        </div>
        {data.pendingReviews > 0 && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6 text-amber-800 text-sm">
            ⚠️ {data.pendingReviews} review{data.pendingReviews !== 1 ? "s" : ""} pending approval
          </div>
        )}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-sm border border-[#f0e8e0] p-6">
            <h3 className="font-semibold text-[#1a1a2e] mb-4">Recent Orders</h3>
            <div className="space-y-3">
              {(data.recentOrders || []).slice(0, 8).map((o: any) => (
                <div key={o.id} className="flex items-center justify-between text-sm">
                  <div>
                    <span className="font-medium">{o.order_number}</span>
                    <span className="text-gray-400 ml-2">{o.shipping_name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{"$" + parseFloat(o.total || "0").toFixed(2)}</span>
                    <Badge status={o.status} />
                  </div>
                </div>
              ))}
              {!data.recentOrders?.length && <p className="text-gray-400 text-sm">No orders yet</p>}
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-[#f0e8e0] p-6">
            <h3 className="font-semibold text-[#1a1a2e] mb-4">Low Stock Alert</h3>
            <div className="space-y-2">
              {(data.lowStock || []).map((p: any) => (
                <div key={p.id} className="flex justify-between text-sm">
                  <span className="truncate max-w-[200px]">{p.name}</span>
                  <span className="text-red-600 font-medium">{p.stock_qty} left</span>
                </div>
              ))}
              {!data.lowStock?.length && <p className="text-gray-400 text-sm">All items well-stocked</p>}
            </div>
          </div>
        </div>
      </div>
    );
  }

  function ProductsSection() {
    const qc = useQueryClient();
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);
    const [showForm, setShowForm] = useState(false);
    const [editing, setEditing] = useState<any>(null);
    const [form, setForm] = useState({ name: "", brand: "", category: "Makeup", subcategory: "", price: "", slug: "", image: "", stockQty: "100", description: "" });

    const { data } = useQuery({
      queryKey: ["admin-products", search, page],
      queryFn: () => api("/admin/products?search=" + encodeURIComponent(search) + "&page=" + page + "&limit=20").then(r => r.json()),
    });

    const deleteMutation = useMutation({
      mutationFn: (id: number) => api("/admin/products/" + id, { method: "DELETE" }),
      onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-products"] }),
    });
    const saveMutation = useMutation({
      mutationFn: (payload: any) =>
        editing
          ? api("/admin/products/" + editing.id, { method: "PUT", body: JSON.stringify(payload) })
          : api("/admin/products", { method: "POST", body: JSON.stringify(payload) }),
      onSuccess: () => { qc.invalidateQueries({ queryKey: ["admin-products"] }); setShowForm(false); setEditing(null); },
    });

    const openEdit = (p: any) => {
      setEditing(p);
      setForm({ name: p.name, brand: p.brand, category: p.category, subcategory: p.subcategory, price: String(p.price), slug: p.slug, image: p.image || "", stockQty: String(p.stock_qty || 100), description: p.description || "" });
      setShowForm(true);
    };
    const openAdd = () => { setEditing(null); setForm({ name: "", brand: "", category: "Makeup", subcategory: "", price: "", slug: "", image: "", stockQty: "100", description: "" }); setShowForm(true); };
    const submitForm = (e: React.FormEvent) => { e.preventDefault(); saveMutation.mutate({ ...form, price: parseFloat(form.price), stockQty: parseInt(form.stockQty) }); };

    return (
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-[#1a1a2e]">
            Products <span className="text-gray-400 text-base font-normal">({data?.total || 0})</span>
          </h2>
          <button onClick={openAdd} className="bg-[#c8956c] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#b07d56]">+ Add Product</button>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-[#f0e8e0] overflow-hidden">
          <div className="p-4 border-b border-[#f0e8e0]">
            <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} placeholder="Search products..." className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#c8956c]" />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 text-left text-xs text-gray-500 uppercase tracking-wide">
                  <th className="px-4 py-3">Product</th>
                  <th className="px-4 py-3">Brand</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Price</th>
                  <th className="px-4 py-3">Stock</th>
                  <th className="px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {(data?.products || []).map((p: any) => (
                  <tr key={p.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <img src={p.image} alt={p.name} className="w-10 h-10 object-cover rounded-lg bg-gray-100" onError={(e) => { (e.target as HTMLImageElement).src = "/images/placeholder.jpg"; }} />
                        <span className="font-medium truncate max-w-[180px]">{p.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-600">{p.brand}</td>
                    <td className="px-4 py-3 text-gray-600">{p.category}</td>
                    <td className="px-4 py-3 font-medium">{"$" + parseFloat(p.price || "0").toFixed(2)}</td>
                    <td className="px-4 py-3">
                      <span className={p.stock_qty < 10 ? "text-red-600 font-medium" : "text-green-600 font-medium"}>{p.stock_qty}</span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button onClick={() => openEdit(p)} className="text-blue-600 hover:underline text-xs">Edit</button>
                        <button onClick={() => deleteMutation.mutate(p.id)} className="text-red-500 hover:underline text-xs">Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {data?.totalPages > 1 && (
            <div className="p-4 flex justify-center gap-2">
              {Array.from({ length: Math.min(data.totalPages, 10) }, (_, i) => i + 1).map(p => (
                <button key={p} onClick={() => setPage(p)} className={"px-3 py-1 rounded text-sm " + (page === p ? "bg-[#c8956c] text-white" : "bg-gray-100 hover:bg-gray-200")}>{p}</button>
              ))}
            </div>
          )}
        </div>
        {showForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto p-6">
              <h3 className="text-lg font-bold text-[#1a1a2e] mb-4">{editing ? "Edit Product" : "Add Product"}</h3>
              <form onSubmit={submitForm} className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  {([ ["Name", "name", "text", true], ["Brand", "brand", "text", true], ["Slug", "slug", "text", !editing], ["Price", "price", "number", true], ["Stock", "stockQty", "number", false], ["Image URL", "image", "text", false] ] as [string, string, string, boolean][]).map(([label, key, type, required]) => (
                    <div key={key}>
                      <label className="text-xs text-gray-500">{label}{required ? " *" : ""}</label>
                      <input
                        type={type}
                        step={type === "number" ? "0.01" : undefined}
                        required={required}
                        value={(form as any)[key]}
                        readOnly={key === "slug" && !!editing}
                        onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                        className="w-full border rounded-lg px-3 py-2 text-sm mt-1 focus:outline-none focus:border-[#c8956c]"
                      />
                    </div>
                  ))}
                  <div>
                    <label className="text-xs text-gray-500">Category</label>
                    <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))} className="w-full border rounded-lg px-3 py-2 text-sm mt-1 focus:outline-none focus:border-[#c8956c]">
                      <option>Makeup</option><option>Skincare</option><option>Perfume</option><option>Body Care</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs text-gray-500">Subcategory</label>
                    <input value={form.subcategory} onChange={e => setForm(f => ({ ...f, subcategory: e.target.value }))} className="w-full border rounded-lg px-3 py-2 text-sm mt-1 focus:outline-none focus:border-[#c8956c]" />
                  </div>
                </div>
                <div>
                  <label className="text-xs text-gray-500">Description</label>
                  <textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} rows={3} className="w-full border rounded-lg px-3 py-2 text-sm mt-1 focus:outline-none focus:border-[#c8956c]" />
                </div>
                <div className="flex gap-3 pt-2">
                  <button type="submit" disabled={saveMutation.isPending} className="flex-1 bg-[#c8956c] text-white py-2 rounded-lg text-sm font-medium hover:bg-[#b07d56] disabled:opacity-50">
                    {saveMutation.isPending ? "Saving..." : "Save"}
                  </button>
                  <button type="button" onClick={() => setShowForm(false)} className="flex-1 border border-gray-200 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-50">Cancel</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    );
  }

  function OrdersSection() {
    const qc = useQueryClient();
    const [page, setPage] = useState(1);
    const [statusFilter, setStatusFilter] = useState("");
    const { data } = useQuery({
      queryKey: ["admin-orders", page, statusFilter],
      queryFn: () => api("/admin/orders?page=" + page + "&limit=20" + (statusFilter ? "&status=" + statusFilter : "")).then(r => r.json()),
    });
    const updateStatus = useMutation({
      mutationFn: ({ id, status }: { id: number; status: string }) =>
        api("/admin/orders/" + id, { method: "PATCH", body: JSON.stringify({ status }) }),
      onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-orders"] }),
    });
    const statuses = ["pending", "processing", "shipped", "delivered", "cancelled"];
    return (
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-[#1a1a2e]">
            Orders <span className="text-gray-400 text-base font-normal">({data?.total || 0})</span>
          </h2>
          <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#c8956c]">
            <option value="">All Status</option>
            {statuses.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-[#f0e8e0] overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 text-left text-xs text-gray-500 uppercase tracking-wide">
                <th className="px-4 py-3">Order</th><th className="px-4 py-3">Customer</th>
                <th className="px-4 py-3">Total</th><th className="px-4 py-3">Payment</th>
                <th className="px-4 py-3">Status</th><th className="px-4 py-3">Date</th><th className="px-4 py-3">Update</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {(data?.orders || []).map((o: any) => (
                <tr key={o.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium">{o.order_number}</td>
                  <td className="px-4 py-3 text-gray-600">{o.shipping_name || "Guest"}</td>
                  <td className="px-4 py-3 font-medium">{"$" + parseFloat(o.total || "0").toFixed(2)}</td>
                  <td className="px-4 py-3"><Badge status={o.payment_method || "cod"} /></td>
                  <td className="px-4 py-3"><Badge status={o.status} /></td>
                  <td className="px-4 py-3 text-gray-400 text-xs">{new Date(o.created_at).toLocaleDateString()}</td>
                  <td className="px-4 py-3">
                    <select value={o.status} onChange={e => updateStatus.mutate({ id: o.id, status: e.target.value })} className="border rounded px-2 py-1 text-xs focus:outline-none">
                      {statuses.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!data?.orders?.length && <div className="text-center py-8 text-gray-400">No orders found</div>}
        </div>
      </div>
    );
  }

  function CustomersSection() {
    const { data } = useQuery({ queryKey: ["admin-customers"], queryFn: () => api("/admin/customers").then(r => r.json()) });
    return (
      <div>
        <h2 className="text-2xl font-bold text-[#1a1a2e] mb-6">
          Customers <span className="text-gray-400 text-base font-normal">({data?.users?.length || 0})</span>
        </h2>
        <div className="bg-white rounded-xl shadow-sm border border-[#f0e8e0] overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 text-left text-xs text-gray-500 uppercase tracking-wide">
                <th className="px-4 py-3">Name</th><th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Role</th><th className="px-4 py-3">Joined</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {(data?.users || []).map((u: any) => (
                <tr key={u.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium">{u.name || "—"}</td>
                  <td className="px-4 py-3 text-gray-600">{u.email}</td>
                  <td className="px-4 py-3"><Badge status={u.role} /></td>
                  <td className="px-4 py-3 text-gray-400 text-xs">{new Date(u.created_at).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {!data?.users?.length && <div className="text-center py-8 text-gray-400">No registered customers yet</div>}
        </div>
      </div>
    );
  }

  function CouponsSection() {
    const qc = useQueryClient();
    const [showForm, setShowForm] = useState(false);
    const [form, setForm] = useState({ code: "", type: "percentage", value: "", description: "", minOrder: "0" });
    const { data } = useQuery({ queryKey: ["admin-coupons"], queryFn: () => api("/admin/coupons").then(r => r.json()) });
    const createMutation = useMutation({
      mutationFn: (d: any) => api("/admin/coupons", { method: "POST", body: JSON.stringify(d) }),
      onSuccess: () => { qc.invalidateQueries({ queryKey: ["admin-coupons"] }); setShowForm(false); },
    });
    const deleteMutation = useMutation({
      mutationFn: (id: number) => api("/admin/coupons/" + id, { method: "DELETE" }),
      onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-coupons"] }),
    });
    return (
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-[#1a1a2e]">Coupons</h2>
          <button onClick={() => setShowForm(true)} className="bg-[#c8956c] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#b07d56]">+ Add Coupon</button>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-[#f0e8e0] overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 text-left text-xs text-gray-500 uppercase tracking-wide">
                <th className="px-4 py-3">Code</th><th className="px-4 py-3">Type</th><th className="px-4 py-3">Value</th>
                <th className="px-4 py-3">Uses</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {(data?.coupons || []).map((c: any) => (
                <tr key={c.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-mono font-bold text-[#c8956c]">{c.code}</td>
                  <td className="px-4 py-3 text-gray-600">{c.type}</td>
                  <td className="px-4 py-3 font-medium">{c.type === "percentage" ? c.value + "%" : "$" + c.value}</td>
                  <td className="px-4 py-3 text-gray-600">{c.uses_count}{c.max_uses ? "/" + c.max_uses : ""}</td>
                  <td className="px-4 py-3"><Badge status={c.active ? "active" : "inactive"} /></td>
                  <td className="px-4 py-3">
                    <button onClick={() => deleteMutation.mutate(c.id)} className="text-red-500 hover:underline text-xs">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!data?.coupons?.length && <div className="text-center py-8 text-gray-400">No coupons found</div>}
        </div>
        {showForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl w-full max-w-md p-6">
              <h3 className="text-lg font-bold text-[#1a1a2e] mb-4">Add Coupon</h3>
              <form onSubmit={e => { e.preventDefault(); createMutation.mutate({ ...form, value: parseFloat(form.value), minOrder: parseFloat(form.minOrder) }); }} className="space-y-3">
                <div>
                  <label className="text-xs text-gray-500">Code *</label>
                  <input required value={form.code} onChange={e => setForm(f => ({ ...f, code: e.target.value.toUpperCase() }))} className="w-full border rounded-lg px-3 py-2 text-sm mt-1 focus:outline-none focus:border-[#c8956c] font-mono" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-gray-500">Type</label>
                    <select value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))} className="w-full border rounded-lg px-3 py-2 text-sm mt-1 focus:outline-none focus:border-[#c8956c]">
                      <option value="percentage">Percentage</option>
                      <option value="fixed">Fixed Amount</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs text-gray-500">Value *</label>
                    <input required type="number" step="0.01" value={form.value} onChange={e => setForm(f => ({ ...f, value: e.target.value }))} className="w-full border rounded-lg px-3 py-2 text-sm mt-1 focus:outline-none focus:border-[#c8956c]" />
                  </div>
                </div>
                <div>
                  <label className="text-xs text-gray-500">Description</label>
                  <input value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} className="w-full border rounded-lg px-3 py-2 text-sm mt-1 focus:outline-none focus:border-[#c8956c]" />
                </div>
                <div className="flex gap-3 pt-2">
                  <button type="submit" disabled={createMutation.isPending} className="flex-1 bg-[#c8956c] text-white py-2 rounded-lg text-sm font-medium disabled:opacity-50">
                    {createMutation.isPending ? "Saving..." : "Save"}
                  </button>
                  <button type="button" onClick={() => setShowForm(false)} className="flex-1 border border-gray-200 py-2 rounded-lg text-sm text-gray-600">Cancel</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    );
  }

  function ReviewsSection() {
    const qc = useQueryClient();
    const [filter, setFilter] = useState<"all" | "pending" | "approved">("pending");
    const urlMap = { all: "/admin/reviews", pending: "/admin/reviews?approved=false", approved: "/admin/reviews?approved=true" };
    const { data } = useQuery({ queryKey: ["admin-reviews", filter], queryFn: () => api(urlMap[filter]).then(r => r.json()) });
    const approveMutation = useMutation({
      mutationFn: ({ id, approved }: { id: number; approved: boolean }) =>
        api("/admin/reviews/" + id, { method: "PATCH", body: JSON.stringify({ approved }) }),
      onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-reviews"] }),
    });
    return (
      <div>
        <div className="flex items-center gap-4 mb-6">
          <h2 className="text-2xl font-bold text-[#1a1a2e]">Reviews</h2>
          <div className="flex gap-2 text-sm">
            {(["all", "pending", "approved"] as const).map(f => (
              <button key={f} onClick={() => setFilter(f)} className={"px-3 py-1 rounded-full " + (filter === f ? "bg-[#c8956c] text-white" : "bg-gray-100 text-gray-600")}>{f}</button>
            ))}
          </div>
        </div>
        <div className="space-y-4">
          {(data?.reviews || []).map((r: any) => (
            <div key={r.id} className="bg-white rounded-xl shadow-sm border border-[#f0e8e0] p-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-sm">{r.author_name}</span>
                    <Stars rating={r.rating} />
                    <Badge status={r.approved ? "approved" : "pending"} />
                  </div>
                  <p className="text-xs text-gray-400 mb-1">Product: {r.product_slug}</p>
                  {r.title && <p className="font-medium text-sm mb-1">{r.title}</p>}
                  <p className="text-sm text-gray-600">{r.body}</p>
                </div>
                <div className="flex gap-2 shrink-0">
                  {!r.approved && (
                    <button onClick={() => approveMutation.mutate({ id: r.id, approved: true })} className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full hover:bg-green-200">Approve</button>
                  )}
                  {r.approved && (
                    <button onClick={() => approveMutation.mutate({ id: r.id, approved: false })} className="text-xs bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full hover:bg-yellow-200">Unpublish</button>
                  )}
                </div>
              </div>
            </div>
          ))}
          {!data?.reviews?.length && <div className="text-center py-8 text-gray-400">No reviews found</div>}
        </div>
      </div>
    );
  }

  function InventorySection() {
    const qc = useQueryClient();
    const { data } = useQuery({ queryKey: ["admin-inventory"], queryFn: () => api("/admin/products?limit=100").then(r => r.json()) });
    const [editing, setEditing] = useState<number | null>(null);
    const [qty, setQty] = useState("");
    const updateStock = useMutation({
      mutationFn: ({ id, stockQty }: { id: number; stockQty: number }) =>
        api("/admin/products/" + id, { method: "PUT", body: JSON.stringify({ stockQty }) }),
      onSuccess: () => { qc.invalidateQueries({ queryKey: ["admin-inventory"] }); setEditing(null); },
    });
    return (
      <div>
        <h2 className="text-2xl font-bold text-[#1a1a2e] mb-6">Inventory</h2>
        <div className="bg-white rounded-xl shadow-sm border border-[#f0e8e0] overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 text-left text-xs text-gray-500 uppercase tracking-wide">
                <th className="px-4 py-3">Product</th><th className="px-4 py-3">Brand</th>
                <th className="px-4 py-3">Stock</th><th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {(data?.products || []).map((p: any) => (
                <tr key={p.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium truncate max-w-[200px]">{p.name}</td>
                  <td className="px-4 py-3 text-gray-600">{p.brand}</td>
                  <td className="px-4 py-3">
                    {editing === p.id ? (
                      <div className="flex items-center gap-2">
                        <input type="number" value={qty} onChange={e => setQty(e.target.value)} className="w-20 border rounded px-2 py-1 text-xs focus:outline-none" autoFocus />
                        <button onClick={() => updateStock.mutate({ id: p.id, stockQty: parseInt(qty) })} className="text-green-600 text-xs hover:underline">Save</button>
                        <button onClick={() => setEditing(null)} className="text-gray-400 text-xs hover:underline">Cancel</button>
                      </div>
                    ) : (
                      <span className={p.stock_qty < 10 ? "text-red-600 font-medium" : p.stock_qty < 25 ? "text-yellow-600 font-medium" : "text-green-600 font-medium"}>{p.stock_qty}</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    {editing !== p.id && (
                      <button onClick={() => { setEditing(p.id); setQty(String(p.stock_qty)); }} className="text-blue-600 hover:underline text-xs">Update</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  function BrandsSection() {
    const { data } = useQuery({ queryKey: ["admin-brands"], queryFn: () => api("/products?limit=500").then(r => r.json()) });
    const products: any[] = data?.products || [];
    const brands = [...new Set(products.map((p: any) => p.brand))].sort() as string[];
    return (
      <div>
        <h2 className="text-2xl font-bold text-[#1a1a2e] mb-6">
          Brands <span className="text-gray-400 text-base font-normal">({brands.length})</span>
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {brands.map(brand => {
            const count = products.filter((p: any) => p.brand === brand).length;
            return (
              <div key={brand} className="bg-white rounded-xl p-4 shadow-sm border border-[#f0e8e0] text-center">
                <p className="font-medium text-[#1a1a2e]">{brand}</p>
                <p className="text-sm text-gray-400 mt-1">{count} products</p>
              </div>
            );
          })}
        </div>
        {!brands.length && <div className="text-center py-8 text-gray-400">No products seeded yet</div>}
      </div>
    );
  }

  function CategoriesSection() {
    const { data } = useQuery({ queryKey: ["admin-categories"], queryFn: () => api("/products?limit=500").then(r => r.json()) });
    const products: any[] = data?.products || [];
    const categories = [...new Set(products.map((p: any) => p.category))].sort() as string[];
    const subcategories = [...new Set(products.map((p: any) => p.subcategory))].sort() as string[];
    return (
      <div>
        <h2 className="text-2xl font-bold text-[#1a1a2e] mb-6">Categories</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-sm border border-[#f0e8e0] p-6">
            <h3 className="font-semibold text-[#1a1a2e] mb-4">Main Categories ({categories.length})</h3>
            <div className="space-y-2">
              {categories.map(cat => {
                const count = products.filter((p: any) => p.category === cat).length;
                return (
                  <div key={cat} className="flex justify-between items-center py-2 border-b border-gray-50">
                    <span className="font-medium">{cat}</span>
                    <span className="text-sm text-gray-400">{count} products</span>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-[#f0e8e0] p-6">
            <h3 className="font-semibold text-[#1a1a2e] mb-4">Subcategories ({subcategories.length})</h3>
            <div className="space-y-1 max-h-80 overflow-y-auto">
              {subcategories.map(sub => {
                const count = products.filter((p: any) => p.subcategory === sub).length;
                return (
                  <div key={sub} className="flex justify-between items-center py-1 border-b border-gray-50">
                    <span className="text-sm">{sub}</span>
                    <span className="text-xs text-gray-400">{count}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  const SECTION_MAP: Record<Section, React.ComponentType> = {
    dashboard: DashboardSection, products: ProductsSection, orders: OrdersSection,
    customers: CustomersSection, brands: BrandsSection, categories: CategoriesSection,
    coupons: CouponsSection, inventory: InventorySection, reviews: ReviewsSection,
  };

  export default function Admin() {
    const [section, setSection] = useState<Section>("dashboard");
    const { isAdmin, isLoaded, password, setPassword, error, login } = useAdminAuth();

    if (!isLoaded) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#FDF6F0]">
          <div className="animate-spin w-8 h-8 border-4 border-[#c8956c] border-t-transparent rounded-full" />
        </div>
      );
    }

    if (!isAdmin) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#FDF6F0]">
          <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-sm">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-[#c8956c] to-[#a07050] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">💄</span>
              </div>
              <h1 className="text-2xl font-bold text-[#1a1a2e]">Admin Access</h1>
              <p className="text-gray-500 text-sm mt-1">Amara Beauty Dashboard</p>
            </div>
            <div className="space-y-4">
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                onKeyDown={e => e.key === "Enter" && login(password)}
                placeholder="Enter admin password"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#c8956c]"
                autoFocus
              />
              {error && <p className="text-red-500 text-sm text-center">{error}</p>}
              <button onClick={() => login(password)} className="w-full bg-[#c8956c] text-white py-3 rounded-xl text-sm font-medium hover:bg-[#b07d56] transition-colors">
                Sign In
              </button>
            </div>
          </div>
        </div>
      );
    }

    const CurrentSection = SECTION_MAP[section];

    return (
      <div className="min-h-screen bg-[#FDF6F0] flex">
        <div className="w-60 bg-[#1a1a2e] flex flex-col shrink-0">
          <div className="p-6 border-b border-white/10">
            <h1 className="text-white font-bold text-lg">Amara Beauty</h1>
            <p className="text-gray-400 text-xs mt-0.5">Admin Dashboard</p>
          </div>
          <nav className="flex-1 py-4">
            {SECTIONS.map(s => (
              <button
                key={s.id}
                onClick={() => setSection(s.id)}
                className={"w-full flex items-center gap-3 px-6 py-3 text-sm transition-colors " + (section === s.id ? "bg-[#c8956c] text-white" : "text-gray-400 hover:bg-white/5 hover:text-white")}
              >
                <span>{s.icon}</span>
                <span>{s.label}</span>
              </button>
            ))}
          </nav>
          <div className="p-4 border-t border-white/10 space-y-2">
            <a href="/" className="block text-xs text-gray-400 hover:text-white text-center py-1">← Back to Store</a>
            <button
              onClick={() => { sessionStorage.removeItem("amara_admin_auth"); window.location.reload(); }}
              className="w-full text-xs text-gray-500 hover:text-white py-1"
            >
              Sign Out
            </button>
          </div>
        </div>
        <div className="flex-1 overflow-auto p-8">
          <CurrentSection />
        </div>
      </div>
    );
  }
  