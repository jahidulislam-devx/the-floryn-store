"use client";

import { useEffect, useState, FormEvent } from "react";
import {
    Lock,
    Package,
    ShoppingBag,
    Plus,
    Trash2,
    CheckCircle2,
    LogOut,
    RotateCcw,
} from "lucide-react";
import { useProducts } from "@/context/ProductContext";
import { Category, SkinType } from "@/types";
import { CartItem } from "@/context/CartContext";

interface StoredOrder {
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
    status?: "Pending" | "Confirmed" | "Delivered";
    createdAt: string;
}

const ADMIN_PASSCODE = "floryn2026";
const ORDERS_STORAGE_KEY = "floryn_store_orders_v1";

export default function AdminDashboardPage() {
    const { products, addProduct, toggleStock, deleteProduct, resetProducts } =
        useProducts();

    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [passcodeInput, setPasscodeInput] = useState("");
    const [authError, setAuthError] = useState("");

    const [activeTab, setActiveTab] = useState<"orders" | "products">("orders");
    const [orders, setOrders] = useState<StoredOrder[]>([]);

    // New Product Form State
    const [name, setName] = useState("");
    const [brand, setBrand] = useState("Floryn Botanicals");
    const [category, setCategory] = useState<Category>("Serum");
    const [price, setPrice] = useState("");
    const [volume, setVolume] = useState("30ml");
    const [image, setImage] = useState(
        "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80"
    );
    const [shortDescription, setShortDescription] = useState("");
    const [description, setDescription] = useState("");
    const [ingredientsText, setIngredientsText] = useState("");
    const [howToUse, setHowToUse] = useState("");
    const [selectedSkinTypes, setSelectedSkinTypes] = useState<SkinType[]>([
        "All Skin Types",
    ]);
    const [featured, setFeatured] = useState(true);
    const [productAddedMsg, setProductAddedMsg] = useState(false);

    useEffect(() => {
        const savedAuth = sessionStorage.getItem("floryn_admin_auth");
        if (savedAuth === "true") {
            setIsAuthenticated(true);
        }

        try {
            const rawOrders = localStorage.getItem(ORDERS_STORAGE_KEY);
            if (rawOrders) {
                const parsed: StoredOrder[] = JSON.parse(rawOrders);
                setOrders(
                    parsed.map((o) => ({
                        ...o,
                        status: o.status || "Pending",
                    }))
                );
            }
        } catch (err) {
            console.error("Failed to load orders:", err);
        }
    }, []);

    const handleLogin = (e: FormEvent) => {
        e.preventDefault();
        if (passcodeInput === ADMIN_PASSCODE) {
            setIsAuthenticated(true);
            sessionStorage.setItem("floryn_admin_auth", "true");
            setAuthError("");
        } else {
            setAuthError("Incorrect passcode. Try again.");
        }
    };

    const handleLogout = () => {
        setIsAuthenticated(false);
        sessionStorage.removeItem("floryn_admin_auth");
    };

    const updateOrderStatus = (
        orderId: string,
        newStatus: "Pending" | "Confirmed" | "Delivered"
    ) => {
        const updated = orders.map((order) =>
            order.orderId === orderId ? { ...order, status: newStatus } : order
        );
        setOrders(updated);
        localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(updated));
    };

    const handleSkinTypeToggle = (type: SkinType) => {
        setSelectedSkinTypes((prev) =>
            prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
        );
    };

    const handleAddProduct = (e: FormEvent) => {
        e.preventDefault();
        const numericPrice = parseFloat(price);
        if (!name.trim() || isNaN(numericPrice) || numericPrice <= 0) return;

        addProduct({
            name: name.trim(),
            brand: brand.trim() || "Floryn Botanicals",
            category,
            skinType:
                selectedSkinTypes.length > 0 ? selectedSkinTypes : ["All Skin Types"],
            price: numericPrice,
            volume: volume.trim() || "50ml",
            image:
                image.trim() ||
                "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=800&q=80",
            shortDescription:
                shortDescription.trim() || "Gentle daily skincare essential.",
            description:
                description.trim() ||
                shortDescription.trim() ||
                "Curated gentle formula for healthy glowing skin.",
            keyIngredients: ingredientsText
                .split(",")
                .map((s) => s.trim())
                .filter(Boolean),
            howToUse:
                howToUse.trim() ||
                "Apply evenly onto clean skin morning and night.",
            inStock: true,
            featured,
        });

        setName("");
        setPrice("");
        setShortDescription("");
        setDescription("");
        setIngredientsText("");
        setHowToUse("");
        setProductAddedMsg(true);
        setTimeout(() => setProductAddedMsg(false), 3000);
    };

    if (!isAuthenticated) {
        return (
            <div className="max-w-md mx-auto px-4 py-20">
                <div className="bg-white rounded-3xl border border-[#ECE7DF] p-8 text-center">
                    <div className="w-12 h-12 rounded-full bg-[#F3EFEA] text-[#3A5A40] flex items-center justify-center mx-auto">
                        <Lock size={22} />
                    </div>
                    <h1 className="mt-4 font-serif text-3xl font-semibold text-[#1F2937]">
                        Store Owner Access
                    </h1>
                    <p className="mt-1.5 text-xs text-[#6B7280]">
                        Enter the admin passcode to manage The Floryn Store orders and products.
                    </p>

                    <form onSubmit={handleLogin} className="mt-6 space-y-4 text-left">
                        <div>
                            <label className="block text-xs font-medium text-[#374151] mb-1">
                                Passcode
                            </label>
                            <input
                                type="password"
                                value={passcodeInput}
                                onChange={(e) => setPasscodeInput(e.target.value)}
                                placeholder="Enter passcode (default: floryn2026)"
                                className="w-full px-4 py-2.5 text-sm rounded-xl border border-[#E5E0D8] bg-[#FAF9F6] focus:outline-none focus:border-[#3A5A40]"
                            />
                        </div>
                        {authError && (
                            <p className="text-xs text-red-600">{authError}</p>
                        )}
                        <button
                            type="submit"
                            className="w-full bg-[#3A5A40] text-white py-3 rounded-full text-sm font-medium hover:bg-[#2C4631]"
                        >
                            Unlock Dashboard
                        </button>
                    </form>
                </div>
            </div>
        );
    }

    const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#ECE7DF]">
                <div>
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3A5A40]">
                        The Floryn Store • Admin
                    </span>
                    <h1 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-[#1F2937]">
                        Store Dashboard
                    </h1>
                </div>

                <button
                    onClick={handleLogout}
                    className="inline-flex items-center gap-1.5 text-xs font-medium px-4 py-2 rounded-full border border-[#D8D1C7] text-[#374151] hover:bg-white self-start"
                >
                    <LogOut size={14} />
                    <span>Lock Dashboard</span>
                </button>
            </div>

            {/* Quick Stats */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-white rounded-2xl border border-[#ECE7DF] p-5">
                    <p className="text-xs text-[#6B7280]">Total Orders</p>
                    <p className="mt-1 text-2xl font-semibold text-[#1F2937]">{orders.length}</p>
                </div>
                <div className="bg-white rounded-2xl border border-[#ECE7DF] p-5">
                    <p className="text-xs text-[#6B7280]">Total Sales (USD)</p>
                    <p className="mt-1 text-2xl font-semibold text-[#3A5A40]">
                        ${totalRevenue.toFixed(2)}
                    </p>
                </div>
                <div className="bg-white rounded-2xl border border-[#ECE7DF] p-5">
                    <p className="text-xs text-[#6B7280]">Active Products</p>
                    <p className="mt-1 text-2xl font-semibold text-[#1F2937]">
                        {products.filter((p) => p.inStock).length} / {products.length}
                    </p>
                </div>
            </div>

            {/* Tabs */}
            <div className="mt-8 flex items-center gap-3 border-b border-[#ECE7DF] pb-4">
                <button
                    onClick={() => setActiveTab("orders")}
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-colors ${activeTab === "orders"
                            ? "bg-[#3A5A40] text-white"
                            : "bg-white border border-[#ECE7DF] text-[#374151]"
                        }`}
                >
                    <ShoppingBag size={16} />
                    <span>Customer Orders ({orders.length})</span>
                </button>

                <button
                    onClick={() => setActiveTab("products")}
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-colors ${activeTab === "products"
                            ? "bg-[#3A5A40] text-white"
                            : "bg-white border border-[#ECE7DF] text-[#374151]"
                        }`}
                >
                    <Package size={16} />
                    <span>Manage Products ({products.length})</span>
                </button>
            </div>

            {/* Tab 1: Orders */}
            {activeTab === "orders" && (
                <div className="mt-6 space-y-4">
                    {orders.length === 0 ? (
                        <div className="bg-white rounded-2xl border border-[#ECE7DF] p-12 text-center">
                            <p className="font-serif text-2xl font-semibold text-[#1F2937]">
                                No orders yet
                            </p>
                            <p className="mt-1 text-sm text-[#6B7280]">
                                Orders placed through the checkout page will appear here automatically.
                            </p>
                        </div>
                    ) : (
                        orders.map((order) => (
                            <div
                                key={order.orderId}
                                className="bg-white rounded-2xl border border-[#ECE7DF] p-6"
                            >
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#F3EFEA]">
                                    <div>
                                        <div className="flex items-center gap-2.5">
                                            <span className="text-sm font-semibold text-[#1F2937]">
                                                {order.orderId}
                                            </span>
                                            <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#F3EFEA] text-[#2C3E2D] font-medium">
                                                {order.paymentMethod === "COD" ? "COD" : "ABA / KHQR"}
                                            </span>
                                        </div>
                                        <p className="text-xs text-[#6B7280] mt-1">
                                            {new Date(order.createdAt).toLocaleString()}
                                        </p>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <label className="text-xs text-[#6B7280]">Status:</label>
                                        <select
                                            value={order.status || "Pending"}
                                            onChange={(e) =>
                                                updateOrderStatus(
                                                    order.orderId,
                                                    e.target.value as "Pending" | "Confirmed" | "Delivered"
                                                )
                                            }
                                            className="text-xs font-medium px-3 py-1.5 rounded-full border border-[#D8D1C7] bg-[#FAF9F6]"
                                        >
                                            <option value="Pending">Pending</option>
                                            <option value="Confirmed">Confirmed</option>
                                            <option value="Delivered">Delivered</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                                    <div>
                                        <p className="font-semibold text-[#1F2937]">
                                            {order.customerName} ({order.phone})
                                        </p>
                                        <p className="text-xs text-[#4B5563] mt-1">
                                            {order.address}, {order.city}
                                        </p>
                                        {order.note && (
                                            <p className="text-xs text-[#6B7280] mt-1 italic">
                                                Note: {order.note}
                                            </p>
                                        )}
                                    </div>

                                    <div className="space-y-1 text-xs">
                                        {order.items.map(({ product, quantity }) => (
                                            <div key={product.id} className="flex justify-between text-[#374151]">
                                                <span>
                                                    {product.name} × {quantity}
                                                </span>
                                                <span>${(product.price * quantity).toFixed(2)}</span>
                                            </div>
                                        ))}
                                        <div className="pt-2 border-t border-[#F3EFEA] flex justify-between text-sm font-semibold text-[#1F2937]">
                                            <span>Total Paid / Due</span>
                                            <span>${order.total.toFixed(2)}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            )}

            {/* Tab 2: Products */}
            {activeTab === "products" && (
                <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* Add Product Form */}
                    <div className="lg:col-span-5 bg-white rounded-2xl border border-[#ECE7DF] p-6">
                        <h2 className="font-serif text-2xl font-semibold text-[#1F2937] mb-4">
                            Add New Product
                        </h2>

                        {productAddedMsg && (
                            <div className="mb-4 p-3 rounded-xl bg-[#E6ECE5] text-[#2C3E2D] text-xs flex items-center gap-2">
                                <CheckCircle2 size={16} />
                                <span>Product added to The Floryn Store!</span>
                            </div>
                        )}

                        <form onSubmit={handleAddProduct} className="space-y-3.5 text-sm">
                            <div>
                                <label className="block text-xs font-medium text-[#374151] mb-1">
                                    Product Name *
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="e.g. Snail Mucin Repair Essence"
                                    className="w-full px-3.5 py-2 rounded-xl border border-[#E5E0D8] bg-[#FAF9F6]"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-xs font-medium text-[#374151] mb-1">
                                        Category
                                    </label>
                                    <select
                                        value={category}
                                        onChange={(e) => setCategory(e.target.value as Category)}
                                        className="w-full px-3 py-2 rounded-xl border border-[#E5E0D8] bg-[#FAF9F6]"
                                    >
                                        <option value="Cleanser">Cleanser</option>
                                        <option value="Toner">Toner</option>
                                        <option value="Serum">Serum</option>
                                        <option value="Moisturizer">Moisturizer</option>
                                        <option value="Sunscreen">Sunscreen</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-xs font-medium text-[#374151] mb-1">
                                        Price (USD) *
                                    </label>
                                    <input
                                        type="number"
                                        step="0.01"
                                        required
                                        value={price}
                                        onChange={(e) => setPrice(e.target.value)}
                                        placeholder="18.50"
                                        className="w-full px-3.5 py-2 rounded-xl border border-[#E5E0D8] bg-[#FAF9F6]"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-xs font-medium text-[#374151] mb-1">
                                        Brand
                                    </label>
                                    <input
                                        type="text"
                                        value={brand}
                                        onChange={(e) => setBrand(e.target.value)}
                                        className="w-full px-3.5 py-2 rounded-xl border border-[#E5E0D8] bg-[#FAF9F6]"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-medium text-[#374151] mb-1">
                                        Volume
                                    </label>
                                    <input
                                        type="text"
                                        value={volume}
                                        onChange={(e) => setVolume(e.target.value)}
                                        placeholder="50ml"
                                        className="w-full px-3.5 py-2 rounded-xl border border-[#E5E0D8] bg-[#FAF9F6]"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-medium text-[#374151] mb-1">
                                    Image URL (Unsplash)
                                </label>
                                <input
                                    type="url"
                                    value={image}
                                    onChange={(e) => setImage(e.target.value)}
                                    className="w-full px-3.5 py-2 rounded-xl border border-[#E5E0D8] bg-[#FAF9F6] text-xs"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-medium text-[#374151] mb-1">
                                    Suitable Skin Types
                                </label>
                                <div className="flex flex-wrap gap-1.5">
                                    {(
                                        [
                                            "All Skin Types",
                                            "Oily",
                                            "Dry",
                                            "Sensitive",
                                            "Combination",
                                        ] as SkinType[]
                                    ).map((st) => (
                                        <button
                                            type="button"
                                            key={st}
                                            onClick={() => handleSkinTypeToggle(st)}
                                            className={`text-xs px-2.5 py-1 rounded-full border ${selectedSkinTypes.includes(st)
                                                    ? "bg-[#3A5A40] text-white border-[#3A5A40]"
                                                    : "bg-[#FAF9F6] text-[#4B5563] border-[#E5E0D8]"
                                                }`}
                                        >
                                            {st}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-medium text-[#374151] mb-1">
                                    Short Summary
                                </label>
                                <input
                                    type="text"
                                    value={shortDescription}
                                    onChange={(e) => setShortDescription(e.target.value)}
                                    placeholder="One-line highlight..."
                                    className="w-full px-3.5 py-2 rounded-xl border border-[#E5E0D8] bg-[#FAF9F6]"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-medium text-[#374151] mb-1">
                                    Key Ingredients (comma separated)
                                </label>
                                <input
                                    type="text"
                                    value={ingredientsText}
                                    onChange={(e) => setIngredientsText(e.target.value)}
                                    placeholder="Centella, Panthenol, Hyaluronic Acid"
                                    className="w-full px-3.5 py-2 rounded-xl border border-[#E5E0D8] bg-[#FAF9F6]"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-medium text-[#374151] mb-1">
                                    How to Use
                                </label>
                                <input
                                    type="text"
                                    value={howToUse}
                                    onChange={(e) => setHowToUse(e.target.value)}
                                    placeholder="Apply 2-3 drops after toner..."
                                    className="w-full px-3.5 py-2 rounded-xl border border-[#E5E0D8] bg-[#FAF9F6]"
                                />
                            </div>

                            <label className="flex items-center gap-2 text-xs text-[#374151] pt-1">
                                <input
                                    type="checkbox"
                                    checked={featured}
                                    onChange={(e) => setFeatured(e.target.checked)}
                                />
                                <span>Show in Home Page &quot;Customer Favorites&quot;</span>
                            </label>

                            <button
                                type="submit"
                                className="w-full inline-flex items-center justify-center gap-2 bg-[#3A5A40] text-white py-3 rounded-full text-sm font-medium hover:bg-[#2C4631]"
                            >
                                <Plus size={16} />
                                <span>Publish Product</span>
                            </button>
                        </form>
                    </div>

                    {/* Existing Products List */}
                    <div className="lg:col-span-7 space-y-3">
                        <div className="flex items-center justify-between mb-2">
                            <h2 className="font-serif text-2xl font-semibold text-[#1F2937]">
                                Catalog Inventory
                            </h2>
                            <button
                                type="button"
                                onClick={resetProducts}
                                className="inline-flex items-center gap-1 text-xs text-[#6B7280] hover:text-[#1F2937]"
                            >
                                <RotateCcw size={13} />
                                <span>Reset Defaults</span>
                            </button>
                        </div>

                        {products.map((product) => (
                            <div
                                key={product.id}
                                className="bg-white rounded-2xl border border-[#ECE7DF] p-4 flex items-center justify-between gap-4"
                            >
                                <div>
                                    <p className="text-xs text-[#6B7280]">
                                        {product.category} • {product.volume}
                                    </p>
                                    <h3 className="font-serif text-lg font-semibold text-[#1F2937]">
                                        {product.name}
                                    </h3>
                                    <p className="text-sm font-semibold text-[#3A5A40]">
                                        ${product.price.toFixed(2)}
                                    </p>
                                </div>

                                <div className="flex items-center gap-2">
                                    <button
                                        type="button"
                                        onClick={() => toggleStock(product.id)}
                                        className={`text-xs font-medium px-3 py-1.5 rounded-full transition-colors ${product.inStock
                                                ? "bg-[#E6ECE5] text-[#2C3E2D]"
                                                : "bg-red-100 text-red-700"
                                            }`}
                                    >
                                        {product.inStock ? "In Stock" : "Sold Out"}
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => deleteProduct(product.id)}
                                        className="p-2 text-[#9CA3AF] hover:text-red-600"
                                        aria-label={`Delete ${product.name}`}
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}