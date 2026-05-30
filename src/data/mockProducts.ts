export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  ecoScore: number;
  carbonFootprint: number; // kg CO2
  rating: number;
  image: string;
  material: string;
  recyclable: boolean;
  organic: boolean;
  energyEfficient: boolean;
  description: string;
  amazonUrl: string;
  flipkartUrl: string;
  isEcoFriendly: boolean;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Plastic Water Bottle (500ml)",
    category: "Water Bottles",
    price: 2.99,
    ecoScore: 2,
    carbonFootprint: 82.8,
    rating: 3.5,
    image: "",
    material: "Plastic (PET)",
    recyclable: true,
    organic: false,
    energyEfficient: false,
    description: "Standard single-use plastic water bottle.",
    amazonUrl: "https://amazon.com",
    flipkartUrl: "https://flipkart.com",
    isEcoFriendly: false,
  },
  {
    id: "2",
    name: "Stainless Steel Water Bottle (750ml)",
    category: "Water Bottles",
    price: 24.99,
    ecoScore: 9,
    carbonFootprint: 28.8,
    rating: 4.8,
    image: "",
    material: "Stainless Steel",
    recyclable: true,
    organic: false,
    energyEfficient: true,
    description: "Durable, reusable stainless steel bottle. BPA-free, keeps drinks cold 24h.",
    amazonUrl: "https://amazon.com",
    flipkartUrl: "https://flipkart.com",
    isEcoFriendly: true,
  },
  {
    id: "3",
    name: "Bamboo Water Bottle (600ml)",
    category: "Water Bottles",
    price: 19.99,
    ecoScore: 8.5,
    carbonFootprint: 15.2,
    rating: 4.5,
    image: "",
    material: "Bamboo + Glass",
    recyclable: true,
    organic: true,
    energyEfficient: true,
    description: "Natural bamboo exterior with glass interior. Fully biodegradable shell.",
    amazonUrl: "https://amazon.com",
    flipkartUrl: "https://flipkart.com",
    isEcoFriendly: true,
  },
  {
    id: "4",
    name: "Plastic Toothbrush",
    category: "Toothbrush",
    price: 1.99,
    ecoScore: 1.5,
    carbonFootprint: 45,
    rating: 3.2,
    image: "",
    material: "Plastic (Nylon)",
    recyclable: false,
    organic: false,
    energyEfficient: false,
    description: "Standard plastic toothbrush, takes 400+ years to decompose.",
    amazonUrl: "https://amazon.com",
    flipkartUrl: "https://flipkart.com",
    isEcoFriendly: false,
  },
  {
    id: "5",
    name: "Bamboo Toothbrush (Pack of 4)",
    category: "Toothbrush",
    price: 8.99,
    ecoScore: 9.2,
    carbonFootprint: 8,
    rating: 4.7,
    image: "",
    material: "Bamboo",
    recyclable: true,
    organic: true,
    energyEfficient: true,
    description: "Biodegradable bamboo handle with charcoal-infused bristles.",
    amazonUrl: "https://amazon.com",
    flipkartUrl: "https://flipkart.com",
    isEcoFriendly: true,
  },
  {
    id: "6",
    name: "Chemical All-Purpose Cleaner",
    category: "Cleaning Products",
    price: 4.99,
    ecoScore: 2,
    carbonFootprint: 65,
    rating: 4.0,
    image: "",
    material: "Chemical Compounds",
    recyclable: false,
    organic: false,
    energyEfficient: false,
    description: "Standard chemical cleaner with harsh ingredients.",
    amazonUrl: "https://amazon.com",
    flipkartUrl: "https://flipkart.com",
    isEcoFriendly: false,
  },
  {
    id: "7",
    name: "Eco-Friendly Plant-Based Cleaner",
    category: "Cleaning Products",
    price: 7.99,
    ecoScore: 8.8,
    carbonFootprint: 12,
    rating: 4.6,
    image: "",
    material: "Plant-Based Ingredients",
    recyclable: true,
    organic: true,
    energyEfficient: true,
    description: "100% plant-based, biodegradable, non-toxic cleaner in recycled packaging.",
    amazonUrl: "https://amazon.com",
    flipkartUrl: "https://flipkart.com",
    isEcoFriendly: true,
  },
  {
    id: "8",
    name: "Fast Fashion Cotton T-Shirt",
    category: "Clothing",
    price: 9.99,
    ecoScore: 2.5,
    carbonFootprint: 70,
    rating: 3.8,
    image: "",
    material: "Conventional Cotton",
    recyclable: false,
    organic: false,
    energyEfficient: false,
    description: "Mass-produced cotton t-shirt with chemical dyes.",
    amazonUrl: "https://amazon.com",
    flipkartUrl: "https://flipkart.com",
    isEcoFriendly: false,
  },
  {
    id: "9",
    name: "Organic Hemp T-Shirt",
    category: "Clothing",
    price: 34.99,
    ecoScore: 9.0,
    carbonFootprint: 12,
    rating: 4.6,
    image: "",
    material: "Organic Hemp",
    recyclable: true,
    organic: true,
    energyEfficient: true,
    description: "Sustainably sourced organic hemp, naturally dyed, fair-trade certified.",
    amazonUrl: "https://amazon.com",
    flipkartUrl: "https://flipkart.com",
    isEcoFriendly: true,
  },
  {
    id: "10",
    name: "Standard LED Bulb",
    category: "Electronics",
    price: 3.99,
    ecoScore: 5,
    carbonFootprint: 40,
    rating: 4.0,
    image: "",
    material: "Glass + Electronics",
    recyclable: true,
    organic: false,
    energyEfficient: true,
    description: "Standard LED light bulb, energy-efficient but non-recyclable packaging.",
    amazonUrl: "https://amazon.com",
    flipkartUrl: "https://flipkart.com",
    isEcoFriendly: false,
  },
  {
    id: "11",
    name: "Solar-Powered LED Bulb Kit",
    category: "Electronics",
    price: 29.99,
    ecoScore: 9.5,
    carbonFootprint: 5,
    rating: 4.8,
    image: "",
    material: "Recycled Aluminum + Solar Panel",
    recyclable: true,
    organic: false,
    energyEfficient: true,
    description: "Solar-powered LED kit with recycled materials. Zero grid energy usage.",
    amazonUrl: "https://amazon.com",
    flipkartUrl: "https://flipkart.com",
    isEcoFriendly: true,
  },
  {
    id: "12",
    name: "Reusable Beeswax Food Wraps",
    category: "Cleaning Products",
    price: 14.99,
    ecoScore: 9.3,
    carbonFootprint: 3,
    rating: 4.7,
    image: "",
    material: "Organic Cotton + Beeswax",
    recyclable: true,
    organic: true,
    energyEfficient: true,
    description: "Replaces plastic wrap. Washable and reusable for up to a year.",
    amazonUrl: "https://amazon.com",
    flipkartUrl: "https://flipkart.com",
    isEcoFriendly: true,
  },
];

export const categories = [...new Set(products.map((p) => p.category))];
export const materials = [...new Set(products.map((p) => p.material))];

export function getEcoScoreLevel(score: number): "excellent" | "good" | "moderate" | "poor" {
  if (score >= 8) return "excellent";
  if (score >= 6) return "good";
  if (score >= 4) return "moderate";
  return "poor";
}

export function getEcoScoreLabel(score: number): string {
  if (score >= 8) return "Excellent";
  if (score >= 6) return "Good";
  if (score >= 4) return "Moderate";
  return "Poor";
}
