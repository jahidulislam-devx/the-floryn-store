"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { CheckCircle2, ArrowLeft, ShieldCheck } from "lucide-react";
import { useCart, CartItem } from "@/context/CartContext";

interface CompletedOrder {
    orderId: string;
    customerName: string;
    phone: string;
    city: string;
    address: string;
    paymentMethod: "COD" | "ABA_KHQR";
    note: string;
    items: CartItem[];
    subtotal: number;
    deliveryFee: number;
    total: number;
    createdAt: string;
}

const cambodiaCities = [
    "Phnom Penh",
    "Siem Reap",
    "Battambang",
    "Sihanoukville (Preah Sihanouk)",
    "Kampong Cham",
    "Kampot",
    "Other Province",
];

export default function CheckoutPage() {
    const { items, subtotal, clearCart } = useCart();

    const [customerName, setCustomerName] = useState("");
    const [phone, setPhone] = useState("");
    const [city, setCity] = useState("Phnom Penh");
    const [address, setAddress] = useState("");
    const [paymentMethod, setPaymentMethod] = useState<"COD" | "ABA_KHQR">("COD");
    const [note, setNote] = useState("");
    const [error, setError] = useState("");
    const [completedOrder, setCompletedOrder] = useState<CompletedOrder | null>(null);

    const deliveryFee =
        items.length === 0 ? 0 : subtotal >= 35 ? 0 : city === "Phnom Penh" ? 1.5 : 2.5;
    const total = subtotal + deliveryFee;

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (!customerName.trim() || !phone.trim() || !address.trim()) {
            setError("Please fill in your full name, phone number, and delivery address.");
            return;
        }

        setError("");

        const orderData: CompletedOrder = {
            orderId: `FLN-${Math.floor(100000 + Math.random() * 900000)}`,
            customerName: customerName.trim(),
            phone: phone.trim(),
            city,
            address: address.trim(),
            paymentMethod,
            note: note.trim(),
            items,
            subtotal,
            deliveryFee,
            total,
            createdAt: new Date().toISOString(),
        };

        try {
            const existingRaw = localStorage.getItem("floryn_store_orders_v1");
            const existingOrders: CompletedOrder[] = existingRaw ? JSON.parse(existingRaw) : [];
            localStorage.setItem(
                "floryn_store_orders_v1",
                JSON.stringify([orderData, ...existingOrders])
            );
        } catch (err) {
            console.error("Failed to save order:", err);
        }

        setCompletedOrder(orderData);
        clearCart();
    };

    if (completedOrder) {
        return (
            <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16">
                <div className="bg-white rounded-3xl border border-[#ECE7DF] p-8 text-center">
                    <div className="w-16 h-16 rounded-full bg-[#E6ECE5] text-[#2C3E2D] flex items-center justify-center mx-auto">
                        <CheckCircle2 size={32} />
                    </div>
                    <span className="mt-5 inline-block text-xs font-semibold uppercase tracking-widest text-[#3A5A40]">
                        Order Confirmed
                    </span>
                    <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#1F2937]">
                        Thank You, {completedOrder.customerName}!
                    </h1>
                    <p className="mt-2 text-sm text-[#6B7280]">
                        Order ID: <strong className="text-[#1F2937]">{completedOrder.orderId}</strong> • The Floryn Store team will contact you shortly via phone or Telegram to confirm delivery.
                    </p>

                    <div className="mt-8 text-left bg-[#FAF9F6] rounded-2xl p-5 border border-[#ECE7DF] space-y-2 text-sm">
                        <div className="flex justify-between">
                            <span className="text-[#6B7280]">Delivery Location:</span>
                            <span className="font-medium text-[#1F2937]">
                                {completedOrder.address}, {completedOrder.city}
                            </span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-[#6B7280]">Payment Method:</span>
                            <span className="font-medium text-[#1F2937]">
                                {completedOrder.paymentMethod === "COD"
                                    ? "Cash on Delivery (COD)"
                                    : "ABA Pay / KHQR"}
                            </span>
                        </div>
                        <div className="flex justify-between pt-2 border-t border-[#E7E2DA]">
                            <span className="font-semibold text-[#1F2937]">Total Amount:</span>
                            <span className="font-semibold text-[#2C3E2D]">
                                ${completedOrder.total.toFixed(2)}
                            </span>
                        </div>
                    </div>

                    <Link
                        href="/shop"
                        className="mt-8 inline-flex items-center justify-center bg-[#3A5A40] text-white px-7 py-3.5 rounded-full text-sm font-medium hover:bg-[#2C4631] transition-colors"
                    >
                        Continue Shopping
                    </Link>
                </div>
            </div>
        );
    }

    if (items.length === 0) {
        return (
            <div className="max-w-2xl mx-auto px-4 py-20 text-center">
                <h1 className="font-serif text-3xl font-semibold text-[#1F2937]">
                    Nothing to Checkout Yet
                </h1>
                <p className="mt-2 text-sm text-[#6B7280]">
                    Please add at least one skincare item to your bag before proceeding to checkout.
                </p>
                <Link
                    href="/shop"
                    className="mt-6 inline-flex items-center gap-2 bg-[#3A5A40] text-white px-6 py-3 rounded-full text-sm font-medium"
                >
                    <ArrowLeft size={16} />
                    <span>Go to Shop</span>
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <Link
                href="/cart"
                className="inline-flex items-center gap-2 text-sm text-[#6B7280] hover:text-[#3A5A40] mb-8"
            >
                <ArrowLeft size={16} />
                <span>Back to Shopping Bag</span>
            </Link>

            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1F2937] mb-8">
                Checkout
            </h1>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Customer & Delivery Details */}
                <div className="lg:col-span-7 bg-white rounded-2xl border border-[#ECE7DF] p-6 sm:p-8 space-y-5">
                    <h2 className="font-serif text-2xl font-semibold text-[#1F2937]">
                        Delivery Information
                    </h2>

                    {error && (
                        <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
                            {error}
                        </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-medium text-[#374151] mb-1.5">
                                Full Name *
                            </label>
                            <input
                                type="text"
                                value={customerName}
                                onChange={(e) => setCustomerName(e.target.value)}
                                placeholder="e.g. Sokha Chan"
                                className="w-full px-4 py-2.5 text-sm rounded-xl border border-[#E5E0D8] bg-[#FAF9F6] focus:outline-none focus:border-[#3A5A40]"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-medium text-[#374151] mb-1.5">
                                Phone / Telegram Number *
                            </label>
                            <input
                                type="tel"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                placeholder="e.g. +855 12 345 678"
                                className="w-full px-4 py-2.5 text-sm rounded-xl border border-[#E5E0D8] bg-[#FAF9F6] focus:outline-none focus:border-[#3A5A40]"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-medium text-[#374151] mb-1.5">
                            City / Province *
                        </label>
                        <select
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                            className="w-full px-4 py-2.5 text-sm rounded-xl border border-[#E5E0D8] bg-[#FAF9F6] focus:outline-none focus:border-[#3A5A40]"
                        >
                            {cambodiaCities.map((c) => (
                                <option key={c} value={c}>
                                    {c}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-xs font-medium text-[#374151] mb-1.5">
                            Street Address / Sangkat / Khan *
                        </label>
                        <input
                            type="text"
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            placeholder="House/Street number, Sangkat, Khan..."
                            className="w-full px-4 py-2.5 text-sm rounded-xl border border-[#E5E0D8] bg-[#FAF9F6] focus:outline-none focus:border-[#3A5A40]"
                        />
                    </div>

                    {/* Payment Method */}
                    <div className="pt-2">
                        <label className="block text-xs font-medium text-[#374151] mb-2.5">
                            Payment Method
                        </label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <button
                                type="button"
                                onClick={() => setPaymentMethod("COD")}
                                className={`p-4 rounded-xl border text-left transition-all ${paymentMethod === "COD"
                                        ? "border-[#3A5A40] bg-[#F3EFEA]"
                                        : "border-[#E5E0D8] bg-white"
                                    }`}
                            >
                                <div className="text-sm font-semibold text-[#1F2937]">
                                    Cash on Delivery (COD)
                                </div>
                                <p className="text-xs text-[#6B7280] mt-0.5">
                                    Pay in USD or KHR when rider arrives
                                </p>
                            </button>

                            <button
                                type="button"
                                onClick={() => setPaymentMethod("ABA_KHQR")}
                                className={`p-4 rounded-xl border text-left transition-all ${paymentMethod === "ABA_KHQR"
                                        ? "border-[#3A5A40] bg-[#F3EFEA]"
                                        : "border-[#E5E0D8] bg-white"
                                    }`}
                            >
                                <div className="text-sm font-semibold text-[#1F2937]">
                                    ABA Pay / KHQR Transfer
                                </div>
                                <p className="text-xs text-[#6B7280] mt-0.5">
                                    QR details shared upon order confirmation
                                </p>
                            </button>
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-medium text-[#374151] mb-1.5">
                            Delivery Note (Optional)
                        </label>
                        <textarea
                            rows={2}
                            value={note}
                            onChange={(e) => setNote(e.target.value)}
                            placeholder="Preferred delivery time or Telegram username..."
                            className="w-full px-4 py-2.5 text-sm rounded-xl border border-[#E5E0D8] bg-[#FAF9F6] focus:outline-none focus:border-[#3A5A40]"
                        />
                    </div>
                </div>

                {/* Order Summary */}
                <div className="lg:col-span-5 bg-white rounded-2xl border border-[#ECE7DF] p-6 sm:p-8 sticky top-24">
                    <h2 className="font-serif text-2xl font-semibold text-[#1F2937] mb-5">
                        Your Order ({items.reduce((acc, i) => acc + i.quantity, 0)})
                    </h2>

                    <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                        {items.map(({ product, quantity }) => (
                            <div key={product.id} className="flex justify-between text-sm">
                                <span className="text-[#374151]">
                                    {product.name}{" "}
                                    <strong className="text-[#6B7280]">× {quantity}</strong>
                                </span>
                                <span className="font-medium text-[#1F2937]">
                                    ${(product.price * quantity).toFixed(2)}
                                </span>
                            </div>
                        ))}
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#ECE7DF] space-y-2.5 text-sm">
                        <div className="flex justify-between text-[#4B5563]">
                            <span>Subtotal</span>
                            <span>${subtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-[#4B5563]">
                            <span>Delivery ({city})</span>
                            <span>{deliveryFee === 0 ? "Free" : `$${deliveryFee.toFixed(2)}`}</span>
                        </div>
                        <div className="pt-3 border-t border-[#ECE7DF] flex justify-between text-base font-semibold text-[#1F2937]">
                            <span>Total</span>
                            <span>${total.toFixed(2)}</span>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="mt-6 w-full bg-[#3A5A40] text-white py-3.5 px-6 rounded-full text-sm font-medium hover:bg-[#2C4631] transition-colors"
                    >
                        Place Order • ${total.toFixed(2)}
                    </button>

                    <div className="mt-4 flex items-center justify-center gap-1.5 text-xs text-[#6B7280]">
                        <ShieldCheck size={15} className="text-[#3A5A40]" />
                        <span>100% Authentic Skincare Guaranteed</span>
                    </div>
                </div>
            </form>
        </div>
    );
}