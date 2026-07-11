import { useState, useMemo } from "react";
import { Link } from "wouter";
import { ChevronRight, RotateCcw, ShoppingBag } from "lucide-react";
import { products, Product } from "../data/products";
import { useCart } from "../contexts/CartContext";
import { useToast } from "@/hooks/use-toast";

type SkinTone  = "Fair" | "Light" | "Medium" | "Tan" | "Deep" | "Rich";
type Undertone = "Cool" | "Neutral" | "Warm" | "Olive";
type Finish    = "Matte" | "Natural" | "Dewy" | "Luminous";
type Coverage  = "Light" | "Medium" | "Full";

const SKIN_TONES: { value: SkinTone; hex: string; desc: string }[] = [
  { value: "Fair",   hex: "#F5DCCA", desc: "Very light, may burn easily" },
  { value: "Light",  hex: "#E8C8A8", desc: "Light with visible undertones" },
  { value: "Medium", hex: "#C8946A", desc: "Olive or beige mid-range" },
  { value: "Tan",    hex: "#A0714A", desc: "Warm tan or caramel" },
  { value: "Deep",   hex: "#6B3D20", desc: "Deep brown tones" },
  { value: "Rich",   hex: "#3A1E0A", desc: "Rich, darkest shades" },
];

const UNDERTONES: { value: Undertone; desc: string; color: string }[] = [
  { value: "Cool",    desc: "Pink, red or bluish hues",      color: "#B8C4D4" },
  { value: "Neutral", desc: "Mix of warm and cool",          color: "#D4C8B8" },
  { value: "Warm",    desc: "Yellow, peachy or golden hues", color: "#D4B87A" },
  { value: "Olive",   desc: "Greenish-neutral undertone",    color: "#B8C4A0" },
];

const FINISHES:  Finish[]   = ["Matte", "Natural", "Dewy", "Luminous"];
const COVERAGES: Coverage[] = ["Light", "Medium", "Full"];

const SKIN_TONE_SHADE_IDX: Record<SkinTone, number> = {
  Fair: 0, Light: 1, Medium: 2, Tan: 3, Deep: 4, Rich: 5,
};

function getShadeForTone(shades: string[], tone: SkinTone): string {
  const idx = SKIN_TONE_SHADE_IDX[tone];
  return shades[Math.min(idx, shades.length - 1)] ?? shades[0] ?? "";
}

function STORAGE_KEY() { return "amara_shade_finder"; }

function loadAnswers() {
  try {
    const s = localStorage.getItem(STORAGE_KEY());
    return s ? JSON.parse(s) : {};
  } catch { return {}; }
}

function saveAnswers(data: object) {
  try { localStorage.setItem(STORAGE_KEY(), JSON.stringify(data)); } catch { /* noop */ }
}

type Step = 1 | 2 | 3 | 4 | 5;

export default function ShadeFinder() {
  const saved = loadAnswers();
  const [step,      setStep]      = useState<Step>(1);
  const [skinTone,  setSkinTone]  = useState<SkinTone  | "">(saved.skinTone  ?? "");
  const [undertone, setUndertone] = useState<Undertone | "">(saved.undertone ?? "");
  const [finish,    setFinish]    = useState<Finish    | "">(saved.finish    ?? "");
  const [coverage,  setCoverage]  = useState<Coverage  | "">(saved.coverage  ?? "");

  const { addToCart } = useCart();
  const { toast } = useToast();

  const persist = (update: object) => saveAnswers({ skinTone, undertone, finish, coverage, ...update });

  const results = useMemo((): Array<{ product: Product; shade: string }> => {
    if (!skinTone) return [];

    const candidates = products.filter(p =>
      p.category === "Makeup" &&
      p.shades && p.shades.length > 0 &&
      ["Foundation", "Concealer", "Skin Tint", "Powder"].includes(p.subcategory ?? "")
    );

    const scored = candidates.map(p => {
      let score = 0;
      if (finish    && p.finish    === finish)    score += 3;
      if (coverage  && p.coverage  === coverage)  score += 3;
      if (undertone && p.undertone === undertone)  score += 2;
      if (p.isBestSeller) score += 1;
      if (p.isNew)        score += 1;
      return { product: p, score, shade: getShadeForTone(p.shades!, skinTone) };
    });

    return scored
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map(({ product, shade }) => ({ product, shade }));
  }, [skinTone, undertone, finish, coverage]);

  const reset = () => {
    setSkinTone(""); setUndertone(""); setFinish(""); setCoverage("");
    setStep(1); saveAnswers({});
  };

  const ShadeCircle = ({ hex, name }: { hex: string; name: string }) => {
    const shadeHex = hex || "#C8946A";
    return (
      <span
        title={name}
        style={{
          display: "inline-block", width: "20px", height: "20px",
          borderRadius: "50%", background: shadeHex,
          border: "1px solid rgba(0,0,0,0.12)",
          verticalAlign: "middle", marginRight: "8px", flexShrink: 0,
        }}
      />
    );
  };

  const progressPct = ((step - 1) / 4) * 100;

  return (
    <div style={{ maxWidth: "720px", margin: "0 auto", padding: "60px 24px 120px" }}>
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "40px" }}>
        <p style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#C8A45D", margin: "0 0 12px" }}>
          Personalised
        </p>
        <h1 style={{ fontFamily: "Georgia, serif", fontSize: "38px", fontWeight: 400, color: "#1a1a1a", margin: "0 0 10px" }}>
          Shade Finder Quiz
        </h1>
        <p style={{ fontSize: "14px", color: "#888", margin: 0 }}>
          Answer 4 quick questions and we'll match you to your perfect shade.
        </p>
      </div>

      {step < 5 && (
        <>
          {/* Progress bar */}
          <div style={{ background: "#f0f0f0", borderRadius: "4px", height: "4px", marginBottom: "40px" }}>
            <div style={{ background: "#C8A45D", height: "100%", borderRadius: "4px", width: `${progressPct}%`, transition: "width 0.4s ease" }} />
          </div>

          {/* STEP 1 — Skin Tone */}
          {step === 1 && (
            <div>
              <h2 style={{ fontFamily: "Georgia, serif", fontSize: "24px", fontWeight: 400, color: "#1a1a1a", margin: "0 0 8px" }}>
                What is your skin tone?
              </h2>
              <p style={{ fontSize: "13px", color: "#888", margin: "0 0 28px" }}>Step 1 of 4</p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(190px, 1fr))", gap: "12px" }}>
                {SKIN_TONES.map((t) => (
                  <button
                    key={t.value}
                    onClick={() => {
                      setSkinTone(t.value);
                      persist({ skinTone: t.value });
                      setStep(2);
                    }}
                    style={{
                      border: `2px solid ${skinTone === t.value ? "#1a1a1a" : "#e5e5e5"}`,
                      borderRadius: "10px", background: "#fff",
                      padding: "20px", cursor: "pointer",
                      display: "flex", flexDirection: "column", alignItems: "center", gap: "10px",
                      transition: "border-color 0.15s, transform 0.15s",
                    }}
                    onMouseEnter={e => (e.currentTarget.style.transform = "translateY(-2px)")}
                    onMouseLeave={e => (e.currentTarget.style.transform = "translateY(0)")}
                  >
                    <div style={{ width: "52px", height: "52px", borderRadius: "50%", background: t.hex, border: "2px solid rgba(0,0,0,0.08)" }} />
                    <div>
                      <p style={{ fontSize: "14px", fontWeight: 700, color: "#1a1a1a", margin: "0 0 2px" }}>{t.value}</p>
                      <p style={{ fontSize: "11px", color: "#aaa", margin: 0 }}>{t.desc}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 2 — Undertone */}
          {step === 2 && (
            <div>
              <h2 style={{ fontFamily: "Georgia, serif", fontSize: "24px", fontWeight: 400, color: "#1a1a1a", margin: "0 0 8px" }}>
                What is your undertone?
              </h2>
              <p style={{ fontSize: "13px", color: "#888", margin: "0 0 28px" }}>Step 2 of 4</p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "12px" }}>
                {UNDERTONES.map((u) => (
                  <button
                    key={u.value}
                    onClick={() => {
                      setUndertone(u.value);
                      persist({ undertone: u.value });
                      setStep(3);
                    }}
                    style={{
                      border: `2px solid ${undertone === u.value ? "#1a1a1a" : "#e5e5e5"}`,
                      borderRadius: "10px", background: "#fff",
                      padding: "20px", cursor: "pointer",
                      display: "flex", alignItems: "center", gap: "14px",
                      transition: "border-color 0.15s, transform 0.15s",
                    }}
                    onMouseEnter={e => (e.currentTarget.style.transform = "translateY(-2px)")}
                    onMouseLeave={e => (e.currentTarget.style.transform = "translateY(0)")}
                  >
                    <div style={{ width: "44px", height: "44px", borderRadius: "50%", background: u.color, border: "2px solid rgba(0,0,0,0.08)", flexShrink: 0 }} />
                    <div style={{ textAlign: "left" }}>
                      <p style={{ fontSize: "14px", fontWeight: 700, color: "#1a1a1a", margin: "0 0 3px" }}>{u.value}</p>
                      <p style={{ fontSize: "11px", color: "#aaa", margin: 0, lineHeight: 1.4 }}>{u.desc}</p>
                    </div>
                  </button>
                ))}
              </div>
              <button onClick={() => setStep(1)} style={{ marginTop: "20px", background: "none", border: "none", fontSize: "13px", color: "#888", cursor: "pointer", display: "flex", alignItems: "center", gap: "4px" }}>
                ← Back
              </button>
            </div>
          )}

          {/* STEP 3 — Finish */}
          {step === 3 && (
            <div>
              <h2 style={{ fontFamily: "Georgia, serif", fontSize: "24px", fontWeight: 400, color: "#1a1a1a", margin: "0 0 8px" }}>
                Preferred finish?
              </h2>
              <p style={{ fontSize: "13px", color: "#888", margin: "0 0 28px" }}>Step 3 of 4</p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", gap: "12px" }}>
                {FINISHES.map((f) => (
                  <button
                    key={f}
                    onClick={() => {
                      setFinish(f);
                      persist({ finish: f });
                      setStep(4);
                    }}
                    style={{
                      border: `2px solid ${finish === f ? "#1a1a1a" : "#e5e5e5"}`,
                      borderRadius: "10px", background: finish === f ? "#1a1a1a" : "#fff",
                      padding: "22px 16px", cursor: "pointer",
                      fontSize: "14px", fontWeight: 700,
                      color: finish === f ? "#fff" : "#1a1a1a",
                      transition: "all 0.15s",
                    }}
                    onMouseEnter={e => { if (finish !== f) e.currentTarget.style.borderColor = "#aaa"; }}
                    onMouseLeave={e => { if (finish !== f) e.currentTarget.style.borderColor = "#e5e5e5"; }}
                  >
                    {f}
                  </button>
                ))}
              </div>
              <button onClick={() => setStep(2)} style={{ marginTop: "20px", background: "none", border: "none", fontSize: "13px", color: "#888", cursor: "pointer" }}>
                ← Back
              </button>
            </div>
          )}

          {/* STEP 4 — Coverage */}
          {step === 4 && (
            <div>
              <h2 style={{ fontFamily: "Georgia, serif", fontSize: "24px", fontWeight: 400, color: "#1a1a1a", margin: "0 0 8px" }}>
                How much coverage do you prefer?
              </h2>
              <p style={{ fontSize: "13px", color: "#888", margin: "0 0 28px" }}>Step 4 of 4</p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", gap: "12px" }}>
                {COVERAGES.map((c) => (
                  <button
                    key={c}
                    onClick={() => {
                      setCoverage(c);
                      persist({ coverage: c });
                      setStep(5);
                    }}
                    style={{
                      border: `2px solid ${coverage === c ? "#1a1a1a" : "#e5e5e5"}`,
                      borderRadius: "10px", background: coverage === c ? "#1a1a1a" : "#fff",
                      padding: "22px 16px", cursor: "pointer",
                      fontSize: "14px", fontWeight: 700,
                      color: coverage === c ? "#fff" : "#1a1a1a",
                      transition: "all 0.15s",
                    }}
                  >
                    {c}
                  </button>
                ))}
              </div>
              <button onClick={() => setStep(3)} style={{ marginTop: "20px", background: "none", border: "none", fontSize: "13px", color: "#888", cursor: "pointer" }}>
                ← Back
              </button>
            </div>
          )}
        </>
      )}

      {/* STEP 5 — Results */}
      {step === 5 && (
        <div>
          <div style={{ background: "#f8f8f8", borderRadius: "8px", padding: "16px 20px", marginBottom: "32px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "10px" }}>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              {[
                { label: "Tone", value: skinTone },
                { label: "Undertone", value: undertone },
                { label: "Finish", value: finish },
                { label: "Coverage", value: coverage },
              ].map(({ label, value }) => (
                <span key={label} style={{ fontSize: "12px", color: "#555" }}>
                  <strong style={{ color: "#1a1a1a" }}>{label}:</strong> {value}
                </span>
              ))}
            </div>
            <button onClick={reset} style={{ background: "none", border: "1px solid #ddd", borderRadius: "4px", padding: "6px 14px", fontSize: "12px", cursor: "pointer", display: "flex", alignItems: "center", gap: "5px", color: "#555", fontWeight: 600 }}>
              <RotateCcw style={{ width: "12px", height: "12px" }} /> Retake Quiz
            </button>
          </div>

          <h2 style={{ fontFamily: "Georgia, serif", fontSize: "26px", fontWeight: 400, color: "#1a1a1a", margin: "0 0 6px" }}>
            Your Shade Matches
          </h2>
          <p style={{ fontSize: "13px", color: "#888", margin: "0 0 28px" }}>
            Based on your answers, here are your top recommendations.
          </p>

          {results.length === 0 ? (
            <div style={{ textAlign: "center", padding: "40px", color: "#888" }}>
              <p>We couldn't find a perfect match. Try different preferences.</p>
              <button onClick={reset} style={{ marginTop: "16px", background: "#1a1a1a", color: "#fff", border: "none", padding: "12px 28px", borderRadius: "2px", fontSize: "12px", fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase", cursor: "pointer" }}>
                Try Again
              </button>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              {results.map(({ product, shade }, i) => {
                const hex = product.shadeColors?.[shade] ?? "#C8946A";
                return (
                  <div key={product.id} style={{
                    border: i === 0 ? "2px solid #C8A45D" : "1px solid #e8e8e8",
                    borderRadius: "12px", padding: "24px",
                    background: i === 0 ? "#fffbf0" : "#fff",
                    display: "flex", gap: "20px", alignItems: "flex-start", flexWrap: "wrap",
                  }}>
                    {i === 0 && (
                      <div style={{ width: "100%", marginBottom: "-4px" }}>
                        <span style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#C8A45D" }}>
                          ✦ Best Match
                        </span>
                      </div>
                    )}
                    {/* Product image */}
                    <div style={{ width: "80px", height: "80px", background: "#f5f5f5", borderRadius: "8px", overflow: "hidden", flexShrink: 0 }}>
                      <img src={product.image} alt={product.name} style={{ width: "100%", height: "100%", objectFit: "contain", padding: "8px" }} />
                    </div>
                    {/* Info */}
                    <div style={{ flex: 1, minWidth: "200px" }}>
                      <p style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase", color: "#888", margin: "0 0 4px" }}>
                        {product.brand}
                      </p>
                      <p style={{ fontSize: "16px", fontWeight: 600, color: "#1a1a1a", margin: "0 0 10px", lineHeight: 1.35 }}>
                        {product.name}
                      </p>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "10px" }}>
                        <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "13px", color: "#555" }}>
                          <span style={{ width: "20px", height: "20px", borderRadius: "50%", background: hex, border: "1px solid rgba(0,0,0,0.12)", display: "inline-block", flexShrink: 0 }} />
                          Recommended shade: <strong style={{ color: "#1a1a1a" }}>{shade}</strong>
                        </span>
                      </div>
                      {[product.finish, product.coverage].filter(Boolean).length > 0 && (
                        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "12px" }}>
                          {product.finish && <span style={{ fontSize: "10px", padding: "3px 8px", border: "1px solid #e5e5e5", borderRadius: "10px", color: "#777" }}>{product.finish}</span>}
                          {product.coverage && <span style={{ fontSize: "10px", padding: "3px 8px", border: "1px solid #e5e5e5", borderRadius: "10px", color: "#777" }}>{product.coverage} Coverage</span>}
                        </div>
                      )}
                      <p style={{ fontSize: "17px", fontWeight: 700, color: "#1a1a1a", margin: 0 }}>
                        ${product.price.toFixed(2)}
                      </p>
                    </div>
                    {/* Actions */}
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px", flexShrink: 0, minWidth: "140px" }}>
                      <Link href={`/product/${product.id}`}>
                        <button style={{
                          width: "100%", padding: "10px 16px", background: "none",
                          border: "1px solid #1a1a1a", borderRadius: "2px",
                          fontSize: "11px", fontWeight: 700, letterSpacing: "0.07em",
                          textTransform: "uppercase", cursor: "pointer", color: "#1a1a1a",
                          display: "flex", alignItems: "center", justifyContent: "center", gap: "5px",
                        }}>
                          View Product <ChevronRight style={{ width: "12px", height: "12px" }} />
                        </button>
                      </Link>
                      <button
                        onClick={() => {
                          addToCart(product, 1);
                          toast({ title: "Added to bag", description: `${product.name} added.` });
                        }}
                        style={{
                          width: "100%", padding: "10px 16px", background: "#1a1a1a",
                          border: "none", borderRadius: "2px",
                          fontSize: "11px", fontWeight: 700, letterSpacing: "0.07em",
                          textTransform: "uppercase", cursor: "pointer", color: "#fff",
                          display: "flex", alignItems: "center", justifyContent: "center", gap: "5px",
                        }}
                      >
                        <ShoppingBag style={{ width: "12px", height: "12px" }} />
                        Add to Bag
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
