
"use client";

import Link from "next/link";
import { useState } from "react";
import { ShoppingBag, Search, Menu, X } from "lucide-react";
import { useCart } from "@/context/CartContext";

const navLinks = [
    { name: "Home", href: "/" },
    { name: "Shop", href: "/shop" },
    { name: "Skin Advisor", href: "/advisor" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
];

export default function Navbar() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { totalItems } = useCart();

    return (
        <header className="sticky top-0 z-50 bg-[#FAF9F6]/90 backdrop-blur-md border-b border-[#E7E2DA]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="md:hidden p-2 text-[#1F2937] hover:text-[#3A5A40]"
                        aria-label="Toggle Menu"
                        aria-expanded={mobileMenuOpen}
                    >
                        {mobileMenuOpen ? (
                            <X size={24} />
                        ) : (
                            <Menu size={24} />
                        )}
                    </button>

                    {/* Brand Logo */}
                    <Link
                        href="/"
                        className="flex flex-col items-center md:items-start"
                    >
                        <span className="font-serif text-2xl sm:text-3xl font-semibold tracking-wide text-[#2C3E2D]">
                            The Floryn Store
                        </span>
                        <span className="text-[10px] uppercase tracking-[0.25em] text-[#6B7280]">
                            Botanical Skincare
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="text-sm font-medium text-[#374151] hover:text-[#3A5A40] transition-colors"
                            >
                                {link.name}
                            </Link>
                        ))}
                    </nav>

                    {/* Right Icons */}
                    <div className="flex items-center space-x-4">
                        <Link
                            href="/shop"
                            className="p-2 text-[#374151] hover:text-[#3A5A40] transition-colors"
                            aria-label="Search Products"
                        >
                            <Search size={20} />
                        </Link>

                        <Link
                            href="/cart"
                            className="relative p-2 text-[#374151] hover:text-[#3A5A40] transition-colors"
                            aria-label="Shopping Cart"
                        >
                            <ShoppingBag size={20} />

                            <span className="absolute top-1 right-0.5 h-4 w-4 rounded-full bg-[#3A5A40] text-white text-[10px] font-medium flex items-center justify-center">
                                {totalItems}
                            </span>
                        </Link>
                    </div>
                </div>
            </div>

            {/* Mobile Dropdown Menu */}
            {mobileMenuOpen && (
                <div className="absolute top-full left-0 z-50 w-full md:hidden bg-[#FAF9F6] border-b border-[#E7E2DA] px-4 pt-2 pb-6 space-y-3 shadow-md">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className="block py-2 text-base font-medium text-[#374151] hover:text-[#3A5A40] transition-colors"
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>
            )}
        </header>
    );
}
