"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, RotateCcw } from "lucide-react";
import { useProducts } from "@/context/ProductContext";
import { Category, SkinType } from "@/types";
import ProductCard from "@/components/ui/ProductCard";

const categories: ("All" | Category)[] = [
  "All",
  "Cleanser",
  "Toner",
  "Serum",
  "Moisturizer",
  "Sunscreen",
];

const skinTypes: ("All" | SkinType)[] = [
  "All",
  "Oily",
  "Dry",
  "Sensitive",
  "Combination",
  "All Skin Types",
];

function ShopContent() {
  const searchParams = useSearchParams();
  const initialSkinType = (searchParams.get("skinType") as SkinType) || "All";
  const { products } = useProducts();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"All" | Category>("All");
  const [selectedSkinType, setSelectedSkinType] = useState<"All" | SkinType>(
    skinTypes.includes(initialSkinType) ? initialSkinType : "All"
  );
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc">("featured");

  const filteredProducts = useMemo(() => {
    const result = products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.keyIngredients.some((ing) =>
          ing.toLowerCase().includes(searchQuery.toLowerCase())
        );

      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;

      const matchesSkinType =
        selectedSkinType === "All" ||
        product.skinType.includes(selectedSkinType) ||
        (selectedSkinType !== "All Skin Types" &&
          product.skinType.includes("All Skin Types"));

      return matchesSearch && matchesCategory && matchesSkinType;
    });

    if (sortBy === "price-asc") {
      return [...result].sort((a, b) => a.price - b.price);
    }
    if (sortBy === "price-desc") {
      return [...result].sort((a, b) => b.price - a.price);
    }
    return result;
  }, [searchQuery, selectedCategory, selectedSkinType, sortBy]);

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setSelectedSkinType("All");
    setSortBy("featured");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Page Header */}
      <div className="mb-10">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3A5A40]">
          The Floryn Catalog
        </span>
        <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-semibold text-[#1F2937]">
          Skincare Collection
        </h1>
        <p className="mt-2 text-sm sm:text-base text-[#6B7280] max-w-2xl">
          Explore gentle cleansers, targeted serums, barrier-repair creams, and daily sunscreens curated for healthy skin.
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white rounded-2xl border border-[#ECE7DF] p-4 sm:p-6 mb-8 space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          {/* Search Input */}
          <div className="md:col-span-6 relative">
            <Search
              size={18}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9CA3AF]"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by product name or ingredient (e.g. Centella, Niacinamide)..."
              className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-[#E5E0D8] bg-[#FAF9F6] focus:outline-none focus:border-[#3A5A40]"
            />
          </div>

          {/* Skin Type Filter */}
          <div className="md:col-span-3">
            <label className="sr-only" htmlFor="skin-type-select">
              Skin Type
            </label>
            <select
              id="skin-type-select"
              value={selectedSkinType}
              onChange={(e) => setSelectedSkinType(e.target.value as "All" | SkinType)}
              className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-[#E5E0D8] bg-[#FAF9F6] text-[#1F2937] focus:outline-none focus:border-[#3A5A40]"
            >
              <option value="All">All Skin Types (Filter)</option>
              {skinTypes
                .filter((s) => s !== "All")
                .map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
            </select>
          </div>

          {/* Sort Select */}
          <div className="md:col-span-3">
            <label className="sr-only" htmlFor="sort-select">
              Sort Products
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value as "featured" | "price-asc" | "price-desc")
              }
              className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-[#E5E0D8] bg-[#FAF9F6] text-[#1F2937] focus:outline-none focus:border-[#3A5A40]"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#F3EFEA]">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="inline-flex items-center gap-1 text-xs font-medium text-[#6B7280] mr-1">
              <SlidersHorizontal size={14} />
              Category:
            </span>
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${active
                    ? "bg-[#3A5A40] text-white"
                    : "bg-[#F3EFEA] text-[#374151] hover:bg-[#E7E1D8]"
                    }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {(searchQuery ||
            selectedCategory !== "All" ||
            selectedSkinType !== "All" ||
            sortBy !== "featured") && (
              <button
                onClick={resetFilters}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#6B7280] hover:text-[#1F2937]"
              >
                <RotateCcw size={13} />
                <span>Reset Filters</span>
              </button>
            )}
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-6 flex items-center justify-between text-xs sm:text-sm text-[#6B7280]">
        <span>
          Showing <strong>{filteredProducts.length}</strong>{" "}
          {filteredProducts.length === 1 ? "product" : "products"}
        </span>
      </div>

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-[#ECE7DF] p-12 text-center">
          <h3 className="font-serif text-2xl font-semibold text-[#1F2937]">
            No matching skincare products found
          </h3>
          <p className="mt-2 text-sm text-[#6B7280]">
            Try clearing your search or choosing a different category or skin type.
          </p>
          <button
            onClick={resetFilters}
            className="mt-5 inline-flex items-center gap-2 bg-[#3A5A40] text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-[#2C4631]"
          >
            <RotateCcw size={15} />
            <span>Show All Products</span>
          </button>
        </div>
      )}
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-16 text-center text-sm text-[#6B7280]">
          Loading collection...
        </div>
      }
    >
      <ShopContent />
    </Suspense>
  );
}