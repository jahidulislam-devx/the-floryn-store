"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles, ShieldCheck, Truck } from "lucide-react";
import { useProducts } from "@/context/ProductContext";
import ProductCard from "@/components/ui/ProductCard";

const skinTypes = [
  { name: "Oily Skin", desc: "Lightweight & pore-balancing", query: "Oily" },
  { name: "Dry Skin", desc: "Deep barrier hydration", query: "Dry" },
  { name: "Sensitive Skin", desc: "Calming & fragrance-free", query: "Sensitive" },
  { name: "Combination", desc: "Harmonizing daily care", query: "Combination" },
];

export default function HomePage() {
  const { products } = useProducts();
  const featuredProducts = products.filter((item) => item.featured);

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="bg-[#F3EFEA] border-b border-[#E7E2DA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#3A5A40] bg-[#E6ECE5] px-3 py-1 rounded-full">
                Pure • Gentle • Authentic
              </span>
              <h1 className="mt-5 font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#1F2937] leading-tight">
                Nourish Your Skin, Naturally & Effortlessly.
              </h1>
              <p className="mt-5 text-base sm:text-lg text-[#4B5563] leading-relaxed max-w-lg">
                Welcome to <strong>The Floryn Store</strong>. Thoughtfully curated skincare essentials tailored for tropical weather and healthy, radiant skin across Cambodia.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 bg-[#3A5A40] text-white px-7 py-3.5 rounded-full text-sm font-medium hover:bg-[#2C4631] transition-colors"
                >
                  <span>Shop Collection</span>
                  <ArrowRight size={16} />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center px-7 py-3.5 rounded-full text-sm font-medium border border-[#CFC7BC] text-[#1F2937] hover:bg-white transition-colors"
                >
                  Our Story
                </Link>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative aspect-[4/3] lg:aspect-square rounded-3xl overflow-hidden shadow-lg bg-[#E7E2DA]">
              <Image
                src="https://images.unsplash.com/photo-1596755389378-c31d21fd1273?auto=format&fit=crop&w=1000&q=80"
                alt="The Floryn Store Skincare Collection"
                fill
                priority
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Brand Promises */}
      <section className="border-b border-[#ECE7DF] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-3">
              <div className="p-2.5 rounded-full bg-[#F3EFEA] text-[#3A5A40]">
                <ShieldCheck size={20} />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#1F2937]">100% Authentic Products</h3>
                <p className="text-xs text-[#6B7280]">Sourced directly from trusted brands</p>
              </div>
            </div>

            <div className="flex items-center justify-center md:justify-start gap-3">
              <div className="p-2.5 rounded-full bg-[#F3EFEA] text-[#3A5A40]">
                <Sparkles size={20} />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#1F2937]">Skin-Barrier Friendly</h3>
                <p className="text-xs text-[#6B7280]">Curated for humid tropical climates</p>
              </div>
            </div>

            <div className="flex items-center justify-center md:justify-start gap-3">
              <div className="p-2.5 rounded-full bg-[#F3EFEA] text-[#3A5A40]">
                <Truck size={20} />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#1F2937]">Fast Cambodia Delivery</h3>
                <p className="text-xs text-[#6B7280]">Same-day in Phnom Penh & nationwide</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Shop by Skin Type */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-xl mx-auto">
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1F2937]">
            Shop by Skin Type
          </h2>
          <p className="mt-2 text-sm text-[#6B7280]">
            Find the exact formulas your skin needs to stay balanced and glowing.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {skinTypes.map((type) => (
            <Link
              key={type.name}
              href={`/shop?skinType=${type.query}`}
              className="group p-6 rounded-2xl bg-white border border-[#ECE7DF] hover:border-[#3A5A40] transition-all text-center"
            >
              <h3 className="font-serif text-xl font-semibold text-[#1F2937] group-hover:text-[#3A5A40]">
                {type.name}
              </h3>
              <p className="mt-1.5 text-xs text-[#6B7280]">{type.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1F2937]">
              Customer Favorites
            </h2>
            <p className="mt-2 text-sm text-[#6B7280]">
              Our most-loved daily skincare essentials.
            </p>
          </div>
          <Link
            href="/shop"
            className="hidden sm:inline-flex items-center gap-1.5 text-sm font-medium text-[#3A5A40] hover:underline"
          >
            <span>View All Products</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#3A5A40]"
          >
            <span>View All Products</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}