import Link from "next/link";
import { Sparkles, HeartHandshake, Leaf } from "lucide-react";

export default function AboutPage() {
    return (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
            <div className="max-w-2xl">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3A5A40]">
                    Our Story
                </span>
                <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-semibold text-[#1F2937]">
                    Thoughtful Skincare for Everyday Radiance
                </h1>
                <p className="mt-5 text-base text-[#4B5563] leading-relaxed">
                    <strong>The Floryn Store</strong> was created with a simple mission: to make gentle, trustworthy, and effective skincare easy to find across Cambodia. We carefully select formulas that respect the skin barrier and suit warm, humid weather.
                </p>
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white rounded-2xl border border-[#ECE7DF] p-6">
                    <div className="w-10 h-10 rounded-full bg-[#F3EFEA] text-[#3A5A40] flex items-center justify-center">
                        <HeartHandshake size={20} />
                    </div>
                    <h2 className="mt-4 font-serif text-xl font-semibold text-[#1F2937]">
                        Trusted Authenticity
                    </h2>
                    <p className="mt-2 text-sm text-[#6B7280] leading-relaxed">
                        Every product is verified for authenticity and freshness so you can build your routine with complete confidence.
                    </p>
                </div>

                <div className="bg-white rounded-2xl border border-[#ECE7DF] p-6">
                    <div className="w-10 h-10 rounded-full bg-[#F3EFEA] text-[#3A5A40] flex items-center justify-center">
                        <Leaf size={20} />
                    </div>
                    <h2 className="mt-4 font-serif text-xl font-semibold text-[#1F2937]">
                        Gentle Ingredients
                    </h2>
                    <p className="mt-2 text-sm text-[#6B7280] leading-relaxed">
                        We highlight soothing botanicals, barrier-supporting ceramides, and proven actives without unnecessary harshness.
                    </p>
                </div>

                <div className="bg-white rounded-2xl border border-[#ECE7DF] p-6">
                    <div className="w-10 h-10 rounded-full bg-[#F3EFEA] text-[#3A5A40] flex items-center justify-center">
                        <Sparkles size={20} />
                    </div>
                    <h2 className="mt-4 font-serif text-xl font-semibold text-[#1F2937]">
                        Personal Care
                    </h2>
                    <p className="mt-2 text-sm text-[#6B7280] leading-relaxed">
                        Whether you are starting a 3-step routine or looking for the right serum, we are here to help you choose.
                    </p>
                </div>
            </div>

            <div className="mt-12 bg-[#F3EFEA] rounded-3xl p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                <div>
                    <h3 className="font-serif text-2xl font-semibold text-[#1F2937]">
                        Ready to find your daily essentials?
                    </h3>
                    <p className="mt-1 text-sm text-[#4B5563]">
                        Browse our full collection or reach out for skincare recommendations.
                    </p>
                </div>
                <div className="flex gap-3">
                    <Link
                        href="/shop"
                        className="bg-[#3A5A40] text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-[#2C4631]"
                    >
                        Shop Now
                    </Link>
                    <Link
                        href="/contact"
                        className="bg-white text-[#1F2937] border border-[#D8D1C7] px-6 py-3 rounded-full text-sm font-medium hover:bg-[#FAF9F6]"
                    >
                        Contact Us
                    </Link>
                </div>
            </div>
        </div>
    );
}