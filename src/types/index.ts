export type SkinType = "All Skin Types" | "Oily" | "Dry" | "Sensitive" | "Combination";

export type Category = "Cleanser" | "Serum" | "Moisturizer" | "Sunscreen" | "Toner";

export interface Product {
    id: string;
    slug: string;
    name: string;
    brand: string;
    category: Category;
    skinType: SkinType[];
    price: number; // USD ($)
    originalPrice?: number;
    volume: string;
    image: string;
    shortDescription: string;
    description: string;
    keyIngredients: string[];
    howToUse: string;
    inStock: boolean;
    featured?: boolean;
}