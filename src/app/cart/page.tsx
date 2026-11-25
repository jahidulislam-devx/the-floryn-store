"use client";

import Image from "next/image";
import Link from "next/link";
import {
    ArrowLeft,
    ArrowRight,
    Minus,
    Plus,
    ShoppingBag,
    Trash2,
} from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
    const { items, subtotal, updateQuantity, removeFromCart, clearCart } = useCart();

    const freeShippingThreshold = 35;
    const shippingFee =
        items.length === 0 ? 0 : subtotal >= freeShippingThreshold ? 0 : 1.5;
    const total = subtotal + shippingFee;

    if (items.length === 0) {
        return (
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
                <div className="w-16 h-16 rounded-full bg-[#F3EFEA] text-[#3A5A40] flex items-center justify-center mx-auto">
                    <ShoppingBag size={28} />
                </div>
                <h1 className="mt-6 font-serif text-3xl sm:text-4xl font-semibold text-[#1F2937]">
                    Your Shopping Bag is Empty
                </h1>
                <p className="mt-2 text-sm text-[#6B7280] max-w-md mx-auto">
                    Explore gentle cleansers, hydrating serums, and daily sunscreens curated for glowing skin.
                </p>
                <Link
                    href="/shop"
                    className="mt-7 inline-flex items-center gap-2 bg-[#3A5A40] text-white px-7 py-3.5 rounded-full text-sm font-medium hover:bg-[#2C4631] transition-colors"
                >
                    <span>Browse Skincare</span>
                    <ArrowRight size={16} />
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1F2937]">
                        Shopping Bag
                    </h1>
                    <p className="mt-1 text-sm text-[#6B7280]">
                        {subtotal >= freeShippingThreshold
                            ? "You've unlocked free standard delivery!"
                            : `Add $${(freeShippingThreshold - subtotal).toFixed(2)} more for free delivery.`}
                    </p>
                </div>

                <button
                    type="button"
                    onClick={clearCart}
                    className="text-xs font-medium text-[#6B7280] hover:text-red-600 transition-colors"
                >
                    Clear Bag
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Cart Items List */}
                <div className="lg:col-span-8 space-y-4">
                    {items.map(({ product, quantity }) => (
                        <div
                            key={product.id}
                            className="bg-white rounded-2xl border border-[#ECE7DF] p-4 sm:p-5 flex gap-4 sm:gap-6 items-center"
                        >
                            <Link
                                href={`/shop/${product.slug}`}
                                className="relative w-20 h-24 sm:w-24 sm:h-28 rounded-xl overflow-hidden bg-[#F3EFEA] shrink-0"
                            >
                                <Image
                                    src={product.image}
                                    alt={product.name}
                                    fill
                                    sizes="120px"
                                    className="object-cover"
                                />
                            </Link>

                            <div className="flex-grow min-w-0">
                                <div className="flex items-start justify-between gap-2">
                                    <div>
                                        <p className="text-[11px] uppercase tracking-wider text-[#6B7280]">
                                            {product.category} • {product.volume}
                                        </p>
                                        <Link href={`/shop/${product.slug}`}>
                                            <h2 className="font-serif text-lg sm:text-xl font-semibold text-[#1F2937] hover:text-[#3A5A40] truncate">
                                                {product.name}
                                            </h2>
                                        </Link>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => removeFromCart(product.id)}
                                        className="p-1.5 text-[#9CA3AF] hover:text-red-600 transition-colors"
                                        aria-label={`Remove ${product.name}`}
                                    >
                                        <Trash2 size={17} />
                                    </button>
                                </div>

                                <div className="mt-4 flex items-center justify-between">
                                    {/* Quantity Controls */}
                                    <div className="inline-flex items-center border border-[#D8D1C7] rounded-full px-2.5 py-1 bg-[#FAF9F6]">
                                        <button
                                            type="button"
                                            onClick={() => updateQuantity(product.id, quantity - 1)}
                                            className="p-1 text-[#374151] hover:text-[#3A5A40]"
                                            aria-label="Decrease quantity"
                                        >
                                            <Minus size={14} />
                                        </button>
                                        <span className="px-3 text-xs sm:text-sm font-semibold text-[#1F2937]">
                                            {quantity}
                                        </span>
                                        <button
                                            type="button"
                                            onClick={() => updateQuantity(product.id, quantity + 1)}
                                            className="p-1 text-[#374151] hover:text-[#3A5A40]"
                                            aria-label="Increase quantity"
                                        >
                                            <Plus size={14} />
                                        </button>
                                    </div>

                                    {/* Line Total */}
                                    <span className="text-sm sm:text-base font-semibold text-[#1F2937]">
                                        ${(product.price * quantity).toFixed(2)}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}

                    <div className="pt-2">
                        <Link
                            href="/shop"
                            className="inline-flex items-center gap-2 text-sm font-medium text-[#3A5A40] hover:underline"
                        >
                            <ArrowLeft size={16} />
                            <span>Continue Shopping</span>
                        </Link>
                    </div>
                </div>

                {/* Order Summary Box */}
                <div className="lg:col-span-4 bg-white rounded-2xl border border-[#ECE7DF] p-6 sticky top-24">
                    <h2 className="font-serif text-2xl font-semibold text-[#1F2937]">
                        Order Summary
                    </h2>

                    <div className="mt-5 space-y-3 text-sm">
                        <div className="flex justify-between text-[#4B5563]">
                            <span>Subtotal</span>
                            <span className="font-medium text-[#1F2937]">
                                ${subtotal.toFixed(2)}
                            </span>
                        </div>
                        <div className="flex justify-between text-[#4B5563]">
                            <span>Estimated Delivery</span>
                            <span className="font-medium text-[#1F2937]">
                                {shippingFee === 0 ? "Free" : `$${shippingFee.toFixed(2)}`}
                            </span>
                        </div>
                        <div className="pt-3 border-t border-[#ECE7DF] flex justify-between text-base font-semibold text-[#1F2937]">
                            <span>Total (USD)</span>
                            <span>${total.toFixed(2)}</span>
                        </div>
                    </div>

                    <Link
                        href="/checkout"
                        className="mt-6 w-full inline-flex items-center justify-center gap-2 bg-[#3A5A40] text-white px-6 py-3.5 rounded-full text-sm font-medium hover:bg-[#2C4631] transition-colors"
                    >
                        <span>Proceed to Checkout</span>
                        <ArrowRight size={16} />
                    </Link>

                    <p className="mt-4 text-[11px] text-[#6B7280] text-center">
                        Cash on Delivery & ABA Pay / KHQR supported across Cambodia.
                    </p>
                </div>
            </div>
        </div>
    );
}