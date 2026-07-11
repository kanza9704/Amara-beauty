import { Link } from "wouter";
import { X, ShoppingBag, Plus } from "lucide-react";
import { useCompare } from "../contexts/CompareContext";
import { useCart } from "../contexts/CartContext";
import { useToast } from "@/hooks/use-toast";

const ROWS: Array<{ label: string; key: keyof import("../data/products").Product | "addToBag" }> = [
  { label: "Brand",       key: "brand" },
  { label: "Price",       key: "price" },
  { label: "Rating",      key: "rating" },
  { label: "Category",    key: "category" },
  { label: "Finish",      key: "finish" },
  { label: "Coverage",    key: "coverage" },
  { label: "Skin Type",   key: "skinType" },
  { label: "SPF",         key: "hasSPF" },
  { label: "Vegan",       key: "vegan" },
  { label: "Cruelty Free",key: "crueltyFree" },
  { label: "Add to Bag",  key: "addToBag" },
];

function CellValue({ row, product, onAddToCart }: {
  row: typeof ROWS[number];
  product: import("../data/products").Product;
  onAddToCart: () => void;
}) {
  const val = product[row.key as keyof typeof product];

  if (row.key === "addToBag") {
    return (
      <button
        onClick={onAddToCart}
        style={{
          background: "#1a1a1a", color: "#fff", border: "none",
          padding: "10px 18px", fontSize: "11px", fontWeight: 700,
          letterSpacing: "0.07em", textTransform: "uppercase",
          cursor: "pointer", borderRadius: "2px",
          display: "flex", alignItems: "center", gap: "6px",
          whiteSpace: "nowrap",
        }}
      >
        <ShoppingBag style={{ width: "12px", height: "12px" }} />
        Add to Bag
      </button>
    );
  }
  if (row.key === "price")    return <>${(val as number).toFixed(2)}</>;
  if (row.key === "rating")   return <>{(val as number).toFixed(1)} ★</>;
  if (row.key === "hasSPF" || row.key === "vegan" || row.key === "crueltyFree") {
    if (val === undefined || val === null) return <span style={{ color: "#bbb" }}>—</span>;
    return val ? (
      <span style={{ color: "#2d7a4a", fontWeight: 700 }}>✓ Yes</span>
    ) : (
      <span style={{ color: "#aaa" }}>✗ No</span>
    );
  }
  if (Array.isArray(val))     return <>{val.join(", ")}</>;
  if (val === undefined || val === null || val === "") return <span style={{ color: "#bbb" }}>—</span>;
  return <>{String(val)}</>;
}

export default function CompareProducts() {
  const { compareItems, removeFromCompare, clearCompare } = useCompare();
  const { addToCart } = useCart();
  const { toast } = useToast();

  const empty = 4 - compareItems.length;

  if (compareItems.length === 0) {
    return (
      <div style={{ maxWidth: "640px", margin: "0 auto", padding: "100px 24px", textAlign: "center" }}>
        <div style={{ width: "72px", height: "72px", borderRadius: "50%", background: "#f5f5f5", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
          <Plus style={{ width: "28px", height: "28px", color: "#bbb" }} />
        </div>
        <h1 style={{ fontFamily: "Georgia, serif", fontSize: "30px", fontWeight: 400, color: "#1a1a1a", margin: "0 0 12px" }}>
          No Products to Compare
        </h1>
        <p style={{ fontSize: "14px", color: "#888", margin: "0 0 28px" }}>
          Add up to 4 products to compare their details side by side. Look for the Compare button on any product card or product page.
        </p>
        <Link href="/shop">
          <button style={{ background: "#1a1a1a", color: "#fff", border: "none", padding: "14px 36px", fontSize: "12px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", cursor: "pointer", borderRadius: "2px" }}>
            Browse Products
          </button>
        </Link>
      </div>
    );
  }

  return (
    <div style={{ padding: "60px 16px 100px", overflowX: "auto" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>

        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "32px", flexWrap: "wrap", gap: "12px" }}>
          <div>
            <h1 style={{ fontFamily: "Georgia, serif", fontSize: "30px", fontWeight: 400, color: "#1a1a1a", margin: "0 0 6px" }}>
              Compare Products
            </h1>
            <p style={{ fontSize: "13px", color: "#888", margin: 0 }}>
              Comparing {compareItems.length} of 4 products
            </p>
          </div>
          <button
            onClick={clearCompare}
            style={{ background: "none", border: "1px solid #e0e0e0", borderRadius: "4px", padding: "8px 16px", fontSize: "12px", fontWeight: 600, cursor: "pointer", color: "#555" }}
          >
            Clear All
          </button>
        </div>

        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "600px" }}>
            <thead>
              <tr>
                {/* Label column */}
                <th style={{ width: "140px", background: "#fafafa", padding: "0", verticalAlign: "bottom", borderBottom: "2px solid #e0e0e0" }} />

                {/* Product columns */}
                {compareItems.map((p) => (
                  <th key={p.id} style={{ padding: "0 12px 20px", verticalAlign: "bottom", borderBottom: "2px solid #e0e0e0", minWidth: "200px" }}>
                    <div style={{ position: "relative" }}>
                      <button
                        onClick={() => removeFromCompare(p.id)}
                        style={{ position: "absolute", top: 0, right: 0, background: "none", border: "none", cursor: "pointer", padding: "2px", color: "#bbb" }}
                        title="Remove"
                      >
                        <X style={{ width: "16px", height: "16px" }} />
                      </button>
                      <Link href={`/product/${p.id}`} style={{ textDecoration: "none" }}>
                        <div style={{ width: "100px", height: "100px", background: "#f5f5f5", borderRadius: "8px", margin: "0 auto 12px", overflow: "hidden" }}>
                          <img src={p.image} alt={p.name} style={{ width: "100%", height: "100%", objectFit: "contain", padding: "8px" }} />
                        </div>
                        <p style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase", color: "#888", margin: "0 0 4px" }}>
                          {p.brand}
                        </p>
                        <p style={{ fontSize: "13px", fontWeight: 600, color: "#1a1a1a", margin: 0, lineHeight: 1.35 }}>
                          {p.name}
                        </p>
                      </Link>
                    </div>
                  </th>
                ))}

                {/* Empty slots */}
                {Array.from({ length: empty }).map((_, i) => (
                  <th key={`empty-${i}`} style={{ padding: "0 12px 20px", verticalAlign: "bottom", borderBottom: "2px solid #e0e0e0", minWidth: "200px" }}>
                    <Link href="/shop" style={{ textDecoration: "none" }}>
                      <div style={{
                        width: "100px", height: "100px", borderRadius: "8px", margin: "0 auto 12px",
                        border: "2px dashed #e0e0e0", display: "flex", alignItems: "center", justifyContent: "center",
                      }}>
                        <Plus style={{ width: "24px", height: "24px", color: "#ccc" }} />
                      </div>
                      <p style={{ fontSize: "12px", color: "#bbb", margin: 0, fontWeight: 500 }}>Add product</p>
                    </Link>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {ROWS.map((row, ri) => (
                <tr key={row.label} style={{ background: ri % 2 === 0 ? "#fff" : "#fafafa" }}>
                  <td style={{
                    padding: "14px 16px 14px 0",
                    fontSize: "11px", fontWeight: 700, letterSpacing: "0.07em",
                    textTransform: "uppercase", color: "#888",
                    borderBottom: "1px solid #f0f0f0", background: "#fafafa",
                    verticalAlign: "middle",
                  }}>
                    {row.label}
                  </td>
                  {compareItems.map(p => (
                    <td key={p.id} style={{ padding: "14px 12px", fontSize: "13px", color: "#1a1a1a", borderBottom: "1px solid #f0f0f0", verticalAlign: "middle" }}>
                      <CellValue
                        row={row}
                        product={p}
                        onAddToCart={() => {
                          addToCart(p, 1);
                          toast({ title: "Added to bag", description: `${p.name} added.` });
                        }}
                      />
                    </td>
                  ))}
                  {Array.from({ length: empty }).map((_, i) => (
                    <td key={`empty-${i}`} style={{ padding: "14px 12px", borderBottom: "1px solid #f0f0f0" }} />
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
