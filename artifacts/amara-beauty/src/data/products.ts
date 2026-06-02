export interface Product {
  id: string;
  name: string;
  brand: string;
  category: "Makeup" | "Skincare";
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
  {
    id: "p1",
    name: "Pro Filt'r Soft Matte Longwear Foundation",
    brand: "Fenty Beauty",
    category: "Makeup",
    price: 40.0,
    rating: 4.8,
    reviews: 1245,
    image: "/images/product-1.png",
    isBestSeller: true,
    shades: ["300", "310", "320", "330", "340", "350", "360", "370", "385", "400", "410", "420"],
    description: "A soft matte, longwear foundation with buildable, medium-to-full coverage, in a boundary-breaking range of shades."
  },
  {
    id: "p2",
    name: "Advanced Snail 96 Mucin Power Essence",
    brand: "COSRX",
    category: "Skincare",
    price: 25.0,
    rating: 4.9,
    reviews: 3200,
    image: "/images/product-2.png",
    isBestSeller: true,
    description: "Lightweight essence which absorbs into the skin fast and gives skin a natural glow from inside."
  },
  {
    id: "p3",
    name: "Stunna Lip Paint Longwear Fluid Lip Color",
    brand: "Fenty Beauty",
    category: "Makeup",
    price: 29.0,
    rating: 4.7,
    reviews: 890,
    image: "/images/product-3.png",
    description: "A weightless, longwear liquid lipstick with a soft matte finish—born in a range of head-turning shades that look incredible on all skin tones."
  },
  {
    id: "p4",
    name: "Empowered Eyeshadow Palette",
    brand: "Huda Beauty",
    category: "Makeup",
    price: 67.0,
    rating: 4.9,
    reviews: 450,
    image: "/images/product-4.png",
    isNew: true,
    description: "An everyday eyeshadow palette that features 18 highly-pigmented shades in matte, shimmer, and metallic finishes."
  },
  {
    id: "p5",
    name: "Easy Bake Loose Baking & Setting Powder",
    brand: "Huda Beauty",
    category: "Makeup",
    price: 38.0,
    rating: 4.8,
    reviews: 1100,
    image: "/images/product-5.png",
    isBestSeller: true,
    description: "An easy-to-use loose powder, perfectly curated for all skin tones to create an airbrushed, long-lasting complexion."
  },
  {
    id: "p6",
    name: "Dynasty Cream",
    brand: "Beauty of Joseon",
    category: "Skincare",
    price: 24.0,
    rating: 4.6,
    reviews: 530,
    image: "/images/product-6.png",
    description: "A moisturizer enriched with Korean ginseng and orchid extract to help improve wrinkles and brighten skin."
  },
  {
    id: "p7",
    name: "Luxe Signature Brush Set",
    brand: "Amara Beauty",
    category: "Makeup",
    price: 85.0,
    rating: 5.0,
    reviews: 120,
    image: "/images/product-7.png",
    isNew: true,
    description: "Our signature 10-piece luxury brush set with ultra-soft synthetic bristles and heavy gold-plated handles."
  },
  {
    id: "p8",
    name: "J'adore Eau de Parfum",
    brand: "Dior Beauty",
    category: "Makeup", // Grouping fragrances under beauty/makeup here or maybe a new cat.
    price: 135.0,
    rating: 4.9,
    reviews: 2100,
    image: "/images/product-8.png",
    isBestSeller: true,
    description: "An iconic fragrance that embodies the ultimate expression of femininity and luxury."
  },
  {
    id: "p9",
    name: "Glow Deep Serum",
    brand: "Beauty of Joseon",
    category: "Skincare",
    price: 19.0,
    rating: 4.7,
    reviews: 410,
    image: "/images/product-9.png",
    isNew: true,
    description: "A lightweight, hydrating serum formulated with 68% rice bran water and 2% alpha-arbutin."
  },
  {
    id: "p10",
    name: "Hollywood Flawless Filter",
    brand: "Charlotte Tilbury",
    category: "Makeup",
    price: 49.0,
    rating: 4.8,
    reviews: 1800,
    image: "/images/product-10.png",
    isBestSeller: true,
    description: "A customizable complexion booster for super starlit skin in seconds."
  },
  {
    id: "p11",
    name: "Brow Freeze Styling Wax",
    brand: "Anastasia Beverly Hills",
    category: "Makeup",
    price: 23.0,
    rating: 4.6,
    reviews: 950,
    image: "/images/product-11.png",
    description: "An extreme-hold styling wax that lifts and holds brows in place for a feathered effect."
  },
  {
    id: "p12",
    name: "AHA/BHA Clarifying Treatment Toner",
    brand: "COSRX",
    category: "Skincare",
    price: 20.0,
    rating: 4.7,
    reviews: 1540,
    image: "/images/product-12.png",
    description: "A daily toner that gently exfoliates, cleanses pores, and controls oil production."
  },
  {
    id: "p13",
    name: "Gloss Bomb Universal Lip Luminizer",
    brand: "Fenty Beauty",
    category: "Makeup",
    price: 21.0,
    rating: 4.9,
    reviews: 4200,
    image: "/images/product-13.png",
    isBestSeller: true,
    description: "An ultimate, gotta-have-it lip gloss with explosive shine that feels as good as it looks."
  },
  {
    id: "p14",
    name: "#FauxFilter Luminous Matte Concealer",
    brand: "Huda Beauty",
    category: "Makeup",
    price: 31.0,
    rating: 4.5,
    reviews: 670,
    image: "/images/product-14.png",
    description: "A buildable, crease-proof concealer with a luminous matte finish."
  },
  {
    id: "p15",
    name: "Relief Sun: Rice + Probiotics SPF50+",
    brand: "Beauty of Joseon",
    category: "Skincare",
    price: 18.0,
    rating: 4.9,
    reviews: 5100,
    image: "/images/product-15.png", // Will use placeholder if missing or a generic one
    isBestSeller: true,
    description: "A lightweight, creamy organic sunscreen that’s comfortable on skin."
  }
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