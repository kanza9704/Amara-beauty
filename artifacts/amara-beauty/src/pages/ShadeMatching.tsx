import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";
import { Link } from "wouter";

const UNDERTONES = [
  { id: "Cool", desc: "Pink or bluish hints" },
  { id: "Neutral", desc: "Balance of pink & yellow" },
  { id: "Warm", desc: "Yellow, peachy, or golden hints" }
];

const SHADES = [
  { id: "Fair", color: "#FDEFE5" },
  { id: "Light", color: "#F0D6C1" },
  { id: "Medium", color: "#D29F78" },
  { id: "Tan", color: "#A86D44" },
  { id: "Deep", color: "#5E371E" }
];

const RECOMMENDATIONS: Record<string, { fenty: string[], huda: string[] }> = {
  "Fair-Cool": { fenty: ["100", "110"], huda: ["100B"] },
  "Fair-Neutral": { fenty: ["120", "130"], huda: ["110N"] },
  "Fair-Warm": { fenty: ["140", "150"], huda: ["120G"] },
  "Light-Cool": { fenty: ["160", "170"], huda: ["130G"] },
  "Light-Neutral": { fenty: ["180", "190"], huda: ["140G"] },
  "Light-Warm": { fenty: ["200", "210"], huda: ["150G"] },
  "Medium-Cool": { fenty: ["300", "310"], huda: ["300N"] },
  "Medium-Neutral": { fenty: ["320", "330"], huda: ["310G"] },
  "Medium-Warm": { fenty: ["340", "350"], huda: ["320G", "330N"] },
  "Tan-Cool": { fenty: ["360", "370"], huda: ["400G"] },
  "Tan-Neutral": { fenty: ["385", "400"], huda: ["410G"] },
  "Tan-Warm": { fenty: ["410", "420"], huda: ["420G"] },
  "Deep-Cool": { fenty: ["430", "440"], huda: ["500G"] },
  "Deep-Neutral": { fenty: ["450", "460"], huda: ["510R"] },
  "Deep-Warm": { fenty: ["470", "480", "490"], huda: ["520G"] },
};

export default function ShadeMatching() {
  const [step, setStep] = useState(1);
  const [undertone, setUndertone] = useState("");
  const [skinDepth, setSkinDepth] = useState("");

  const handleComplete = () => {
    if (undertone && skinDepth) setStep(3);
  };

  const currentRecs = RECOMMENDATIONS[`${skinDepth}-${undertone}`];

  return (
    <div className="container mx-auto px-4 py-32 max-w-4xl">
      <div className="text-center mb-16">
        <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">Interactive Tool</span>
        <h1 className="text-4xl md:text-5xl font-serif text-foreground mb-4">Find Your Perfect Match</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">Discover the foundation shade formulated exactly for your unique skin tone and undertone.</p>
      </div>

      <div className="bg-card border border-border p-8 md:p-12">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div key="step1" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <h2 className="text-2xl font-serif text-foreground mb-8 text-center">Step 1: Identify Your Undertone</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                {UNDERTONES.map(ut => (
                  <button
                    key={ut.id}
                    onClick={() => { setUndertone(ut.id); setStep(2); }}
                    className="border border-border p-6 flex flex-col items-center gap-4 hover:border-primary transition-colors bg-background"
                  >
                    <span className="text-xl font-medium text-foreground">{ut.id}</span>
                    <span className="text-sm text-muted-foreground text-center">{ut.desc}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <div className="flex justify-between items-center mb-8">
                <button onClick={() => setStep(1)} className="text-muted-foreground hover:text-foreground text-sm uppercase tracking-widest">&larr; Back</button>
                <h2 className="text-2xl font-serif text-foreground text-center flex-1">Step 2: Select Skin Depth</h2>
              </div>
              <div className="flex flex-wrap justify-center gap-6 mb-12">
                {SHADES.map(s => (
                  <button
                    key={s.id}
                    onClick={() => { setSkinDepth(s.id); handleComplete(); }}
                    className="flex flex-col items-center gap-4"
                  >
                    <div 
                      className="w-20 h-20 rounded-full shadow-lg border-2 border-background ring-2 ring-transparent hover:ring-primary transition-all"
                      style={{ backgroundColor: s.color }}
                    />
                    <span className="font-medium text-foreground">{s.id}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 3 && currentRecs && (
            <motion.div key="step3" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div className="text-center mb-12 border-b border-border pb-12">
                <h2 className="text-3xl font-serif text-foreground mb-4">Your Custom Matches</h2>
                <p className="text-muted-foreground">Based on your {skinDepth.toLowerCase()} depth and {undertone.toLowerCase()} undertone.</p>
                <button onClick={() => { setStep(1); setUndertone(""); setSkinDepth(""); }} className="mt-6 text-primary text-sm uppercase tracking-widest font-semibold hover:underline">
                  Start Over
                </button>
              </div>

              <div className="space-y-12">
                <div>
                  <h3 className="text-xl font-serif text-foreground mb-6 uppercase tracking-widest">Fenty Beauty - Pro Filt'r</h3>
                  <div className="flex flex-wrap gap-4">
                    {currentRecs.fenty.map(shade => (
                      <div key={shade} className="bg-background border border-primary/30 p-4 rounded text-center w-28">
                        <span className="block text-2xl font-bold text-foreground mb-2">{shade}</span>
                        <Link href="/shop" className="text-xs text-primary font-semibold uppercase hover:underline">Shop</Link>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-serif text-foreground mb-6 uppercase tracking-widest">Huda Beauty - #FauxFilter</h3>
                  <div className="flex flex-wrap gap-4">
                    {currentRecs.huda.map(shade => (
                      <div key={shade} className="bg-background border border-primary/30 p-4 rounded text-center w-28">
                        <span className="block text-2xl font-bold text-foreground mb-2">{shade}</span>
                        <Link href="/shop" className="text-xs text-primary font-semibold uppercase hover:underline">Shop</Link>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}