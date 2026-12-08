export type ProductCategory =
  | 'Biryani Masalas'
  | 'Coastal & Curry Masalas'
  | 'Regional Specials';

export type SpiceBotanicalType =
  | 'cardamom'
  | 'cinnamon'
  | 'star-anise'
  | 'clove'
  | 'bay-leaf'
  | 'coriander'
  | 'black-pepper'
  | 'chilli'
  | 'turmeric'
  | 'cumin'
  | 'fenugreek'
  | 'curry-leaf';

export interface IngredientNote {
  name: string;
  spiceType: SpiceBotanicalType;
  role: string;
  accentHex: string;
}

export interface PackOption {
  size: '100g' | '200g';
  price: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  region: string;
  shortDescription: string;
  description: string;
  price: number; // Demonstration price for default 100g pack (INR)
  discountPercentage?: number;
  defaultPackSize: '100g' | '200g';
  packOptions: PackOption[];
  image: string;
  dishImage: string;
  sampleIngredients: string[];
  ingredientShowcase: IngredientNote[];
  recommendedDishes: string[];
  aromaNotes: string;
  heatLevel: 'Mild' | 'Medium' | 'Bold';
  searchKeywords?: string[];
  packetPrimaryHex: string;
  packetSecondaryHex: string;
  powderHex: string;
  isBestseller?: boolean;
}

export interface Recipe {
  id: string;
  slug: string;
  title: string;
  region: string;
  prepTime: string;
  cookTime: string;
  servings: string;
  summary: string;
  image: string;
  recommendedProductSlug: string;
  sampleIngredients: string[];
  steps: string[];
}

export interface RegionProfile {
  id: string;
  name: string;
  subtitle: string;
  tagline: string;
  description: string;
  popularDishes: string[];
  signatureNotes: string[];
  featuredCategory: ProductCategory;
  featuredProductSlug: string;
  relatedRecipeSlug: string;
  image: string;
  imageFocusClass?: string;
}

export interface CartItem {
  key: string; // productId + '__' + packSize
  productId: string;
  slug: string;
  name: string;
  packSize: string;
  unitPrice: number;
  quantity: number;
  image: string;
  packetPrimaryHex: string;
  packetSecondaryHex: string;
  powderHex: string;
}
