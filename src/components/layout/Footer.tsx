import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-[#F3EFEA] border-t border-[#E7E2DA] text-[#4B5563]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Brand Info */}
                    <div>
                        <h3 className="font-serif text-2xl font-semibold text-[#2C3E2D]">
                            The Floryn Store
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed max-w-xs">
                            Authentic, gentle, and effective skincare curated with love for healthy, radiant skin across Cambodia.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-sm font-semibold uppercase tracking-wider text-[#1F2937]">
                            Explore
                        </h4>
                        <ul className="mt-4 space-y-2 text-sm">
                            <li><Link href="/shop" className="hover:text-[#3A5A40]">All Products</Link></li>
                            <li><Link href="/about" className="hover:text-[#3A5A40]">Our Story</Link></li>
                            <li><Link href="/contact" className="hover:text-[#3A5A40]">Contact & Delivery</Link></li>
                        </ul>
                    </div>

                    {/* Customer Care */}
                    <div>
                        <h4 className="text-sm font-semibold uppercase tracking-wider text-[#1F2937]">
                            Customer Care
                        </h4>
                        <ul className="mt-4 space-y-2 text-sm">
                            <li>Phnom Penh & Nationwide Delivery</li>
                            <li>ABA Pay / KHQR & Cash on Delivery</li>
                            <li>Telegram & Messenger Support</li>
                            <li>
                                <Link href="/admin" className="text-[#3A5A40] font-medium hover:underline">
                                    Store Owner Dashboard
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-10 pt-6 border-t border-[#E5DFD6] text-xs text-center text-[#6B7280]">
                    © {new Date().getFullYear()} The Floryn Store. All rights reserved.
                </div>
            </div>
        </footer>
    );
}