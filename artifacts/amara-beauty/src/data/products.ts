export interface Product {
  id: string;
  name: string;
  brand: string;
  category: "Makeup" | "Skincare";
  subcategory: string;
  price: number;
  rating: number;
  reviews: number;
  image: string;
  isNew?: boolean;
  isBestSeller?: boolean;
  description?: string;
  shades?: string[];
}

export const products: Product[] = [
  // ── FENTY BEAUTY ───────────────────────────────────────────────────────────
  { id: "fenty-1",  name: "Pro Filt'r Soft Matte Longwear Foundation", brand: "Fenty Beauty", category: "Makeup", subcategory: "Foundation", price: 40.0, rating: 4.8, reviews: 1245, image: "/images/fenty-foundation-bottle.png", isBestSeller: true, description: "Ultra-comfortable, long-wearing formula that gives skin a soft, flat, shine-free finish. 50 inclusive shades — our top picks for deeper skin tones are highlighted.", shades: ["300","310","315","320","330","360","370","380","390","400","410","420","100","110","120","130","140","150","160","170","180","190","200","210","220","230","240","250","260","270","280","290","340","350","385","430","440","450","460","470","480","490"] },
  { id: "fenty-2",  name: "Pro Filt'r Hydrating Longwear Foundation", brand: "Fenty Beauty", category: "Makeup", subcategory: "Foundation", price: 40.0, rating: 4.7, reviews: 980,  image: "/images/fenty-foundation-bottle.png", description: "A hydrating, medium-to-full coverage foundation with a natural, luminous skin finish. 50 inclusive shades.", shades: ["300","310","315","320","330","360","370","380","390","400","410","420","100","110","120","130","140","150","160","170","180","190","200","210","220","230","240","250","260","270","280","290","340","350","385","430","440","450","460","470","480","490"] },
  { id: "fenty-3",  name: "Gloss Bomb Universal Lip Luminizer", brand: "Fenty Beauty", category: "Makeup", subcategory: "Lip Gloss",  price: 21.0, rating: 4.9, reviews: 4200, image: "/images/fenty-gloss-bomb.png", isBestSeller: true, description: "The iconic hexagonal Gloss Bomb — a universally flattering, non-sticky formula that plumps and luminizes every lip shade.", shades: ["Fenty Glow","Fu$$y","Hot Cheeks","Glass Slipper","Candy Drip","Hot Chocolit","Lemon Lava","Pearl","Unplugged","Cheeky"] },
  { id: "fenty-4",  name: "Stunna Lip Paint Longwear Fluid Lip Color", brand: "Fenty Beauty", category: "Makeup", subcategory: "Lipstick",  price: 29.0, rating: 4.7, reviews: 890,  image: "/images/fenty-stunna-lip.png", description: "Long-wearing, ultra-pigmented liquid lip colour with a smooth, comfortable finish that stays put all day.", shades: ["Uncensored","Uninvited","Unveil","Unbutton","Unlocked","Underdawg","Undefeated","Unmatched"] },
  { id: "fenty-5",  name: "Snap Shadows Mix & Match Eyeshadow Palette", brand: "Fenty Beauty", category: "Makeup", subcategory: "Eyeshadow", price: 36.0, rating: 4.8, reviews: 760,  image: "/images/type-eyeshadow.png", isNew: true, description: "Six versatile eyeshadow shades in a click-shut, stackable compact. Matte to shimmer in one swipe." },
  { id: "fenty-6",  name: "Killawatt Freestyle Highlighter", brand: "Fenty Beauty", category: "Makeup", subcategory: "Highlighter", price: 36.0, rating: 4.9, reviews: 2100, image: "/images/type-highlighter.png", isBestSeller: true, description: "A buttery, blendable glow that delivers an otherworldly luminous sheen.", shades: ["Trophy Wife","Lightning Dust","Moscow Mule"] },
  { id: "fenty-7",  name: "Pro Filt'r Instant Retouch Primer", brand: "Fenty Beauty", category: "Makeup", subcategory: "Primer",    price: 32.0, rating: 4.7, reviews: 1050, image: "/images/type-primer.png",    description: "Silicone-free primer that minimises the look of pores and evens skin texture." },
  { id: "fenty-8",  name: "Match Stix Matte Skinstick", brand: "Fenty Beauty", category: "Makeup", subcategory: "Concealer", price: 28.0, rating: 4.6, reviews: 680,  image: "/images/type-concealer.png", description: "Creamy, blendable stick concealer in a magnetic closure for on-the-go touch-ups.", shades: ["Vanilla","Almond","Truffle","Mahogany"] },
  { id: "fenty-9",  name: "Cheeks Out Freestyle Cream Blush", brand: "Fenty Beauty", category: "Makeup", subcategory: "Blush",     price: 26.0, rating: 4.8, reviews: 520,  image: "/images/type-blush.png",     isNew: true, description: "Buildable, blendable cream blush for a natural flush of colour.", shades: ["Crushcrush Clementine","Daiquiri Dip","Strawberry Drip"] },
  { id: "fenty-10", name: "Sun Stalkr Instant Warmth Bronzer", brand: "Fenty Beauty", category: "Makeup", subcategory: "Bronzer",   price: 36.0, rating: 4.7, reviews: 430,  image: "/images/type-bronzer.png",   description: "Pigment-rich powder bronzer gives a sun-kissed glow.", shades: ["Bajan Gyal","Hot Bikini","Private Island"] },
  { id: "fenty-11", name: "Invisimatte Blotting Paper", brand: "Fenty Beauty", category: "Makeup", subcategory: "Powder",    price: 16.0, rating: 4.6, reviews: 890,  image: "/images/type-powder.png",    description: "Individually wrapped, biodegradable blotting papers that instantly matte shine." },
  { id: "fenty-12", name: "Pro Filt'r Setting Powder", brand: "Fenty Beauty", category: "Makeup", subcategory: "Powder",    price: 34.0, rating: 4.8, reviews: 1500, image: "/images/type-powder.png",    isBestSeller: true, description: "Weightless, long-lasting setting powder for a seamlessly smooth look.", shades: ["Banana","Hazelnut","Butter","Ebony"] },

  // ── HUDA BEAUTY ────────────────────────────────────────────────────────────
  { id: "huda-1",  name: "#FauxFilter Luminous Matte Foundation", brand: "Huda Beauty", category: "Makeup", subcategory: "Foundation", price: 44.0, rating: 4.6, reviews: 870,  image: "/images/type-foundation.png", isBestSeller: true, description: "Full-coverage matte foundation with a luminous finish. 30 shades for every skin tone.", shades: ["100N","110G","120B","130G","300N","310G","320G","330N","400G","420G"] },
  { id: "huda-2",  name: "Easy Bake Loose Baking & Setting Powder", brand: "Huda Beauty", category: "Makeup", subcategory: "Powder",    price: 38.0, rating: 4.8, reviews: 1100, image: "/images/type-powder.png",    isBestSeller: true, description: "Finely milled loose powder that bakes, brightens and sets makeup flawlessly.", shades: ["Banana","Vanilla","Cheesecake","Cinnamon Toast"] },
  { id: "huda-3",  name: "Empowered Eyeshadow Palette", brand: "Huda Beauty", category: "Makeup", subcategory: "Eyeshadow", price: 67.0, rating: 4.9, reviews: 450,  image: "/images/type-eyeshadow.png", isNew: true, description: "18 shades of ultra-pigmented mattes and shimmers for limitless eye looks." },
  { id: "huda-4",  name: "#FauxFilter Luminous Matte Concealer", brand: "Huda Beauty", category: "Makeup", subcategory: "Concealer", price: 31.0, rating: 4.5, reviews: 670,  image: "/images/type-concealer.png", description: "Full-coverage concealer with a luminous matte finish that won't crease.", shades: ["100N","110G","120W","130G","200N","210G","220W","300N","310G","400G"] },
  { id: "huda-5",  name: "GloWish Multidew Skin Tint", brand: "Huda Beauty", category: "Makeup", subcategory: "Foundation", price: 38.0, rating: 4.7, reviews: 530,  image: "/images/type-foundation.png", isNew: true, description: "Skin-loving, natural glow tinted moisturiser with SPF 30.", shades: ["1 Fair","2 Light","3 Medium Light","4 Medium","5 Tan","6 Deep"] },
  { id: "huda-6",  name: "Lip Contour 2.0 Longwear Lip Liner", brand: "Huda Beauty", category: "Makeup", subcategory: "Lip Liner",  price: 22.0, rating: 4.8, reviews: 940,  image: "/images/type-lipliner.png",  description: "Super-precise, longwear lip liner with a creamy, budge-proof formula.", shades: ["Trendy","Icon","Famous","Caramel"] },
  { id: "huda-7",  name: "Obsessions Eyeshadow Palette", brand: "Huda Beauty", category: "Makeup", subcategory: "Eyeshadow", price: 27.0, rating: 4.9, reviews: 2200, image: "/images/type-eyeshadow.png", isBestSeller: true, description: "Nine ultra-blendable shades — 5 mattes and 4 glitters — curated for wearable looks.", shades: ["Nude","Bronze","Warm Brown","Mauve"] },
  { id: "huda-8",  name: "Overachiever Mascara", brand: "Huda Beauty", category: "Makeup", subcategory: "Mascara",   price: 28.0, rating: 4.6, reviews: 710,  image: "/images/type-mascara.png",   description: "The 5-in-1 mascara that volumises, lengthens, lifts, defines and conditions lashes." },
  { id: "huda-9",  name: "Rose Gold Remastered Palette", brand: "Huda Beauty", category: "Makeup", subcategory: "Eyeshadow", price: 65.0, rating: 4.9, reviews: 3100, image: "/images/type-eyeshadow.png", isBestSeller: true, description: "The iconic Rose Gold palette remastered with 18 shades of warm-toned shimmer and matte." },
  { id: "huda-10", name: "Tantour Contour & Bronzer Cream", brand: "Huda Beauty", category: "Makeup", subcategory: "Bronzer",   price: 29.0, rating: 4.7, reviews: 1200, image: "/images/type-bronzer.png",   description: "Cream contour and bronzer hybrid for natural-looking, buildable definition.", shades: ["Fair","Light","Medium","Tan","Rich"] },
  { id: "huda-11", name: "Silk Balm Plumping Blush", brand: "Huda Beauty", category: "Makeup", subcategory: "Blush",     price: 32.0, rating: 4.5, reviews: 380,  image: "/images/type-blush.png",     isNew: true, description: "Blurring powder blush with hyaluronic acid that plumps and adds rosy colour.", shades: ["Pinky Brown","Dusty Rose","Peachy"] },
  { id: "huda-12", name: "Glowish Skin Tint SPF 40", brand: "Huda Beauty", category: "Makeup", subcategory: "Foundation", price: 36.0, rating: 4.7, reviews: 620,  image: "/images/type-foundation.png", description: "Ultra-lightweight skin tint with SPF 40 for a skin-like, dewy finish." },

  // ── COSRX ─────────────────────────────────────────────────────────────────
  { id: "cosrx-1", name: "Advanced Snail 96 Mucin Power Essence", brand: "COSRX", category: "Skincare", subcategory: "Essences",     price: 25.0, rating: 4.9, reviews: 3200, image: "/images/type-essence.png",    isBestSeller: true, description: "96% snail secretion filtrate essence that hydrates, soothes and repairs skin barrier." },
  { id: "cosrx-2", name: "AHA/BHA Clarifying Treatment Toner",   brand: "COSRX", category: "Skincare", subcategory: "Toners",       price: 20.0, rating: 4.7, reviews: 1540, image: "/images/type-toner.png",       description: "Gentle exfoliating toner with AHA & BHA to refine pores and brighten skin tone." },
  { id: "cosrx-3", name: "Low pH Good Morning Gel Cleanser",     brand: "COSRX", category: "Skincare", subcategory: "Cleansers",    price: 14.0, rating: 4.9, reviews: 4500, image: "/images/type-cleanser.png",    isBestSeller: true, description: "Mild, low-pH gel cleanser that removes impurities without stripping moisture." },
  { id: "cosrx-4", name: "Advanced Snail 92 All In One Cream",   brand: "COSRX", category: "Skincare", subcategory: "Moisturizers", price: 22.0, rating: 4.8, reviews: 2800, image: "/images/type-moisturizer.png", isBestSeller: true, description: "92% snail secretion filtrate in a soothing, repairing all-in-one moisturiser." },
  { id: "cosrx-5", name: "The Niacinamide 15 Serum",             brand: "COSRX", category: "Skincare", subcategory: "Serums",       price: 24.0, rating: 4.7, reviews: 920,  image: "/images/type-essence.png",    isNew: true, description: "15% niacinamide serum that minimises pores, controls sebum and brightens skin." },
  { id: "cosrx-6", name: "Full Fit Propolis Synergy Toner",      brand: "COSRX", category: "Skincare", subcategory: "Toners",       price: 28.0, rating: 4.6, reviews: 760,  image: "/images/type-toner.png",       description: "72.6% black propolis toner that deeply nourishes and protects skin." },
  { id: "cosrx-7", name: "Aloe Soothing Sun Cream SPF50+",       brand: "COSRX", category: "Skincare", subcategory: "Sunscreens",   price: 18.0, rating: 4.7, reviews: 1200, image: "/images/type-sunscreen.png",   description: "Lightweight SPF50+ PA+++ sunscreen with aloe vera for soothing, non-greasy UV protection." },
  { id: "cosrx-8", name: "Pure Fit Cica Cleanser",               brand: "COSRX", category: "Skincare", subcategory: "Cleansers",    price: 16.0, rating: 4.8, reviews: 1100, image: "/images/type-cleanser.png",    isNew: true, description: "Centella asiatica gel cleanser that calms and nourishes sensitive and acne-prone skin." },

  // ── BEAUTY OF JOSEON ───────────────────────────────────────────────────────
  { id: "boj-1", name: "Relief Sun: Rice + Probiotics SPF50+",      brand: "Beauty of Joseon", category: "Skincare", subcategory: "Sunscreens",   price: 19.0, rating: 4.9, reviews: 5100, image: "/images/type-sunscreen.png",   isBestSeller: true, description: "Best-selling lightweight sun cream with rice extract and probiotics. No white cast, SPF50+ PA++++" },
  { id: "boj-2", name: "Dynasty Cream",                              brand: "Beauty of Joseon", category: "Skincare", subcategory: "Moisturizers", price: 24.0, rating: 4.6, reviews: 530,  image: "/images/type-moisturizer.png", description: "Rich, traditional Korean herbal moisturiser that deeply nourishes and soothes dry skin." },
  { id: "boj-3", name: "Glow Serum: Propolis + Niacinamide",        brand: "Beauty of Joseon", category: "Skincare", subcategory: "Serums",       price: 21.0, rating: 4.8, reviews: 1800, image: "/images/type-essence.png",    isBestSeller: true, description: "63% propolis extract and 2% niacinamide serum for a radiant, even-toned complexion." },
  { id: "boj-4", name: "Revive Eye Serum: Ginseng + Retinal",       brand: "Beauty of Joseon", category: "Skincare", subcategory: "Serums",       price: 22.0, rating: 4.7, reviews: 820,  image: "/images/type-essence.png",    isNew: true, description: "Targeted eye serum with retinal and red ginseng to reduce fine lines and dark circles." },
  { id: "boj-5", name: "Calming Serum: Heartleaf + Panthenol",      brand: "Beauty of Joseon", category: "Skincare", subcategory: "Serums",       price: 19.0, rating: 4.7, reviews: 940,  image: "/images/type-essence.png",    description: "80% heartleaf extract calming serum that soothes redness and strengthens the skin barrier." },
  { id: "boj-6", name: "Moist & Firm Toner",                        brand: "Beauty of Joseon", category: "Skincare", subcategory: "Toners",       price: 18.0, rating: 4.6, reviews: 430,  image: "/images/type-toner.png",       description: "Firming toner with peach extract and collagen that hydrates and tightens skin." },
  { id: "boj-7", name: "Green Plum Refreshing Toner",               brand: "Beauty of Joseon", category: "Skincare", subcategory: "Toners",       price: 16.0, rating: 4.8, reviews: 1100, image: "/images/type-toner.png",       description: "Refreshing toner with green plum extract that balances pH and adds a dewy glow." },
  { id: "boj-8", name: "Radiance Cleansing Balm",                   brand: "Beauty of Joseon", category: "Skincare", subcategory: "Cleansers",    price: 20.0, rating: 4.7, reviews: 680,  image: "/images/type-cleanser.png",    isNew: true, description: "Melt-away cleansing balm with rice water that removes makeup while brightening skin." },

  // ── CHARLOTTE TILBURY ──────────────────────────────────────────────────────
  { id: "ct-1", name: "Hollywood Flawless Filter",    brand: "Charlotte Tilbury", category: "Makeup",   subcategory: "Primer",       price: 49.0,  rating: 4.8, reviews: 1800, image: "/images/type-primer.png",      isBestSeller: true, description: "A complexion-perfecting, light-reflecting liquid filter that blurs, brightens and perfects.", shades: ["1","2","3","4","5","6"] },
  { id: "ct-2", name: "Pillow Talk Lipstick",         brand: "Charlotte Tilbury", category: "Makeup",   subcategory: "Lipstick",     price: 38.0,  rating: 4.9, reviews: 5200, image: "/images/type-lipstick.png",    isBestSeller: true, description: "The iconic cult-favourite pinky-nude lipstick. Charlotte's most universally flattering shade." },
  { id: "ct-3", name: "Airbrush Flawless Foundation", brand: "Charlotte Tilbury", category: "Makeup",   subcategory: "Foundation",   price: 52.0,  rating: 4.7, reviews: 1300, image: "/images/type-foundation.png",  description: "Longwear foundation for a natural, skin-perfecting airbrushed look with SPF 15." },
  { id: "ct-4", name: "Magic Cream Moisturiser",      brand: "Charlotte Tilbury", category: "Skincare", subcategory: "Moisturizers", price: 105.0, rating: 4.8, reviews: 2100, image: "/images/type-moisturizer.png", description: "The iconic magic moisturiser used backstage at 400+ fashion shows. Plumps and perfects skin." },

  // ── ANASTASIA BEVERLY HILLS ────────────────────────────────────────────────
  { id: "abh-1", name: "Brow Freeze Styling Wax",       brand: "Anastasia Beverly Hills", category: "Makeup", subcategory: "Brow",      price: 23.0, rating: 4.6, reviews: 950,  image: "/images/type-brow.png",      description: "Clear, buildable wax that tames and sculpts brows into sleek laminated styles." },
  { id: "abh-2", name: "Dipbrow Pomade",                brand: "Anastasia Beverly Hills", category: "Makeup", subcategory: "Brow",      price: 23.0, rating: 4.9, reviews: 3400, image: "/images/type-brow.png",      isBestSeller: true, description: "The original waterproof, smudge-proof brow pomade. Define, shape and fill in one step.", shades: ["Ebony","Dark Brown","Medium Brown","Blonde"] },
  { id: "abh-3", name: "Luminous Foundation",           brand: "Anastasia Beverly Hills", category: "Makeup", subcategory: "Foundation", price: 42.0, rating: 4.6, reviews: 780,  image: "/images/type-foundation.png", description: "Buildable, longwear liquid foundation with a luminous, natural skin finish." },
  { id: "abh-4", name: "Norvina Pro Pigment Palette",   brand: "Anastasia Beverly Hills", category: "Makeup", subcategory: "Eyeshadow", price: 55.0, rating: 4.9, reviews: 1100, image: "/images/type-eyeshadow.png", isNew: true, description: "19 bold, ultra-pigmented shades inspired by the Norvina editorial collection." },

  // ── CONCEALER & CONTOUR (NEW) ──────────────────────────────────────────────
  {
    id: "fenty-contour-1",
    name: "Match Stix Contour Skinstick",
    brand: "Fenty Beauty",
    category: "Makeup",
    subcategory: "Contour",
    price: 32.0,
    rating: 4.8,
    reviews: 1340,
    image: "/images/product-fenty-contour.png",
    isBestSeller: true,
    description: "A creamy, blendable contour stick that melts into skin for natural-looking definition. Magnetic click closure keeps the formula fresh.",
    shades: ["Amber","Mocha","Espresso","Truffle","Hazel","Cinnamon"],
  },
  {
    id: "huda-concealer-1",
    name: "#FauxFilter Luminous Matte Concealer",
    brand: "Huda Beauty",
    category: "Makeup",
    subcategory: "Concealer",
    price: 31.0,
    rating: 4.7,
    reviews: 890,
    image: "/images/product-huda-concealer.png",
    isNew: true,
    description: "Full-coverage liquid concealer with a luminous matte finish. Blurs imperfections and stays put all day without creasing.",
    shades: ["100N","110G","120W","130G","200N","210G","220W","300N","310G","400G","410N","420G"],
  },

  // ── SETTING & BANANA POWDER (NEW) ─────────────────────────────────────────
  {
    id: "bc-banana-1",
    name: "Banana Setting Powder",
    brand: "Beauty Creations",
    category: "Makeup",
    subcategory: "Powder",
    price: 12.0,
    rating: 4.6,
    reviews: 2100,
    image: "/images/product-banana-powder.png",
    isBestSeller: true,
    description: "Finely milled banana setting powder that brightens the under-eye area, neutralises redness and bakes for a flawless, long-lasting finish.",
    shades: ["Banana","Light Banana","Deep Banana"],
  },
  {
    id: "huda-easy-bake-1",
    name: "Easy Bake & Snatch Pressed Talc-Free Powder",
    brand: "Huda Beauty",
    category: "Makeup",
    subcategory: "Powder",
    price: 38.0,
    rating: 4.9,
    reviews: 3400,
    image: "/images/product-huda-easy-bake.png",
    isBestSeller: true,
    description: "Talc-free pressed baking powder that blurs pores, controls oil and sets makeup flawlessly for up to 16 hours. Weightless, luminous finish.",
    shades: ["Banana","Vanilla","Cheesecake","Cinnamon Toast","Hazelnut","Cocoa"],
  },

  // ── LASHES (NEW) ──────────────────────────────────────────────────────────
  {
    id: "amara-lashes-1",
    name: "Amara Luxury Mink Lashes – Dramatic Volume",
    brand: "Amara Beauty",
    category: "Makeup",
    subcategory: "Lashes",
    price: 15.0,
    rating: 5.0,
    reviews: 312,
    image: "/images/product-amara-lashes.png",
    isNew: true,
    isBestSeller: true,
    description: "Hand-crafted 100% Siberian mink lashes delivering intense volume and a wispy, dramatic fan. Reusable up to 25 times with proper care.",
  },

  // ── SETTING SPRAYS (NEW) ──────────────────────────────────────────────────
  {
    id: "kc-spray-1",
    name: "Make-Up Fixer Spray",
    brand: "Kevin & Coco",
    category: "Makeup",
    subcategory: "Setting Spray",
    price: 10.0,
    rating: 4.5,
    reviews: 780,
    image: "/images/product-kevin-coco-spray.png",
    isNew: true,
    description: "Lightweight makeup-locking setting spray that extends wear for up to 16 hours. Fine micro-mist formula keeps your look fresh and natural all day.",
  },
  {
    id: "fenty-dew-1",
    name: "What-A-Dew Makeup Refreshing Spray",
    brand: "Fenty Beauty",
    category: "Makeup",
    subcategory: "Setting Spray",
    price: 34.0,
    rating: 4.8,
    reviews: 1560,
    image: "/images/product-fenty-dew-spray.png",
    isBestSeller: true,
    description: "A refreshing, skin-quenching face mist that revives and hydrates makeup mid-day. Infused with hyaluronic acid and aloe for a dewy, glass-skin glow.",
  },

  // ── LIQUID EYESHADOW (NEW) ────────────────────────────────────────────────
  {
    id: "bh-liquid-shadow-1",
    name: "Liquid Eyeshadow – Ghost Pepper",
    brand: "BH Cosmetics",
    category: "Makeup",
    subcategory: "Eyeshadow",
    price: 8.0,
    rating: 4.6,
    reviews: 540,
    image: "/images/product-bh-liquid-eyeshadow.png",
    isNew: true,
    description: "Intensely pigmented liquid foil eyeshadow in the bold Ghost Pepper shade. Applies like a liquid and dries to a long-lasting metallic finish — no primer needed.",
    shades: ["Ghost Pepper","Champagne","Rose Gold","Midnight","Bronze","Copper","Obsidian"],
  },

  // ── SUNSCREENS (REQUESTED) ────────────────────────────────────────────────
  {
    id: "cosrx-sun-2",
    name: "Aloe Soothing Sun Cream SPF50+",
    brand: "COSRX",
    category: "Skincare",
    subcategory: "Sunscreens",
    price: 18.0,
    rating: 4.8,
    reviews: 2340,
    image: "/images/type-sunscreen.png",
    isBestSeller: true,
    description: "Ultra-lightweight SPF50+ PA+++ sunscreen infused with aloe vera. Non-greasy, no white cast — perfect for daily wear under makeup.",
  },
  {
    id: "boj-sun-2",
    name: "Relief Sun: Rice + Probiotics SPF50+",
    brand: "Beauty of Joseon",
    category: "Skincare",
    subcategory: "Sunscreens",
    price: 19.0,
    rating: 4.9,
    reviews: 6200,
    image: "/images/type-sunscreen.png",
    isBestSeller: true,
    isNew: true,
    description: "K-beauty's #1 bestselling sunscreen. Rice extract + probiotics leave skin glowing with zero white cast. SPF50+ PA++++",
  },

  // ── JOHNSON'S SKINCARE (NEW) ──────────────────────────────────────────────
  {
    id: "johnsons-1",
    name: "Vita-Rich Brightening Body Lotion",
    brand: "Johnson's",
    category: "Skincare",
    subcategory: "Body Care",
    price: 8.0,
    rating: 4.5,
    reviews: 1890,
    image: "/images/type-body-lotion.png",
    isBestSeller: true,
    description: "Enriched with Vitamin C and papaya extract, this brightening body lotion evens skin tone and leaves skin visibly radiant and intensely moisturised.",
  },
  {
    id: "johnsons-2",
    name: "Fresh Hydration Water Cream Face Moisturizer",
    brand: "Johnson's",
    category: "Skincare",
    subcategory: "Moisturizers",
    price: 10.0,
    rating: 4.4,
    reviews: 1120,
    image: "/images/type-face-cream.png",
    isNew: true,
    description: "Lightweight, oil-free water cream moisturiser that provides 24-hour hydration. Absorbs instantly for a fresh, non-greasy feel all day.",
  },
];

export const getBrands = () => {
  return Array.from(new Set(products.map(p => p.brand))).sort();
};

export const getProductsByCategory = (category: "Makeup" | "Skincare") => {
  return products.filter(p => p.category === category);
};

export const getBestSellers = () => {
  return products.filter(p => p.isBestSeller);
};

export const getNewArrivals = () => {
  return products.filter(p => p.isNew);
};

export const getProductsByBrand = (brand: string) => {
  return products.filter(p => p.brand === brand);
};

export const getProductsBySubcategory = (subcategory: string) => {
  return products.filter(p => p.subcategory === subcategory);
};

export const getFeaturedProducts = () => {
  return products.filter(p => p.isBestSeller).slice(0, 8);
};
