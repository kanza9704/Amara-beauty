export interface Product {
  id: string;
  name: string;
  brand: string;
  category: "Makeup" | "Skincare" | "Perfume" | "Body Care";
  subcategory: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  isNew?: boolean;
  isBestSeller?: boolean;
  description?: string;
  howToUse?: string;
  ingredients?: string;
  shades?: string[];
  shadeColors?: Record<string, string>;
  shadeDescriptions?: Record<string, string>;
  images?: string[];
  shadeImages?: Record<string, string[]>;
  tags?: string[];
  vegan?: boolean;
  crueltyFree?: boolean;
  hasSPF?: boolean;
  finish?: "Matte" | "Dewy" | "Natural" | "Satin" | "Luminous" | "Shimmer" | "Glitter";
  coverage?: "Sheer" | "Light" | "Medium" | "Full";
  undertone?: "Warm" | "Cool" | "Neutral" | "Universal";
  skinType?: Array<"Dry" | "Oily" | "Combination" | "Normal" | "Sensitive" | "All Skin Types">;
  skinConcern?: Array<"Acne" | "Dark Spots" | "Aging" | "Hydration" | "Redness" | "Uneven Texture" | "Pores" | "Brightening">;
  keyIngredients?: string[];
}

export const products: Product[] = [
  // ── FENTY BEAUTY ───────────────────────────────────────────────────────────
  {
    id: "fenty-1",
    name: "Pro Filt'r Soft Matte Longwear Foundation",
    brand: "Fenty Beauty",
    category: "Makeup",
    subcategory: "Foundation",
    price: 40.0,
    rating: 4.8,
    reviews: 1245,
    image: "/images/fenty-foundation-330.jpg",
    images: [
      "/images/fenty-foundation-official.jpg",
      "/images/fenty-fdn-swatches-330.jpg",
      "/images/fenty-fdn-330-v2-alt2.png",
      "/images/fenty-foundation-330.jpg",
      "/images/fenty-fdn-swatches-430.jpg",
    ],
    isBestSeller: true,
    coverage: "Full",
    finish: "Matte",
    undertone: "Warm",
    skinType: ["Oily", "Combination"],
    skinConcern: ["Pores", "Acne"],
    description: "Ultra-comfortable, long-wearing formula that gives skin a soft, flat, shine-free finish. Available in 50 inclusive shades — curated here for East African skin tones.",
    shades: ["300","310","320","330","340","370","470"],
    shadeColors: {
      "300": "#C9956C", "310": "#C08558", "320": "#B5735A",
      "330": "#A86040", "340": "#9A5535", "370": "#7C3E28", "470": "#572615",
    },
    shadeDescriptions: {
      "300": "Beige", "310": "Warm Beige", "320": "Tan",
      "330": "Warm Tan", "340": "Deep Tan", "370": "Deep Warm", "470": "Rich Deep",
    },
    shadeImages: {
      "300": ["/images/fenty-foundation-official.jpg","/images/fenty-fdn-swatches-330.jpg","/images/fenty-fdn-330-v2-alt2.png","/images/fenty-fdn-swatches-430.jpg"],
      "310": ["/images/fenty-foundation-310.jpg","/images/fenty-fdn-swatches-330.jpg","/images/fenty-fdn-330-v2-alt2.png","/images/fenty-fdn-swatches-430.jpg"],
      "320": ["/images/fenty-foundation-official.jpg","/images/fenty-fdn-swatches-330.jpg","/images/fenty-fdn-330-v2-alt2.png","/images/fenty-fdn-swatches-430.jpg"],
      "330": ["/images/fenty-foundation-330.jpg","/images/fenty-fdn-swatches-330.jpg","/images/fenty-fdn-330-v2-alt2.png","/images/fenty-fdn-swatches-430.jpg"],
      "340": ["/images/fenty-foundation-official.jpg","/images/fenty-fdn-swatches-330.jpg","/images/fenty-fdn-330-v2-alt2.png","/images/fenty-fdn-swatches-430.jpg"],
      "370": ["/images/fenty-foundation-370.jpg","/images/fenty-fdn-swatches-330.jpg","/images/fenty-fdn-330-v2-alt2.png","/images/fenty-fdn-swatches-430.jpg"],
      "470": ["/images/fenty-foundation-470.jpg","/images/fenty-fdn-swatches-330.jpg","/images/fenty-fdn-330-v2-alt2.png","/images/fenty-fdn-swatches-430.jpg"],
    },
  },
  {
    id: "fenty-2",
    name: "Pro Filt'r Hydrating Longwear Foundation",
    brand: "Fenty Beauty",
    category: "Makeup",
    subcategory: "Foundation",
    price: 40.0,
    rating: 4.7,
    reviews: 980,
    image: "/images/fenty-foundation-official.jpg",
    images: [
      "/images/fenty-foundation-official.jpg",
      "/images/fenty-fdn-swatches-330.jpg",
      "/images/fenty-fdn-330-v2-alt2.png",
      "/images/fenty-foundation-330.jpg",
      "/images/fenty-fdn-swatches-430.jpg",
    ],
    coverage: "Medium",
    finish: "Natural",
    undertone: "Neutral",
    skinType: ["Dry", "Normal"],
    skinConcern: ["Hydration", "Uneven Texture"],
    description: "A hydrating, medium-to-full coverage foundation with a natural, luminous skin finish. Available in 50 inclusive shades — curated here for East African skin tones.",
    shades: ["300","310","320","330","340","370","470"],
    shadeColors: {
      "300": "#C9956C", "310": "#C08558", "320": "#B5735A",
      "330": "#A86040", "340": "#9A5535", "370": "#7C3E28", "470": "#572615",
    },
    shadeDescriptions: {
      "300": "Beige", "310": "Warm Beige", "320": "Tan",
      "330": "Warm Tan", "340": "Deep Tan", "370": "Deep Warm", "470": "Rich Deep",
    },
    shadeImages: {
      "300": ["/images/fenty-foundation-official.jpg","/images/fenty-fdn-swatches-330.jpg","/images/fenty-fdn-330-v2-alt2.png","/images/fenty-fdn-swatches-430.jpg"],
      "310": ["/images/fenty-foundation-310.jpg","/images/fenty-fdn-swatches-330.jpg","/images/fenty-fdn-330-v2-alt2.png","/images/fenty-fdn-swatches-430.jpg"],
      "320": ["/images/fenty-foundation-official.jpg","/images/fenty-fdn-swatches-330.jpg","/images/fenty-fdn-330-v2-alt2.png","/images/fenty-fdn-swatches-430.jpg"],
      "330": ["/images/fenty-foundation-330.jpg","/images/fenty-fdn-swatches-330.jpg","/images/fenty-fdn-330-v2-alt2.png","/images/fenty-fdn-swatches-430.jpg"],
      "340": ["/images/fenty-foundation-official.jpg","/images/fenty-fdn-swatches-330.jpg","/images/fenty-fdn-330-v2-alt2.png","/images/fenty-fdn-swatches-430.jpg"],
      "370": ["/images/fenty-foundation-370.jpg","/images/fenty-fdn-swatches-330.jpg","/images/fenty-fdn-330-v2-alt2.png","/images/fenty-fdn-swatches-430.jpg"],
      "470": ["/images/fenty-foundation-470.jpg","/images/fenty-fdn-swatches-330.jpg","/images/fenty-fdn-330-v2-alt2.png","/images/fenty-fdn-swatches-430.jpg"],
    },
  },
  { id: "fenty-3",  name: "Gloss Bomb Universal Lip Luminizer", brand: "Fenty Beauty", category: "Makeup", subcategory: "Lip Gloss",  price: 21.0, rating: 4.9, reviews: 4200, image: "/images/fenty-gloss-bomb-official.png", isBestSeller: true, description: "The iconic hexagonal Gloss Bomb — a universally flattering, non-sticky formula that plumps and luminizes every lip shade.", shades: ["Fenty Glow","Fu$$y","Hot Cheeks","Glass Slipper","Candy Drip","Hot Chocolit","Lemon Lava","Pearl","Unplugged","Cheeky"] },
  { id: "fenty-4",  name: "Stunna Lip Paint Longwear Fluid Lip Color", brand: "Fenty Beauty", category: "Makeup", subcategory: "Lipstick", price: 29.0, rating: 4.7, reviews: 890,  image: "/images/fenty-stunna-lip.png", description: "Long-wearing, ultra-pigmented liquid lip colour with a smooth, comfortable finish that stays put all day.", shades: ["Uncensored","Uninvited","Unveil","Unbutton","Unlocked","Underdawg","Undefeated","Unmatched"] },
  { id: "fenty-5",  name: "Snap Shadows Mix & Match Eyeshadow Palette", brand: "Fenty Beauty", category: "Makeup", subcategory: "Eyeshadow", price: 36.0, rating: 4.8, reviews: 760, image: "/images/type-eyeshadow.png", isNew: true, description: "Six versatile eyeshadow shades in a click-shut, stackable compact. Matte to shimmer in one swipe." },
  { id: "fenty-6",  name: "Killawatt Freestyle Highlighter", brand: "Fenty Beauty", category: "Makeup", subcategory: "Highlighter", price: 36.0, rating: 4.9, reviews: 2100, image: "/images/type-highlighter.png", isBestSeller: true, description: "A buttery, blendable glow that delivers an otherworldly luminous sheen.", shades: ["Trophy Wife","Lightning Dust","Moscow Mule"] },
  { id: "fenty-7",  name: "Pro Filt'r Instant Retouch Primer", brand: "Fenty Beauty", category: "Makeup", subcategory: "Primer", price: 32.0, rating: 4.7, reviews: 1050, image: "/images/type-primer.png", description: "Silicone-free primer that minimises the look of pores and evens skin texture." },
  { id: "fenty-8",  name: "Match Stix Matte Skinstick", brand: "Fenty Beauty", category: "Makeup", subcategory: "Concealer", price: 28.0, rating: 4.6, reviews: 680,  image: "/images/fenty-match-stix-official.jpg", description: "Creamy, blendable stick concealer in a magnetic closure for on-the-go touch-ups.", shades: ["Vanilla","Almond","Truffle","Mahogany"] },
  { id: "fenty-9",  name: "Cheeks Out Freestyle Cream Blush", brand: "Fenty Beauty", category: "Makeup", subcategory: "Blush", price: 26.0, rating: 4.8, reviews: 520, image: "/images/type-blush.png", isNew: true, description: "Buildable, blendable cream blush for a natural flush of colour.", shades: ["Crushcrush Clementine","Daiquiri Dip","Strawberry Drip"] },
  { id: "fenty-10", name: "Sun Stalkr Instant Warmth Bronzer", brand: "Fenty Beauty", category: "Makeup", subcategory: "Bronzer", price: 36.0, rating: 4.7, reviews: 430, image: "/images/type-bronzer.png", description: "Pigment-rich powder bronzer gives a sun-kissed glow.", shades: ["Bajan Gyal","Hot Bikini","Private Island"] },
  { id: "fenty-11", name: "Invisimatte Blotting Paper", brand: "Fenty Beauty", category: "Makeup", subcategory: "Powder", price: 16.0, rating: 4.6, reviews: 890, image: "/images/fenty-eaze-texture.png", description: "Individually wrapped, biodegradable blotting papers that instantly matte shine." },
  { id: "fenty-12", name: "Pro Filt'r Setting Powder", brand: "Fenty Beauty", category: "Makeup", subcategory: "Powder", price: 34.0, rating: 4.8, reviews: 1500, image: "/images/product-1.png", isBestSeller: true, description: "Weightless, long-lasting setting powder for a seamlessly smooth look.", shades: ["Banana","Hazelnut","Butter","Ebony"] },

  // ── HUDA BEAUTY ────────────────────────────────────────────────────────────
  { id: "huda-1",  name: "#FauxFilter Luminous Matte Foundation", brand: "Huda Beauty", category: "Makeup", subcategory: "Foundation", price: 44.0, rating: 4.6, reviews: 870,  image: "/images/huda-fauxfilter-official.jpg", isBestSeller: true, description: "Full-coverage, luminous matte foundation in a signature black-to-clear ombre rectangular tube. Buildable, all-day wear for every skin tone.", shades: ["Coffee Bean","Cinnamon Bun","Banana Bread","Blondie","300N","310G","320G","330N","400G","420G","100N","110G","120B","130G","500G","510N"] },
  { id: "huda-2",  name: "Easy Bake Loose Baking & Setting Powder", brand: "Huda Beauty", category: "Makeup", subcategory: "Powder", price: 38.0, rating: 4.8, reviews: 1100, image: "/images/huda-easy-bake-official.jpg", isBestSeller: true, description: "Iconic frosted square glass jar filled with finely milled loose powder. Bakes, brightens and sets makeup flawlessly for a weightless, airbrushed look.", shades: ["Banana","Vanilla","Cheesecake","Cinnamon Toast","Hazelnut","Cocoa"] },
  { id: "huda-3",  name: "Empowered Eyeshadow Palette", brand: "Huda Beauty", category: "Makeup", subcategory: "Eyeshadow", price: 67.0, rating: 4.9, reviews: 450,  image: "/images/product-2.png", isNew: true, description: "18 ultra-pigmented mattes and shimmers in warm neutrals, rich berries and bold metallics for limitless eye looks." },
  { id: "huda-4",  name: "#FauxFilter Luminous Matte Concealer", brand: "Huda Beauty", category: "Makeup", subcategory: "Concealer", price: 31.0, rating: 4.5, reviews: 670,  image: "/images/huda-concealer-tube.png", description: "Full-coverage concealer in the iconic slim rectangular tube. Luminous matte finish that won't crease — available in warm, cool and neutral undertones.", shades: ["Coffee Bean","Cinnamon Bun","Banana Bread","Blondie","100N","110G","120W","130G","200N","210G","220W","300N","310G","400G","410N","420G"] },
  { id: "huda-5",  name: "GloWish Multidew Skin Tint", brand: "Huda Beauty", category: "Makeup", subcategory: "Foundation", tags: ["Skincare meets Makeup"], price: 38.0, rating: 4.7, reviews: 530, image: "/images/type-foundation.png", isNew: true, description: "A skin-loving hybrid between a nourishing moisturiser and a tinted foundation. SPF 30 protection, niacinamide, and hyaluronic acid work as your skincare while the buildable coverage creates a dewy, glass-skin makeup finish.", shades: ["1 Fair","2 Light","3 Medium Light","4 Medium","5 Tan","6 Deep","7 Rich"] },
  { id: "huda-6",  name: "Lip Contour 2.0 Longwear Lip Liner", brand: "Huda Beauty", category: "Makeup", subcategory: "Lip Liner",  price: 22.0, rating: 4.8, reviews: 940, image: "/images/type-lipliner.png", description: "Super-precise, longwear lip liner with a creamy, budge-proof formula. Defines, contours and fills lips.", shades: ["Trendy","Icon","Famous","Caramel","Dolce Vita","Staple","Muse","Bombshell"] },
  { id: "huda-7",  name: "Obsessions Eyeshadow Palette", brand: "Huda Beauty", category: "Makeup", subcategory: "Eyeshadow", price: 27.0, rating: 4.9, reviews: 2200, image: "/images/product-3.png", isBestSeller: true, description: "Nine ultra-blendable shades — 5 velvety mattes and 4 high-sparkle glitters — curated for everyday and evening looks.", shades: ["Nude","Bronze","Warm Brown","Mauve","Desert Dusk","Smoky Obsession"] },
  { id: "huda-8",  name: "Overachiever Mascara", brand: "Huda Beauty", category: "Makeup", subcategory: "Mascara", price: 28.0, rating: 4.6, reviews: 710, image: "/images/type-mascara.png", description: "The 5-in-1 mascara that volumises, lengthens, lifts, defines and conditions lashes for bold, wide-awake eyes." },
  { id: "huda-9",  name: "Rose Gold Remastered Palette", brand: "Huda Beauty", category: "Makeup", subcategory: "Eyeshadow", price: 65.0, rating: 4.9, reviews: 3100, image: "/images/product-4.png", isBestSeller: true, description: "The iconic Rose Gold palette remastered with 18 shades of warm rose golds, champagnes, rich mattes and sparkling shimmers." },
  { id: "huda-10", name: "Tantour Contour & Bronzer Cream", brand: "Huda Beauty", category: "Makeup", subcategory: "Bronzer", price: 29.0, rating: 4.7, reviews: 1200, image: "/images/product-9.png", description: "Cream contour and bronzer hybrid that blends seamlessly for natural-looking sculpted definition.", shades: ["Fair","Light","Medium","Tan","Rich","Deep"] },
  { id: "huda-11", name: "Silk Balm Plumping Blush", brand: "Huda Beauty", category: "Makeup", subcategory: "Blush", price: 32.0, rating: 4.5, reviews: 380, image: "/images/huda-blush-filter.png", isNew: true, description: "Blurring powder blush with hyaluronic acid that plumps, hydrates and adds a healthy flush of colour.", shades: ["Pinky Brown","Dusty Rose","Peachy","Berry Glam","Mocha Rose"] },
  { id: "huda-12", name: "Glowish Skin Tint SPF 40", brand: "Huda Beauty", category: "Makeup", subcategory: "Foundation", price: 36.0, rating: 4.7, reviews: 620, image: "/images/huda-fauxfilter-tube.png", description: "Ultra-lightweight skin tint with SPF 40 for a skin-like, dewy, glass-skin finish." },

  // ── COSRX ─────────────────────────────────────────────────────────────────
  { id: "cosrx-1", name: "Advanced Snail 96 Mucin Power Essence", brand: "COSRX", category: "Skincare", subcategory: "Essences",     price: 25.0, rating: 4.9, reviews: 3200, image: "/images/cosrx-snail-96-packshot.jpg", isBestSeller: true, crueltyFree: true, vegan: false, skinType: ["Dry","Sensitive","All Skin Types"], skinConcern: ["Hydration","Redness","Uneven Texture"], keyIngredients: ["Snail Mucin","Ceramides"], description: "96% snail secretion filtrate essence that intensely hydrates, soothes and repairs the skin barrier overnight." },
  { id: "cosrx-2", name: "AHA/BHA Clarifying Treatment Toner",   brand: "COSRX", category: "Skincare", subcategory: "Toners",       price: 20.0, rating: 4.7, reviews: 1540, image: "/images/cosrx-aha-bha-toner-official.jpg", crueltyFree: true, vegan: true, skinType: ["Oily","Combination"], skinConcern: ["Acne","Pores","Uneven Texture"], keyIngredients: ["AHA/BHA","Niacinamide"], description: "Gentle exfoliating toner with AHA & BHA acids to visibly refine pores and brighten dull skin." },
  { id: "cosrx-3", name: "Low pH Good Morning Gel Cleanser",     brand: "COSRX", category: "Skincare", subcategory: "Cleansers",    price: 14.0, rating: 4.9, reviews: 4500, image: "/images/cosrx-cleanser-official.jpg", isBestSeller: true, crueltyFree: true, vegan: true, skinType: ["Oily","Combination","Sensitive"], skinConcern: ["Acne","Pores"], keyIngredients: ["Centella"], description: "Mild, low-pH gel cleanser with tea tree oil that removes impurities without stripping the skin's natural moisture." },
  { id: "cosrx-4", name: "Advanced Snail 92 All In One Cream",   brand: "COSRX", category: "Skincare", subcategory: "Moisturizers", price: 22.0, rating: 4.8, reviews: 2800, image: "/images/cosrx-snail-cream-official.png", isBestSeller: true, crueltyFree: true, vegan: false, skinType: ["Dry","Sensitive","All Skin Types"], skinConcern: ["Hydration","Redness","Acne"], keyIngredients: ["Snail Mucin","Ceramides"], description: "92% snail secretion filtrate in a lightweight, soothing all-in-one cream that repairs and deeply moisturises skin." },
  { id: "cosrx-5", name: "The Niacinamide 15 Serum",             brand: "COSRX", category: "Skincare", subcategory: "Serums",       price: 24.0, rating: 4.7, reviews: 920,  image: "/images/cosrx-snail-texture.jpg", isNew: true, crueltyFree: true, vegan: true, skinType: ["Oily","Combination","Normal"], skinConcern: ["Pores","Dark Spots","Brightening"], keyIngredients: ["Niacinamide"], description: "15% niacinamide serum that visibly minimises pores, controls excess sebum and brightens uneven skin tone." },
  { id: "cosrx-6", name: "Full Fit Propolis Synergy Toner",      brand: "COSRX", category: "Skincare", subcategory: "Toners",       price: 28.0, rating: 4.6, reviews: 760,  image: "/images/cosrx-propolis-toner-v2-official.jpg", crueltyFree: true, vegan: false, skinType: ["Dry","Sensitive","Normal"], skinConcern: ["Hydration","Brightening"], keyIngredients: ["Propolis","Ceramides"], description: "72.6% black propolis extract toner that deeply nourishes, protects and adds a radiant glow." },
  { id: "cosrx-7", name: "Aloe Soothing Sun Cream SPF50+",       brand: "COSRX", category: "Skincare", subcategory: "Sunscreens",   price: 18.0, rating: 4.7, reviews: 1200, image: "/images/cosrx-propolis-toner-official.jpg", crueltyFree: true, vegan: true, hasSPF: true, skinType: ["Sensitive","All Skin Types"], skinConcern: ["Redness","Hydration"], keyIngredients: ["Centella"], description: "Lightweight SPF50+ PA+++ sun cream with aloe vera leaf extract for soothing, non-greasy UV protection — perfect under makeup." },
  { id: "cosrx-8", name: "Pure Fit Cica Cleanser",               brand: "COSRX", category: "Skincare", subcategory: "Cleansers",    price: 16.0, rating: 4.8, reviews: 1100, image: "/images/cosrx-snail-essence-official.jpg", isNew: true, crueltyFree: true, vegan: true, skinType: ["Sensitive","Dry"], skinConcern: ["Redness","Acne"], keyIngredients: ["Centella"], description: "Centella asiatica gel cleanser that calms redness, nourishes and soothes sensitive and acne-prone skin." },

  // ── BEAUTY OF JOSEON ───────────────────────────────────────────────────────
  { id: "boj-1", name: "Relief Sun: Rice + Probiotics SPF50+",   brand: "Beauty of Joseon", category: "Skincare", subcategory: "Sunscreens",   price: 19.0, rating: 4.9, reviews: 5100, image: "/images/boj-relief-sun-official.png",   isBestSeller: true, crueltyFree: true, vegan: true, hasSPF: true, skinType: ["All Skin Types","Sensitive"], skinConcern: ["Dark Spots","Hydration","Brightening"], keyIngredients: ["Niacinamide","Ceramides"], description: "K-beauty's #1 bestselling sun cream. Rice extract and probiotics leave skin glowing with zero white cast. SPF50+ PA++++" },
  { id: "boj-2", name: "Dynasty Cream",                          brand: "Beauty of Joseon", category: "Skincare", subcategory: "Moisturizers", price: 24.0, rating: 4.6, reviews: 530,  image: "/images/boj-cream-bottle.png",         crueltyFree: true, vegan: false, skinType: ["Dry","Normal"], skinConcern: ["Hydration","Aging"], keyIngredients: ["Ceramides","Peptides"], description: "Rich traditional Korean herbal moisturiser infused with oriental herbs to deeply nourish, soothe and restore radiance." },
  { id: "boj-3", name: "Glow Serum: Propolis + Niacinamide",    brand: "Beauty of Joseon", category: "Skincare", subcategory: "Serums",       price: 21.0, rating: 4.8, reviews: 1800, image: "/images/boj-glow-serum-official.jpg",   isBestSeller: true, crueltyFree: true, vegan: false, skinType: ["All Skin Types"], skinConcern: ["Dark Spots","Brightening","Hydration"], keyIngredients: ["Propolis","Niacinamide"], description: "63% black propolis extract and 2% niacinamide serum for a visibly radiant, even-toned, and deeply moisturised complexion." },
  { id: "boj-4", name: "Revive Eye Serum: Ginseng + Retinal",   brand: "Beauty of Joseon", category: "Skincare", subcategory: "Serums",       price: 22.0, rating: 4.7, reviews: 820,  image: "/images/boj-relief-sun.png",           isNew: true, crueltyFree: true, vegan: false, skinType: ["Normal","Combination","Dry"], skinConcern: ["Aging","Dark Spots","Pores"], keyIngredients: ["Retinol","Peptides"], description: "Targeted eye serum with 0.05% retinal and red ginseng to visibly reduce fine lines, puffiness and dark circles." },
  { id: "boj-5", name: "Calming Serum: Heartleaf + Panthenol",  brand: "Beauty of Joseon", category: "Skincare", subcategory: "Serums",       price: 19.0, rating: 4.7, reviews: 940,  image: "/images/anua-serum-official.jpg",      crueltyFree: true, vegan: true, skinType: ["Sensitive","Dry","All Skin Types"], skinConcern: ["Redness","Acne","Hydration"], keyIngredients: ["Centella","Hyaluronic Acid"], description: "80% heartleaf extract serum that intensely calms redness, strengthens the skin barrier and soothes irritation." },
  { id: "boj-6", name: "Moist & Firm Toner",                    brand: "Beauty of Joseon", category: "Skincare", subcategory: "Toners",       price: 18.0, rating: 4.6, reviews: 430,  image: "/images/cosrx-aha-bha-toner-official.jpg", crueltyFree: true, vegan: false, skinType: ["Dry","Normal"], skinConcern: ["Hydration","Aging"], keyIngredients: ["Hyaluronic Acid","Peptides"], description: "Firming toner with peach extract and hydrolysed collagen that hydrates, plumps and tightens skin texture." },
  { id: "boj-7", name: "Green Plum Refreshing Toner",           brand: "Beauty of Joseon", category: "Skincare", subcategory: "Toners",       price: 16.0, rating: 4.8, reviews: 1100, image: "/images/cosrx-propolis-toner-official.jpg", crueltyFree: true, vegan: true, skinType: ["Oily","Combination"], skinConcern: ["Pores","Acne","Brightening"], keyIngredients: ["Centella"], description: "Refreshing toner with green plum extract that balances pH, tightens pores and adds a dewy, healthy glow." },
  { id: "boj-8", name: "Radiance Cleansing Balm",               brand: "Beauty of Joseon", category: "Skincare", subcategory: "Cleansers",    price: 20.0, rating: 4.7, reviews: 680,  image: "/images/aestura-cream.png",            isNew: true, crueltyFree: true, vegan: false, skinType: ["All Skin Types"], skinConcern: ["Brightening","Dark Spots"], keyIngredients: ["Niacinamide"], description: "Melt-away cleansing balm with rice water that dissolves all makeup and impurities while visibly brightening skin." },

  // ── CHARLOTTE TILBURY ──────────────────────────────────────────────────────
  { id: "ct-1", name: "Hollywood Flawless Filter",              brand: "Charlotte Tilbury", category: "Makeup",   subcategory: "Primer",        tags: ["Skincare meets Makeup"],  price: 49.0,  rating: 4.8, reviews: 1800, image: "/images/ct-hollywood-flawless-filter.jpg",   isBestSeller: true, description: "A complexion-perfecting, light-reflecting liquid filter that blurs, brightens and perfects. Loaded with skin-loving hyaluronic acid and vitamin C, it works as both a glowing skincare base and a luminous makeup finish.", shades: ["1","2","3","4","5","6"] },
  { id: "ct-2", name: "Pillow Talk Lipstick",                   brand: "Charlotte Tilbury", category: "Makeup",   subcategory: "Lipstick",      price: 38.0,  rating: 4.9, reviews: 5200, image: "/images/ct-pillow-talk-official.jpg",        isBestSeller: true, description: "The iconic cult-favourite pinky-nude lipstick. Charlotte's most universally flattering shade." },
  { id: "ct-3", name: "Airbrush Flawless Foundation",           brand: "Charlotte Tilbury", category: "Makeup",   subcategory: "Foundation",    price: 52.0,  rating: 4.7, reviews: 1300, image: "/images/product-8.png", description: "Longwear foundation for a natural, skin-perfecting airbrushed look with SPF 15." },
  { id: "ct-4", name: "Magic Cream Moisturiser",                brand: "Charlotte Tilbury", category: "Skincare", subcategory: "Moisturizers",  price: 105.0, rating: 4.8, reviews: 2100, image: "/images/fenty-foundation-bottle.png", description: "The iconic magic moisturiser used backstage at 400+ fashion shows. Plumps and perfects skin." },
  { id: "ct-5", name: "Airbrush Flawless Finish Setting Spray", brand: "Charlotte Tilbury", category: "Makeup",   subcategory: "Setting Spray", price: 38.0,  rating: 4.8, reviews: 2850, image: "/images/ct-airbrush-setting-spray.png",      isBestSeller: true, description: "The iconic setting spray that locks makeup in place for up to 24 hours. Micro-fine mist blurs pores, sets foundation, and gives skin a soft-focus, lit-from-within finish. Beloved by makeup artists worldwide." },

  // ── ANASTASIA BEVERLY HILLS ────────────────────────────────────────────────
  { id: "abh-1", name: "Brow Freeze Styling Wax",     brand: "Anastasia Beverly Hills", category: "Makeup", subcategory: "Brow",      price: 23.0, rating: 4.6, reviews: 950,  image: "/images/abh-dipbrow-official.jpg",   description: "Clear, buildable wax that tames and sculpts brows into sleek laminated styles." },
  { id: "abh-2", name: "Dipbrow Pomade",              brand: "Anastasia Beverly Hills", category: "Makeup", subcategory: "Brow",      price: 23.0, rating: 4.9, reviews: 3400, image: "/images/abh-dipbrow-official.jpg",   isBestSeller: true, description: "The original waterproof, smudge-proof brow pomade. Define, shape and fill in one step.", shades: ["Ebony","Dark Brown","Medium Brown","Blonde"] },
  { id: "abh-3", name: "Luminous Foundation",         brand: "Anastasia Beverly Hills", category: "Makeup", subcategory: "Foundation", price: 42.0, rating: 4.6, reviews: 780,  image: "/images/product-6.png", description: "Buildable, longwear liquid foundation with a luminous, natural skin finish." },
  { id: "abh-4", name: "Norvina Pro Pigment Palette", brand: "Anastasia Beverly Hills", category: "Makeup", subcategory: "Eyeshadow", price: 55.0, rating: 4.9, reviews: 1100, image: "/images/product-7.png", isNew: true, description: "19 bold, ultra-pigmented shades inspired by the Norvina editorial collection." },

  // ── CONCEALER & CONTOUR ────────────────────────────────────────────────────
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
    description: "Full-coverage liquid concealer in the iconic slim rectangular tube. Luminous matte finish that won't crease — available in Somali-friendly warm undertones.",
    shades: ["Coffee Bean","Cinnamon Bun","Banana Bread","Blondie","100N","110G","120W","130G","200N","210G","220W","300N","310G","400G","410N","420G"],
  },

  // ── SETTING & BANANA POWDER ────────────────────────────────────────────────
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
    description: "Talc-free pressed baking powder in the iconic frosted square jar. Blurs pores, controls oil and sets makeup flawlessly for up to 16 hours.",
    shades: ["Banana","Vanilla","Cheesecake","Cinnamon Toast","Hazelnut","Cocoa"],
  },

  // ── LASHES ────────────────────────────────────────────────────────────────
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

  // ── SETTING SPRAYS ────────────────────────────────────────────────────────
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

  // ── LIQUID EYESHADOW ──────────────────────────────────────────────────────
  {
    id: "bh-liquid-shadow-1",
    name: "Liquid Eyeshadow – Ghost Pepper",
    brand: "BH Cosmetics",
    category: "Makeup",
    subcategory: "Eyeshadow",
    price: 12.0,
    rating: 4.5,
    reviews: 430,
    image: "/images/product-bh-liquid-eyeshadow.png",
    isNew: true,
    description: "A high-pigment, long-wear liquid eyeshadow that glides on like butter and dries to an intense metallic or glitter finish.",
    shades: ["Ghost Pepper","Cayenne","Habanero","Sriracha","Paprika"],
  },

  // ── NEW HUDA BEAUTY ADDITIONS ─────────────────────────────────────────────
  {
    id: "huda-13",
    name: "Easy Bake Baby Bake Loose Setting Powder (Mini)",
    brand: "Huda Beauty",
    category: "Makeup",
    subcategory: "Powder",
    price: 22.0,
    rating: 4.8,
    reviews: 620,
    image: "/images/huda-easy-bake-jar.png",
    isNew: true,
    description: "The iconic frosted square jar in a travel-friendly mini size. Finely milled loose powder sets makeup, bakes under eyes and blurs pores on the go.",
    shades: ["Banana","Vanilla","Cheesecake","Hazelnut"],
  },
  {
    id: "huda-14",
    name: "Easy Bake Pressed & Baked Setting Powder",
    brand: "Huda Beauty",
    category: "Makeup",
    subcategory: "Powder",
    price: 40.0,
    rating: 4.9,
    reviews: 1450,
    image: "/images/huda-easy-bake-official.jpg",
    isBestSeller: true,
    description: "The pressed compact version of the cult-favourite Easy Bake powder. Talc-free, ultra-fine formula bakes and sets makeup for a weightless, airbrushed finish.",
    shades: ["Banana","Vanilla","Cheesecake","Cinnamon Toast","Hazelnut","Cocoa"],
  },
  {
    id: "huda-15",
    name: "Easy Blur Silicone-Free Smoothing Face Primer",
    brand: "Huda Beauty",
    category: "Makeup",
    subcategory: "Primer",
    price: 35.0,
    rating: 4.7,
    reviews: 870,
    image: "/images/huda-easy-blur.png",
    isNew: true,
    description: "A silicone-free smoothing primer that blurs pores, refines texture and extends makeup wear — without clogging pores or causing breakouts.",
  },
  {
    id: "huda-16",
    name: "Blush Filter Liquid Blush",
    brand: "Huda Beauty",
    category: "Makeup",
    subcategory: "Blush",
    price: 30.0,
    rating: 4.8,
    reviews: 1230,
    image: "/images/huda-blush-filter.png",
    isNew: true,
    description: "A buildable liquid blush with a doe-foot applicator that blends seamlessly into skin for a natural, lit-from-within flush of colour.",
    shades: ["Vixen","Bombshell","Fantasy","Muse","Minx","Icon"],
  },

  // ── NEW FENTY BEAUTY ADDITIONS ────────────────────────────────────────────
  {
    id: "fenty-13",
    name: "Eaze Drop'Lit - Glow Enhancer",
    brand: "Fenty Beauty",
    category: "Makeup",
    subcategory: "Highlighter",
    tags: ["Skincare meets Makeup", "Face", "Glow"],
    price: 32.0,
    rating: 4.2,
    reviews: 41,
    image: "/images/fenty-eaze-droplit-official.jpg",
    images: [
      "/images/fenty-eaze-box.jpg",
      "/images/fenty-eaze-model.jpg",
      "/images/fenty-eaze-angled.jpg",
      "/images/fenty-eaze-droplit-2.jpg",
    ],
    isNew: true,
    description: "A skin-enhancing, buildable luminizer that gives skin an instant lit-from-within glow. This lightweight liquid formula can be worn alone for a sheer, natural-looking radiance, mixed into your moisturiser as a glowing skin treatment, blended with foundation for an all-over luminous finish, or dabbed onto cheekbones and the bridge of the nose as a highlight.",
    howToUse: "Apply 1–2 drops to fingertips and blend onto cleansed skin before or after moisturiser for an all-over glow. To highlight, dab directly onto cheekbones, brow bone, and the bridge of the nose. Mix into foundation for a seamless, lit-from-within finish.",
    ingredients: "Water, Glycerin, Dimethicone, Propanediol, Silica, Niacinamide, Mica, PEG-10 Dimethicone, Lauryl PEG-9 Polydimethylsiloxyethyl Dimethicone, Sodium Chloride, Phenoxyethanol, Titanium Dioxide (CI 77891), Iron Oxides (CI 77491, CI 77492, CI 77499).",
    shades: ["Pink Pearl","Taffy Topaz","Honey Citrine","Bronze Jasper"],
    shadeColors: {
      "Pink Pearl": "#F5D8D8", "Taffy Topaz": "#C48B72",
      "Honey Citrine": "#D6A764", "Bronze Jasper": "#8A5A3C",
    },
    shadeDescriptions: {
      "Pink Pearl": "cool luminous pearl", "Taffy Topaz": "soft rosy bronze",
      "Honey Citrine": "warm golden glow", "Bronze Jasper": "deep bronze glow",
    },
  },
  {
    id: "fenty-14",
    name: "Match Stix Shimmer Skinstick",
    brand: "Fenty Beauty",
    category: "Makeup",
    subcategory: "Highlighter",
    price: 28.0,
    rating: 4.7,
    reviews: 730,
    image: "/images/fenty-match-stix-official.jpg",
    description: "A creamy shimmer stick with a magnetic closure that highlights and illuminates skin with a buildable, blinding glow. Swipe, blend and layer.",
    shades: ["Starstruck","Sinamon","Blonde","Freckle Toss","Chestnut"],
  },

  // ── ANUA ──────────────────────────────────────────────────────────────────
  {
    id: "anua-1",
    name: "Azelaic Acid 10 Hyaluron Redness Soothing Serum",
    brand: "Anua",
    category: "Skincare",
    subcategory: "Serums",
    price: 28.0,
    rating: 4.8,
    reviews: 1840,
    image: "/images/anua-serum-official.jpg",
    isBestSeller: true,
    crueltyFree: true,
    vegan: true,
    skinType: ["Sensitive", "Oily", "Combination"],
    skinConcern: ["Redness", "Acne", "Pores", "Uneven Texture"],
    keyIngredients: ["AHA/BHA", "Hyaluronic Acid", "Niacinamide"],
    description: "10% azelaic acid combined with hyaluronic acid to reduce redness, calm inflammation and visibly even skin tone — ideal for acne-prone and sensitive skin.",
  },
  {
    id: "anua-2",
    name: "PDRN Hyaluronic Acid 100 Moisture Cream",
    brand: "Anua",
    category: "Skincare",
    subcategory: "Moisturizers",
    price: 35.0,
    rating: 4.9,
    reviews: 1120,
    image: "/images/anua-cream.png",
    isNew: true,
    crueltyFree: true,
    vegan: true,
    skinType: ["Dry", "Sensitive", "All Skin Types"],
    skinConcern: ["Hydration", "Aging", "Redness"],
    keyIngredients: ["Hyaluronic Acid", "Peptides", "Ceramides"],
    description: "Salmon PDRN and 100% pure hyaluronic acid moisture cream that deeply plumps, repairs and restores skin's barrier for a bouncy, glass-skin finish.",
  },

  // ── AESTURA ───────────────────────────────────────────────────────────────
  {
    id: "aestura-1",
    name: "Atobarrier365 Cream",
    brand: "Aestura",
    category: "Skincare",
    subcategory: "Moisturizers",
    price: 29.0,
    rating: 4.9,
    reviews: 2340,
    image: "/images/aestura-cream-official.png",
    isBestSeller: true,
    crueltyFree: true,
    vegan: false,
    skinType: ["Dry", "Sensitive", "All Skin Types"],
    skinConcern: ["Hydration", "Redness", "Aging"],
    keyIngredients: ["Ceramides", "Hyaluronic Acid", "Peptides"],
    description: "Korea's #1 dermatologist-recommended barrier cream. Ceramide-rich formula that repairs the skin barrier, locks in moisture and calms sensitive, dry skin all day.",
  },
  {
    id: "aestura-2",
    name: "Atobarrier365 Cream Mist",
    brand: "Aestura",
    category: "Skincare",
    subcategory: "Toners",
    price: 22.0,
    rating: 4.7,
    reviews: 980,
    image: "/images/aestura-mist.png",
    isNew: true,
    crueltyFree: true,
    vegan: false,
    skinType: ["Dry", "Sensitive"],
    skinConcern: ["Hydration", "Redness"],
    keyIngredients: ["Ceramides", "Hyaluronic Acid"],
    description: "A fine mist version of the beloved Atobarrier365 Cream. Ceramides and panthenol in a refreshing spray for instant hydration and barrier support throughout the day.",
  },

  // ── BIODANCE ──────────────────────────────────────────────────────────────
  {
    id: "biodance-1",
    name: "Bio-Collagen Real Deep Mask – Rejuvenating Caviar PDRN",
    brand: "Biodance",
    category: "Skincare",
    subcategory: "Sheet Masks",
    price: 6.0,
    rating: 4.9,
    reviews: 5400,
    image: "/images/biodance-mask-official.jpg",
    isBestSeller: true,
    crueltyFree: true,
    vegan: false,
    skinType: ["All Skin Types"],
    skinConcern: ["Aging", "Hydration", "Uneven Texture"],
    keyIngredients: ["Peptides", "Hyaluronic Acid"],
    description: "The viral bio-collagen film mask that melts into skin as it dries. Caviar extract and PDRN visibly firm, plump and rejuvenate — wear it for 4 hours or overnight.",
  },

  // ── SKINCARE MEETS MAKEUP ─────────────────────────────────────────────────
  {
    id: "skm-1",
    name: "True Skin Serum Foundation",
    brand: "ILIA Beauty",
    category: "Makeup",
    subcategory: "Foundation",
    tags: ["Skincare meets Makeup"],
    price: 68.0,
    rating: 4.8,
    reviews: 1420,
    image: "/images/ilia-foundation-official.jpg",
    isBestSeller: true,
    description: "Part serum, part foundation — a revolutionary hybrid that nourishes skin with hyaluronic acid and aloe vera while providing buildable, skin-like coverage. Dermatologist-tested and clean formulated, it leaves skin visibly healthier over time.",
    shades: ["SF1 Ultra Light","SF2 Porcelain","SF3 Silk","SF4 Cream","SF5 Birch","SF6 Ecru","SF7 Dune","SF8 Mocha","SF9 Espresso"],
  },
  {
    id: "skm-2",
    name: "Halo Glow Liquid Filter",
    brand: "e.l.f. Cosmetics",
    category: "Makeup",
    subcategory: "Primer",
    tags: ["Skincare meets Makeup"],
    price: 14.0,
    rating: 4.7,
    reviews: 3280,
    isNew: true,
    image: "/images/fenty-eaze-drop.png",
    description: "A glow-boosting liquid filter powered by hyaluronic acid, niacinamide, and peptides. Wear alone for a glass-skin radiance or mix with moisturiser and foundation for skin that's impossibly dewy and lit from within.",
    shades: ["Champagne","Blush","Bronze","Gold","Rose Gold","Lavender","Deep Mocha"],
  },
  {
    id: "skm-3",
    name: "Luminous Moisturizing Tinted Foundation",
    brand: "NARS",
    category: "Makeup",
    subcategory: "Foundation",
    tags: ["Skincare meets Makeup"],
    price: 49.0,
    rating: 4.6,
    reviews: 890,
    image: "/images/fenty-fdn-330-alt4.jpg",
    description: "A weightless, skin-infusing foundation enriched with ceramides, vitamin E and antioxidants that conditions and nourishes skin. Delivers radiant, medium coverage that looks and feels like your skin — but better.",
    shades: ["Syracuse","Gobi","Barcelona","Cadiz","Macao","Deauville","New Orleans","Saida","Marquises"],
  },

  // ── RARE BEAUTY ───────────────────────────────────────────────────────────
  {
    id: "rare-1",
    name: "Soft Pinch Liquid Blush",
    brand: "Rare Beauty",
    category: "Makeup",
    subcategory: "Blush",
    price: 22.0,
    rating: 4.9,
    reviews: 8400,
    image: "/images/rare-beauty-soft-pinch-blush.jpg",
    images: [
      "/images/rare-beauty-soft-pinch-blush-2.jpg",
      "/images/rare-beauty-blush-swatch.jpg",
    ],
    isBestSeller: true,
    isNew: false,
    description: "Selena Gomez's cult-favourite liquid blush that delivers a buildable, natural-looking flush with just one drop. The weightless, long-wearing formula blends seamlessly into skin for a dewy, lit-from-within finish that lasts all day.",
    howToUse: "Tap 1–2 dots onto the apples of cheeks and blend upward with fingertips or a brush. Build up for a more intense flush. A little goes a long way.",
    shades: ["Joy","Hope","Bliss","Encourage","Gratitude","Serenity","Elate"],
    shadeColors: {
      "Joy": "#E8A0A0", "Hope": "#D4607A", "Bliss": "#C97B8A",
      "Encourage": "#C66060", "Gratitude": "#B85C5C",
      "Serenity": "#8C6E9A", "Elate": "#A0606E",
    },
  },
  {
    id: "rare-2",
    name: "Positive Light Tinted Moisturizer SPF 20",
    brand: "Rare Beauty",
    category: "Makeup",
    subcategory: "Foundation",
    tags: ["Skincare meets Makeup"],
    price: 29.0,
    rating: 4.7,
    reviews: 3200,
    image: "/images/rare-beauty-soft-pinch-blush-2.jpg",
    isNew: true,
    description: "A skin-loving tinted moisturizer with SPF 20 that hydrates, nourishes and evens skin tone. Buildable, breathable coverage with a luminous finish — feels like skincare, looks like makeup.",
    shades: ["10W","20N","30W","40N","50W","60N","70W","80N"],
  },

  // ── JOHNSON'S SKINCARE ────────────────────────────────────────────────────
  {
    id: "johnsons-1",
    name: "Vita-Rich Brightening Body Lotion",
    brand: "Johnson's",
    category: "Skincare",
    subcategory: "Body Care",
    price: 8.0,
    rating: 4.5,
    reviews: 1890,
    image: "/images/johnsons-lotion.png",
    isBestSeller: true,
    description: "Enriched with Vitamin C and papaya extract, this daily brightening body lotion evens skin tone and leaves skin visibly radiant and intensely moisturised.",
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
    image: "/images/johnsons-face-cream.png",
    isNew: true,
    description: "Lightweight, oil-free water cream moisturiser that provides 24-hour hydration. Absorbs instantly for a fresh, non-greasy feel all day.",
  },

  // ── PERFUME — FRUITY ─────────────────────────────────────────────────────
  {
    id: "perf-1",
    name: "Miss Dior Eau de Parfum",
    brand: "Dior",
    category: "Perfume",
    subcategory: "Fruity",
    price: 120.0,
    rating: 4.9,
    reviews: 3200,
    image: "/images/miss-dior-official.jpg",
    isBestSeller: true,
    description: "An iconic floral-fruity fragrance. Vibrant top notes of Calabrian bergamot and pink pepper open into a heart of May rose and peony, resting on a warm musk base.",
  },
  {
    id: "perf-2",
    name: "Mon Paris Eau de Parfum",
    brand: "Yves Saint Laurent",
    category: "Perfume",
    subcategory: "Fruity",
    price: 95.0,
    rating: 4.8,
    reviews: 2100,
    image: "/images/perf-ysl-mon-paris.jpg",
    isBestSeller: true,
    description: "A bold, romantic fruity-chypre fragrance. Strawberry and raspberry burst over white peony and rose, resting on a deep patchouli and ambrette base. YSL's love letter to Paris.",
  },
  {
    id: "perf-3",
    name: "Viva La Juicy Eau de Parfum",
    brand: "Juicy Couture",
    category: "Perfume",
    subcategory: "Fruity",
    price: 72.0,
    rating: 4.6,
    reviews: 1540,
    image: "/images/perf-viva-la-juicy.jpg",
    isNew: true,
    description: "A playful, ultra-feminine fragrance. Wild berries and mandarin open into a floral heart of jasmine and gardenia, finished with warm sandalwood and caramel.",
  },

  // ── PERFUME — FLORAL ─────────────────────────────────────────────────────
  {
    id: "perf-4",
    name: "Chance Eau Tendre Eau de Parfum",
    brand: "Chanel",
    category: "Perfume",
    subcategory: "Floral",
    price: 135.0,
    rating: 4.9,
    reviews: 4800,
    image: "/images/chanel-chance-official.jpg",
    isBestSeller: true,
    description: "A fresh, feminine floral fragrance. Grapefruit and quince blossom sparkle above a delicate jasmine and iris heart, drifting into a soft musk and cedar base.",
  },
  {
    id: "perf-5",
    name: "La Vie Est Belle Eau de Parfum",
    brand: "Lancôme",
    category: "Perfume",
    subcategory: "Floral",
    price: 128.0,
    rating: 4.8,
    reviews: 3600,
    image: "/images/lancome-la-vie-est-belle-v2.jpg",
    description: "A joyful, luminous floral-gourmand fragrance. A sparkling iris heart blooms above a rich jasmine and orange blossom accord, resting on warm praline and sandalwood.",
  },
  {
    id: "perf-6",
    name: "Bloom Eau de Parfum",
    brand: "Gucci",
    category: "Perfume",
    subcategory: "Floral",
    price: 110.0,
    rating: 4.7,
    reviews: 1980,
    isNew: true,
    image: "/images/perf-gucci-bloom.jpg",
    description: "A rich, raw white floral fragrance. Tuberose, jasmine and Rangoon creeper create an intensely floral heart that evolves on each person's skin.",
  },

  // ── PERFUME — GOURMAND ────────────────────────────────────────────────────
  {
    id: "perf-7",
    name: "Black Opium Eau de Parfum",
    brand: "Yves Saint Laurent",
    category: "Perfume",
    subcategory: "Gourmand",
    price: 115.0,
    rating: 4.9,
    reviews: 5100,
    image: "/images/ysl-black-opium-v2-official.jpg",
    isBestSeller: true,
    description: "An addictive, bold gourmand fragrance. The edgy, seductive blend opens with vibrant coffee and pear, blooms into floral jasmine and then melts into warm vanilla and white musk.",
  },
  {
    id: "perf-8",
    name: "Flowerbomb Eau de Parfum",
    brand: "Viktor & Rolf",
    category: "Perfume",
    subcategory: "Gourmand",
    price: 125.0,
    rating: 4.8,
    reviews: 2900,
    image: "/images/perf-flowerbomb.jpg",
    description: "An explosion of flowers with a sweet, addictive character. A floral-oriental bouquet of jasmine, rose, freesia and orchid is wrapped in a warm patchouli and vanilla base.",
  },
  {
    id: "perf-9",
    name: "Angel Nova Eau de Parfum",
    brand: "Mugler",
    category: "Perfume",
    subcategory: "Gourmand",
    price: 105.0,
    rating: 4.7,
    reviews: 1450,
    isNew: true,
    image: "/images/perf-angel-nova.jpg",
    description: "A modern, luminous reinterpretation of the original Angel. Rose and musk radiate at the heart, anchored by the signature Angel gourmand accord of red berries, patchouli and vanilla.",
  },

  // ── BODY CARE — BODY LOTION ───────────────────────────────────────────────
  {
    id: "body-1",
    name: "Brazilian Bum Bum Cream",
    brand: "Sol de Janeiro",
    category: "Body Care",
    subcategory: "Body Lotion",
    price: 48.0,
    rating: 4.9,
    reviews: 6200,
    image: "/images/sol-de-janeiro-bum-bum.jpg",
    isBestSeller: true,
    description: "The cult-favourite body cream that took the world by storm. Fast-absorbing guaraná and cupuaçu butter blend firms, smooths and hydrates skin while leaving a signature caramel-pistachio scent.",
  },
  {
    id: "body-2",
    name: "Shea Butter Nourishing Body Lotion",
    brand: "The Body Shop",
    category: "Body Care",
    subcategory: "Body Lotion",
    price: 22.0,
    rating: 4.7,
    reviews: 2400,
    image: "/images/johnsons-lotion.png",
    description: "Deeply nourishing body lotion enriched with Community Fair Trade shea butter from Ghana. Absorbs quickly to leave skin feeling soft, smooth and moisturised for 24 hours.",
  },
  {
    id: "body-3",
    name: "Deep Moisture Body Lotion",
    brand: "Dove",
    category: "Body Care",
    subcategory: "Body Lotion",
    price: 9.0,
    rating: 4.6,
    reviews: 4800,
    image: "/images/body-lotion.png",
    isBestSeller: true,
    description: "Dove's iconic deep-moisture body lotion with Moisture Renew Blend. Nourishes skin 5 layers deep and provides 48 hours of lasting moisture.",
  },

  // ── BODY CARE — BODY MILK ─────────────────────────────────────────────────
  {
    id: "body-4",
    name: "Huile Prodigieuse Florale Multi-Usage Dry Oil",
    brand: "Nuxe",
    category: "Body Care",
    subcategory: "Body Milk",
    price: 42.0,
    rating: 4.8,
    reviews: 1830,
    image: "/images/ct-airbrush-setting-spray-2.jpg",
    isBestSeller: true,
    description: "A silky, non-greasy dry oil elixir with a floral twist. Six precious plant oils — argan, macadamia, hibiscus, passionflower, grape seed and sweet almond — create a luxuriously light body milk.",
  },
  {
    id: "body-5",
    name: "Shea Butter Ultra Rich Body Milk",
    brand: "L'Occitane",
    category: "Body Care",
    subcategory: "Body Milk",
    price: 38.0,
    rating: 4.8,
    reviews: 1650,
    image: "/images/johnsons-face-cream.png",
    isNew: true,
    description: "An ultra-rich, melting body milk with 5% shea butter and shea oil. Absorbs quickly to leave a silky, satiny finish. Intensely nourishing for dry to very dry skin.",
  },

  // ── BODY CARE — BODY SPF ──────────────────────────────────────────────────
  {
    id: "body-6",
    name: "SPF 50+ Moisturising Sunscreen Lotion",
    brand: "Bondi Sands",
    category: "Body Care",
    subcategory: "Body SPF",
    price: 18.0,
    rating: 4.7,
    reviews: 2100,
    image: "/images/boj-relief-sun.png",
    isBestSeller: true,
    description: "Broad-spectrum SPF 50+ sunscreen lotion that moisturises and protects all day. Non-greasy, fast-absorbing and water-resistant formula — ideal for East African sun.",
  },
  {
    id: "body-7",
    name: "Fotoprotector Fusion Water SPF 50+",
    brand: "Isdin",
    category: "Body Care",
    subcategory: "Body SPF",
    price: 35.0,
    rating: 4.9,
    reviews: 1420,
    image: "/images/aestura-mist.png",
    isNew: true,
    description: "Ultra-light, invisible SPF 50+ sunscreen with a water-texture formula. Absorbs instantly with no residue, no white cast. Hyaluronic acid maintains skin hydration throughout the day.",
  },
  {
    id: "body-8",
    name: "Anthelios Invisible Mist SPF 50+",
    brand: "La Roche-Posay",
    category: "Body Care",
    subcategory: "Body SPF",
    price: 28.0,
    rating: 4.8,
    reviews: 980,
    image: "/images/cosrx-snail-essence-2.jpg",
    description: "A dermatologist-recommended spray sunscreen with SPF 50+ protection. Ultra-fine invisible mist that's fast-drying, non-sticky and non-comedogenic. Suitable for sensitive skin.",
  },
];

export const getBrands = () => {
  return Array.from(new Set(products.map(p => p.brand))).sort();
};

export const getProductsByCategory = (category: "Makeup" | "Skincare" | "Perfume" | "Body Care") => {
  return products.filter(p => p.category === category);
};

export const getProductsByTag = (tag: string) => {
  return products.filter(p => p.tags?.includes(tag));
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
