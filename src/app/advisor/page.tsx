"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Sparkles, ShoppingBag, ArrowRight, RotateCcw } from "lucide-react";
import { useProducts } from "@/context/ProductContext";
import { useCart } from "@/context/CartContext";
import { SkinType } from "@/types";

type SkinConcern =
    | "Acne & Excess Oil"
    | "Dryness & Weak Barrier"
    | "Dullness & Dark Spots"
    | "Daily Sun Protection";

const concernKeywords: Record<SkinConcern, string[]> = {
    "Acne & Excess Oil": ["niacinamide", "zinc", "cleanser", "pore", "oil"],
    "Dryness & Weak Barrier": ["ceramide", "hydrating", "toner", "moisture", "squalane"],
    "Dullness & Dark Spots": ["vitamin c", "glow", "radiance", "brighten", "niacinamide"],
    "Daily Sun Protection": ["sunscreen", "spf", "uv"],
};

export default function SkincareAdvisorPage() {
    const { products } = useProducts();
    const { addToCart } = useCart();

    const [skinType, setSkinType] = useState<SkinType>("Combination");
    const [concern, setConcern] = useState<SkinConcern>("Acne & Excess Oil");
    const [generated, setGenerated] = useState(false);

    const recommendedProducts = useMemo(() => {
        const keywords = concernKeywords[concern];

        const scored = products
            .filter((p) => p.inStock)
            .map((product) => {
                let score = 0;

                if (
                    product.skinType.includes(skinType) ||
                    product.skinType.includes("All Skin Types")
                ) {
                    score += 3;
                }

                const searchableText = `${product.name} ${product.category} ${product.shortDescription} ${product.description} ${product.keyIngredients.join(" ")}`.toLowerCase();

                keywords.forEach((kw) => {
                    if (searchableText.includes(kw)) {
                        score += 2;
                    }
                });

                return { product, score };
            })
            .sort((a, b) => b.score - a.score);

        return scored.slice(0, 3).map((item) => item.product);
    }, [products, skinType, concern]);

    const morningStep = recommendedProducts[0];
    const treatmentStep = recommendedProducts[1] || recommendedProducts[0];
    const protectionStep =
        products.find((p) => p.category === "Sunscreen" && p.inStock) ||
        recommendedProducts[2] ||
        recommendedProducts[0];

    return (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            {/* Header */}
            <div className="max-w-2xl">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#3A5A40]">
                    <Sparkles size={14} />
                    <span>Smart Routine Helper</span>
                </span>
                <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-semibold text-[#1F2937]">
                    Find Your Skincare Match
                </h1>
                <p className="mt-3 text-sm sm:text-base text-[#6B7280]">
                    Tell us about your skin type and top goal in Cambodia&apos;s climate, and we&apos;ll suggest matching essentials from <strong>The Floryn Store</strong>.
                </p>
            </div>

            {/* Selector Card */}
            <div className="mt-8 bg-white rounded-3xl border border-[#ECE7DF] p-6 sm:p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Skin Type */}
                    <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#374151] mb-3">
                            1. Your Skin Type
                        </label>
                        <div className="flex flex-wrap gap-2">
                            {(["Oily", "Dry", "Sensitive", "Combination"] as SkinType[]).map(
                                (type) => (
                                    <button
                                        key={type}
                                        type="button"
                                        onClick={() => {
                                            setSkinType(type);
                                            setGenerated(true);
                                        }}
                                        className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors ${skinType === type
                                                ? "bg-[#3A5A40] text-white"
                                                : "bg-[#F3EFEA] text-[#374151] hover:bg-[#E7E1D8]"
                                            }`}
                                    >
                                        {type}
                                    </button>
                                )
                            )}
                        </div>
                    </div>

                    {/* Primary Concern */}
                    <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#374151] mb-3">
                            2. Main Skin Goal
                        </label>
                        <div className="flex flex-wrap gap-2">
                            {(
                                [
                                    "Acne & Excess Oil",
                                    "Dryness & Weak Barrier",
                                    "Dullness & Dark Spots",
                                    "Daily Sun Protection",
                                ] as SkinConcern[]
                            ).map((item) => (
                                <button
                                    key={item}
                                    type="button"
                                    onClick={() => {
                                        setConcern(item);
                                        setGenerated(true);
                                    }}
                                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors ${concern === item
                                            ? "bg-[#3A5A40] text-white"
                                            : "bg-[#F3EFEA] text-[#374151] hover:bg-[#E7E1D8]"
                                        }`}
                                >
                                    {item}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="mt-6 pt-5 border-t border-[#F3EFEA] flex flex-wrap items-center justify-between gap-3">
                    <button
                        type="button"
                        onClick={() => setGenerated(true)}
                        className="inline-flex items-center gap-2 bg-[#3A5A40] text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-[#2C4631]"
                    >
                        <Sparkles size={16} />
                        <span>Generate Routine</span>
                    </button>

                    {generated && (
                        <button
                            type="button"
                            onClick={() => {
                                setSkinType("Combination");
                                setConcern("Acne & Excess Oil");
                                setGenerated(false);
                            }}
                            className="inline-flex items-center gap-1 text-xs text-[#6B7280] hover:text-[#1F2937]"
                        >
                            <RotateCcw size={13} />
                            <span>Reset Selection</span>
                        </button>
                    )}
                </div>
            </div>

            {/* Routine Output */}
            <div className="mt-10">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1F2937]">
                            Suggested Routine for {skinType} Skin
                        </h2>
                        <p className="text-xs sm:text-sm text-[#6B7280] mt-1">
                            Focused on: <strong className="text-[#1F2937]">{concern}</strong>
                        </p>
                    </div>
                    <Link
                        href="/shop"
                        className="hidden sm:inline-flex items-center gap-1.5 text-sm font-medium text-[#3A5A40] hover:underline"
                    >
                        <span>All Products</span>
                        <ArrowRight size={15} />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                        { label: "Step 1 • Cleanse / Prep", item: morningStep },
                        { label: "Step 2 • Targeted Care", item: treatmentStep },
                        { label: "Step 3 • Protect & Seal", item: protectionStep },
                    ].map(
                        ({ label, item }) =>
                            item && (
                                <div
                                    key={`${label}-${item.id}`}
                                    className="bg-white rounded-2xl border border-[#ECE7DF] p-5 flex flex-col justify-between"
                                >
                                    <div>
                                        <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-[#3A5A40] bg-[#E6ECE5] px-2.5 py-1 rounded-full">
                                            {label}
                                        </span>

                                        <Link
                                            href={`/shop/${item.slug}`}
                                            className="mt-4 relative aspect-square rounded-xl overflow-hidden bg-[#F3EFEA] block"
                                        >
                                            <Image
                                                src={item.image}
                                                alt={item.name}
                                                fill
                                                sizes="(max-width: 768px) 100vw, 33vw"
                                                className="object-cover"
                                            />
                                        </Link>

                                        <h3 className="mt-4 font-serif text-xl font-semibold text-[#1F2937]">
                                            {item.name}
                                        </h3>
                                        <p className="mt-1 text-xs text-[#6B7280]">
                                            {item.shortDescription}
                                        </p>
                                    </div>

                                    <div className="mt-5 pt-4 border-t border-[#F3EFEA] flex items-center justify-between">
                                        <span className="text-base font-semibold text-[#1F2937]">
                                            ${item.price.toFixed(2)}
                                        </span>
                                        <button
                                            type="button"
                                            onClick={() => addToCart(item, 1)}
                                            className="inline-flex items-center gap-1.5 bg-[#3A5A40] text-white text-xs font-medium px-3.5 py-2 rounded-full hover:bg-[#2C4631]"
                                        >
                                            <ShoppingBag size={14} />
                                            <span>Add to Bag</span>
                                        </button>
                                    </div>
                                </div>
                            )
                    )}
                </div>
            </div>
        </div>
    );
}