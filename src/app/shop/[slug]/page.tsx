"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
    ArrowLeft,
    Check,
    Minus,
    Plus,
    ShoppingBag,
    Sparkles,
    Droplets,
} from "lucide-react";
import { useProducts } from "@/context/ProductContext";
import { useCart } from "@/context/CartContext";
import ProductCard from "@/components/ui/ProductCard";

export default function ProductDetailsPage() {
    const params = useParams<{ slug: string }>();
    const { addToCart } = useCart();
    const { products } = useProducts();

    const product = products.find((item) => item.slug === params?.slug);

    const [quantity, setQuantity] = useState(1);
    const [addedFeedback, setAddedFeedback] = useState(false);

    if (!product) {
        return (
            <div className="max-w-4xl mx-auto px-4 py-20 text-center">
                <h1 className="font-serif text-3xl font-semibold text-[#1F2937]">
                    Product Not Found
                </h1>
                <p className="mt-2 text-sm text-[#6B7280]">
                    The product you are looking for may have been moved or is no longer available.
                </p>
                <Link
                    href="/shop"
                    className="mt-6 inline-flex items-center gap-2 bg-[#3A5A40] text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-[#2C4631]"
                >
                    <ArrowLeft size={16} />
                    <span>Back to Shop</span>
                </Link>
            </div>
        );
    }

    const relatedProducts = products
        .filter((item) => item.id !== product.id && item.category === product.category)
        .slice(0, 4);

    const fallbackRelated =
        relatedProducts.length > 0
            ? relatedProducts
            : products.filter((item) => item.id !== product.id).slice(0, 4);

    const handleAddToCart = () => {
        if (!product.inStock) return;
        addToCart(product, quantity);
        setAddedFeedback(true);
        setTimeout(() => setAddedFeedback(false), 2000);
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
            {/* Breadcrumb Back Link */}
            <Link
                href="/shop"
                className="inline-flex items-center gap-2 text-sm text-[#6B7280] hover:text-[#3A5A40] mb-8"
            >
                <ArrowLeft size={16} />
                <span>Back to Collection</span>
            </Link>

            {/* Main Product Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">
                {/* Image Container */}
                <div className="relative aspect-square rounded-3xl overflow-hidden bg-[#F3EFEA] border border-[#ECE7DF]">
                    <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                    />
                    {product.originalPrice && (
                        <span className="absolute top-4 left-4 bg-[#3A5A40] text-white text-xs font-medium px-3 py-1 rounded-full">
                            Special Offer
                        </span>
                    )}
                </div>

                {/* Product Info */}
                <div>
                    <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#6B7280]">
                        <span>{product.brand}</span>
                        <span>•</span>
                        <span>{product.category}</span>
                        <span>•</span>
                        <span>{product.volume}</span>
                    </div>

                    <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#1F2937]">
                        {product.name}
                    </h1>

                    {/* Price */}
                    <div className="mt-4 flex items-baseline gap-3">
                        <span className="text-2xl font-semibold text-[#1F2937]">
                            ${product.price.toFixed(2)}
                        </span>
                        {product.originalPrice && (
                            <span className="text-base text-[#9CA3AF] line-through">
                                ${product.originalPrice.toFixed(2)}
                            </span>
                        )}
                        <span
                            className={`ml-2 text-xs font-medium px-2.5 py-0.5 rounded-full ${product.inStock
                                ? "bg-[#E6ECE5] text-[#2C3E2D]"
                                : "bg-red-100 text-red-700"
                                }`}
                        >
                            {product.inStock ? "In Stock" : "Out of Stock"}
                        </span>
                    </div>

                    <p className="mt-5 text-sm sm:text-base text-[#4B5563] leading-relaxed">
                        {product.description}
                    </p>

                    {/* Skin Types */}
                    <div className="mt-6">
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                            Suitable For:
                        </span>
                        <div className="mt-2 flex flex-wrap gap-2">
                            {product.skinType.map((type) => (
                                <span
                                    key={type}
                                    className="text-xs px-3 py-1 rounded-full bg-[#F3EFEA] text-[#2C3E2D] font-medium"
                                >
                                    {type}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Quantity & Add to Cart */}
                    <div className="mt-8 pt-6 border-t border-[#ECE7DF] flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                        <div className="inline-flex items-center justify-between border border-[#D8D1C7] rounded-full px-3 py-2 bg-white sm:w-36">
                            <button
                                type="button"
                                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                                className="p-1 text-[#374151] hover:text-[#3A5A40]"
                                aria-label="Decrease quantity"
                            >
                                <Minus size={16} />
                            </button>
                            <span className="text-sm font-semibold text-[#1F2937]">{quantity}</span>
                            <button
                                type="button"
                                onClick={() => setQuantity((q) => q + 1)}
                                className="p-1 text-[#374151] hover:text-[#3A5A40]"
                                aria-label="Increase quantity"
                            >
                                <Plus size={16} />
                            </button>
                        </div>

                        <button
                            type="button"
                            disabled={!product.inStock}
                            onClick={handleAddToCart}
                            className={`flex-1 inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm font-medium transition-colors ${!product.inStock
                                ? "bg-gray-300 text-gray-600 cursor-not-allowed"
                                : addedFeedback
                                    ? "bg-[#2C3E2D] text-white"
                                    : "bg-[#3A5A40] text-white hover:bg-[#2C4631]"
                                }`}
                        >
                            {addedFeedback ? (
                                <>
                                    <Check size={18} />
                                    <span>Added to Cart!</span>
                                </>
                            ) : (
                                <>
                                    <ShoppingBag size={18} />
                                    <span>
                                        {product.inStock
                                            ? `Add to Cart — $${(product.price * quantity).toFixed(2)}`
                                            : "Currently Unavailable"}
                                    </span>
                                </>
                            )}
                        </button>
                    </div>

                    {/* Key Ingredients & How to Use */}
                    <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="p-5 rounded-2xl bg-white border border-[#ECE7DF]">
                            <div className="flex items-center gap-2 text-sm font-semibold text-[#1F2937]">
                                <Sparkles size={16} className="text-[#3A5A40]" />
                                <span>Key Ingredients</span>
                            </div>
                            <ul className="mt-3 space-y-1.5 text-xs text-[#4B5563]">
                                {product.keyIngredients.map((ing) => (
                                    <li key={ing} className="flex items-center gap-2">
                                        <span className="h-1.5 w-1.5 rounded-full bg-[#3A5A40]" />
                                        <span>{ing}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="p-5 rounded-2xl bg-white border border-[#ECE7DF]">
                            <div className="flex items-center gap-2 text-sm font-semibold text-[#1F2937]">
                                <Droplets size={16} className="text-[#3A5A40]" />
                                <span>How to Use</span>
                            </div>
                            <p className="mt-3 text-xs text-[#4B5563] leading-relaxed">
                                {product.howToUse}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Related Products */}
            <section className="mt-20 pt-12 border-t border-[#ECE7DF]">
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1F2937] mb-8">
                    You May Also Like
                </h2>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                    {fallbackRelated.map((item) => (
                        <ProductCard key={item.id} product={item} />
                    ))}
                </div>
            </section>
        </div>
    );
}