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
  // FENTY BEAUTY
  { id: "fenty-1", name: "Pro Filt'r Soft Matte Longwear Foundation", brand: "Fenty Beauty", category: "Makeup", subcategory: "Foundation", price: 40.0, rating: 4.8, reviews: 1245, image: "/images/product-fenty-1.png", isBestSeller: true, shades: ["100","110","120","130","140","150","160","170","180","190","200","210","220","230","240","250","260","270","280","290","300","310","320","330","340","350","360","370","385","390","400","410","420","430","440","450","460","470","480","490"] },
  { id: "fenty-2", name: "Pro Filt'r Hydrating Longwear Foundation", brand: "Fenty Beauty", category: "Makeup", subcategory: "Foundation", price: 40.0, rating: 4.7, reviews: 980, image: "/images/product-fenty-2.png", shades: ["100","110","120","130","140","150","160","170","180","190","200","210","220","230","240","250","260","270","280","290","300","310","320","330","340","350","360","370","385","390","400","410","420","430","440","450","460","470","480","490"] },
  { id: "fenty-3", name: "Gloss Bomb Universal Lip Luminizer", brand: "Fenty Beauty", category: "Makeup", subcategory: "Lip Gloss", price: 21.0, rating: 4.9, reviews: 4200, image: "/images/product-fenty-3.png", isBestSeller: true, shades: ["Fenty Glow","Hot Chocolit","Fu$$y","Lemon Lava","Pearl"] },
  { id: "fenty-4", name: "Stunna Lip Paint Longwear Fluid Lip Color", brand: "Fenty Beauty", category: "Makeup", subcategory: "Lipstick", price: 29.0, rating: 4.7, reviews: 890, image: "/images/product-fenty-4.png", shades: ["Uncensored","Uninvited","Unveil","Unbutton","Unlocked"] },
  { id: "fenty-5", name: "Snap Shadows Mix & Match Eyeshadow Palette", brand: "Fenty Beauty", category: "Makeup", subcategory: "Eyeshadow", price: 36.0, rating: 4.8, reviews: 760, image: "/images/product-fenty-5.png", isNew: true },
  { id: "fenty-6", name: "Killawatt Freestyle Highlighter", brand: "Fenty Beauty", category: "Makeup", subcategory: "Highlighter", price: 36.0, rating: 4.9, reviews: 2100, image: "/images/product-fenty-6.png", isBestSeller: true, shades: ["Trophy Wife","Lightning Dust","Moscow Mule"] },
  { id: "fenty-7", name: "Pro Filt'r Instant Retouch Primer", brand: "Fenty Beauty", category: "Makeup", subcategory: "Primer", price: 32.0, rating: 4.7, reviews: 1050, image: "/images/product-fenty-7.png" },
  { id: "fenty-8", name: "Match Stix Matte Skinstick", brand: "Fenty Beauty", category: "Makeup", subcategory: "Concealer", price: 28.0, rating: 4.6, reviews: 680, image: "/images/product-fenty-8.png", shades: ["Vanilla","Almond","Truffle","Mahogany"] },
  { id: "fenty-9", name: "Cheeks Out Freestyle Cream Blush", brand: "Fenty Beauty", category: "Makeup", subcategory: "Blush", price: 26.0, rating: 4.8, reviews: 520, image: "/images/product-fenty-9.png", isNew: true, shades: ["Crushcrush Clementine","Daiquiri Dip","Strawberry Drip"] },
  { id: "fenty-10", name: "Sun Stalkr Instant Warmth Bronzer", brand: "Fenty Beauty", category: "Makeup", subcategory: "Bronzer", price: 36.0, rating: 4.7, reviews: 430, image: "/images/product-fenty-10.png", shades: ["Bajan Gyal","Hot Bikini","Private Island"] },
  { id: "fenty-11", name: "Invisimatte Blotting Paper", brand: "Fenty Beauty", category: "Makeup", subcategory: "Powder", price: 16.0, rating: 4.6, reviews: 890, image: "/images/product-fenty-11.png" },
  { id: "fenty-12", name: "Pro Filt'r Setting Powder", brand: "Fenty Beauty", category: "Makeup", subcategory: "Powder", price: 34.0, rating: 4.8, reviews: 1500, image: "/images/product-fenty-12.png", isBestSeller: true, shades: ["Banana","Hazelnut","Butter","Ebony"] },

  // HUDA BEAUTY
  { id: "huda-1", name: "#FauxFilter Luminous Matte Foundation", brand: "Huda Beauty", category: "Makeup", subcategory: "Foundation", price: 44.0, rating: 4.6, reviews: 870, image: "/images/product-huda-1.png", isBestSeller: true, shades: ["100N","110G","120B","130G","300N","310G","320G","330N","400G","420G"] },
  { id: "huda-2", name: "Easy Bake Loose Baking & Setting Powder", brand: "Huda Beauty", category: "Makeup", subcategory: "Powder", price: 38.0, rating: 4.8, reviews: 1100, image: "/images/product-huda-2.png", isBestSeller: true, shades: ["Banana","Vanilla","Cheesecake","Cinnamon Toast"] },
  { id: "huda-3", name: "Empowered Eyeshadow Palette", brand: "Huda Beauty", category: "Makeup", subcategory: "Eyeshadow", price: 67.0, rating: 4.9, reviews: 450, image: "/images/product-huda-3.png", isNew: true },
  { id: "huda-4", name: "#FauxFilter Luminous Matte Concealer", brand: "Huda Beauty", category: "Makeup", subcategory: "Concealer", price: 31.0, rating: 4.5, reviews: 670, image: "/images/product-huda-4.png", shades: ["100N","110G","120W","130G","200N","210G","220W","300N","310G","400G"] },
  { id: "huda-5", name: "GloWish Multidew Skin Tint", brand: "Huda Beauty", category: "Makeup", subcategory: "Foundation", price: 38.0, rating: 4.7, reviews: 530, image: "/images/product-huda-5.png", isNew: true, shades: ["1 Fair","2 Light","3 Medium Light","4 Medium","5 Tan","6 Deep"] },
  { id: "huda-6", name: "Lip Contour 2.0 Longwear Lip Liner", brand: "Huda Beauty", category: "Makeup", subcategory: "Lip Liner", price: 22.0, rating: 4.8, reviews: 940, image: "/images/product-huda-6.png", shades: ["Trendy","Icon","Famous","Caramel"] },
  { id: "huda-7", name: "Obsessions Eyeshadow Palette", brand: "Huda Beauty", category: "Makeup", subcategory: "Eyeshadow", price: 27.0, rating: 4.9, reviews: 2200, image: "/images/product-huda-7.png", isBestSeller: true, shades: ["Nude","Bronze","Warm Brown","Mauve"] },
  { id: "huda-8", name: "Overachiever Mascara", brand: "Huda Beauty", category: "Makeup", subcategory: "Mascara", price: 28.0, rating: 4.6, reviews: 710, image: "/images/product-huda-8.png" },
  { id: "huda-9", name: "Rose Gold Remastered Palette", brand: "Huda Beauty", category: "Makeup", subcategory: "Eyeshadow", price: 65.0, rating: 4.9, reviews: 3100, image: "/images/product-huda-9.png", isBestSeller: true },
  { id: "huda-10", name: "Tantour Contour & Bronzer Cream", brand: "Huda Beauty", category: "Makeup", subcategory: "Bronzer", price: 29.0, rating: 4.7, reviews: 1200, image: "/images/product-huda-10.png", shades: ["Fair","Light","Medium","Tan","Rich"] },
  { id: "huda-11", name: "Silk Balm Plumping Blush", brand: "Huda Beauty", category: "Makeup", subcategory: "Blush", price: 32.0, rating: 4.5, reviews: 380, image: "/images/product-huda-11.png", isNew: true, shades: ["Pinky Brown","Dusty Rose","Peachy"] },
  { id: "huda-12", name: "Glowish Skin Tint SPF 40", brand: "Huda Beauty", category: "Makeup", subcategory: "Foundation", price: 36.0, rating: 4.7, reviews: 620, image: "/images/product-huda-12.png" },

  // COSRX
  { id: "cosrx-1", name: "Advanced Snail 96 Mucin Power Essence", brand: "COSRX", category: "Skincare", subcategory: "Essences", price: 25.0, rating: 4.9, reviews: 3200, image: "/images/product-cosrx-1.png", isBestSeller: true },
  { id: "cosrx-2", name: "AHA/BHA Clarifying Treatment Toner", brand: "COSRX", category: "Skincare", subcategory: "Toners", price: 20.0, rating: 4.7, reviews: 1540, image: "/images/product-cosrx-2.png" },
  { id: "cosrx-3", name: "Low pH Good Morning Gel Cleanser", brand: "COSRX", category: "Skincare", subcategory: "Cleansers", price: 14.0, rating: 4.9, reviews: 4500, image: "/images/product-cosrx-3.png", isBestSeller: true },
  { id: "cosrx-4", name: "Advanced Snail 92 All In One Cream", brand: "COSRX", category: "Skincare", subcategory: "Moisturizers", price: 22.0, rating: 4.8, reviews: 2800, image: "/images/product-cosrx-4.png", isBestSeller: true },
  { id: "cosrx-5", name: "The Niacinamide 15 Serum", brand: "COSRX", category: "Skincare", subcategory: "Serums", price: 24.0, rating: 4.7, reviews: 920, image: "/images/product-cosrx-5.png", isNew: true },
  { id: "cosrx-6", name: "Full Fit Propolis Synergy Toner", brand: "COSRX", category: "Skincare", subcategory: "Toners", price: 28.0, rating: 4.6, reviews: 760, image: "/images/product-cosrx-6.png" },
  { id: "cosrx-7", name: "Aloe Soothing Sun Cream SPF50", brand: "COSRX", category: "Skincare", subcategory: "Sunscreens", price: 18.0, rating: 4.7, reviews: 1200, image: "/images/product-cosrx-7.png" },
  { id: "cosrx-8", name: "Pure Fit Cica Cleanser", brand: "COSRX", category: "Skincare", subcategory: "Cleansers", price: 16.0, rating: 4.8, reviews: 1100, image: "/images/product-cosrx-8.png", isNew: true },

  // BEAUTY OF JOSEON
  { id: "boj-1", name: "Relief Sun: Rice + Probiotics SPF50+", brand: "Beauty of Joseon", category: "Skincare", subcategory: "Sunscreens", price: 18.0, rating: 4.9, reviews: 5100, image: "/images/product-boj-1.png", isBestSeller: true },
  { id: "boj-2", name: "Dynasty Cream", brand: "Beauty of Joseon", category: "Skincare", subcategory: "Moisturizers", price: 24.0, rating: 4.6, reviews: 530, image: "/images/product-boj-2.png" },
  { id: "boj-3", name: "Glow Serum with Propolis & Niacinamide", brand: "Beauty of Joseon", category: "Skincare", subcategory: "Serums", price: 21.0, rating: 4.8, reviews: 1800, image: "/images/product-boj-3.png", isBestSeller: true },
  { id: "boj-4", name: "Revive Eye Serum: Ginseng & Retinal", brand: "Beauty of Joseon", category: "Skincare", subcategory: "Serums", price: 22.0, rating: 4.7, reviews: 820, image: "/images/product-boj-4.png", isNew: true },
  { id: "boj-5", name: "Calming Serum: Heartleaf & Panthenol", brand: "Beauty of Joseon", category: "Skincare", subcategory: "Serums", price: 19.0, rating: 4.7, reviews: 940, image: "/images/product-boj-5.png" },
  { id: "boj-6", name: "Moist & Firm Toner", brand: "Beauty of Joseon", category: "Skincare", subcategory: "Toners", price: 18.0, rating: 4.6, reviews: 430, image: "/images/product-boj-6.png" },
  { id: "boj-7", name: "Green Plum Refreshing Toner", brand: "Beauty of Joseon", category: "Skincare", subcategory: "Toners", price: 16.0, rating: 4.8, reviews: 1100, image: "/images/product-boj-7.png" },
  { id: "boj-8", name: "Radiance Cleansing Balm", brand: "Beauty of Joseon", category: "Skincare", subcategory: "Cleansers", price: 20.0, rating: 4.7, reviews: 680, image: "/images/product-boj-8.png", isNew: true },

  // CHARLOTTE TILBURY
  { id: "ct-1", name: "Hollywood Flawless Filter", brand: "Charlotte Tilbury", category: "Makeup", subcategory: "Primer", price: 49.0, rating: 4.8, reviews: 1800, image: "/images/product-ct-1.png", isBestSeller: true, shades: ["1","2","3","4","5","6"] },
  { id: "ct-2", name: "Pillow Talk Lipstick", brand: "Charlotte Tilbury", category: "Makeup", subcategory: "Lipstick", price: 38.0, rating: 4.9, reviews: 5200, image: "/images/product-ct-2.png", isBestSeller: true },
  { id: "ct-3", name: "Airbrush Flawless Foundation", brand: "Charlotte Tilbury", category: "Makeup", subcategory: "Foundation", price: 52.0, rating: 4.7, reviews: 1300, image: "/images/product-ct-3.png" },
  { id: "ct-4", name: "Magic Cream Moisturiser", brand: "Charlotte Tilbury", category: "Skincare", subcategory: "Moisturizers", price: 105.0, rating: 4.8, reviews: 2100, image: "/images/product-ct-4.png" },

  // ANASTASIA BEVERLY HILLS
  { id: "abh-1", name: "Brow Freeze Styling Wax", brand: "Anastasia Beverly Hills", category: "Makeup", subcategory: "Brow", price: 23.0, rating: 4.6, reviews: 950, image: "/images/product-abh-1.png" },
  { id: "abh-2", name: "Dipbrow Pomade", brand: "Anastasia Beverly Hills", category: "Makeup", subcategory: "Brow", price: 23.0, rating: 4.9, reviews: 3400, image: "/images/product-abh-2.png", isBestSeller: true, shades: ["Ebony","Dark Brown","Medium Brown","Blonde"] },
  { id: "abh-3", name: "Luminous Foundation", brand: "Anastasia Beverly Hills", category: "Makeup", subcategory: "Foundation", price: 42.0, rating: 4.6, reviews: 780, image: "/images/product-abh-3.png" },
  { id: "abh-4", name: "Norvina Pro Pigment Palette", brand: "Anastasia Beverly Hills", category: "Makeup", subcategory: "Eyeshadow", price: 55.0, rating: 4.9, reviews: 1100, image: "/images/product-abh-4.png", isNew: true },

  // CONCEALER & CONTOUR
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

  // SETTING & BANANA POWDER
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

  // LASHES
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

  // FACE SPRAY & SETTING SPRAY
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

  // LIQUID / SPRAY EYESHADOW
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
  // Returns 8 mixed best sellers
  return products.filter(p => p.isBestSeller).slice(0, 8);
};
