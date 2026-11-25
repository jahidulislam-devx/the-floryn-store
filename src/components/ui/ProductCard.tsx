import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types";
import { ShoppingBag } from "lucide-react";

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    return (
        <div className="group bg-white rounded-2xl border border-[#ECE7DF] overflow-hidden hover:shadow-md transition-all duration-300 flex flex-col">
            {/* Product Image */}
            <Link href={`/shop/${product.slug}`} className="relative aspect-[4/5] bg-[#F5F2EC] overflow-hidden">
                <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {product.originalPrice && (
                    <span className="absolute top-3 left-3 bg-[#3A5A40] text-white text-[11px] font-medium px-2.5 py-1 rounded-full">
                        Sale
                    </span>
                )}
                {!product.inStock && (
                    <span className="absolute top-3 right-3 bg-gray-800/80 text-white text-[11px] font-medium px-2.5 py-1 rounded-full">
                        Sold Out
                    </span>
                )}
            </Link>

            {/* Product Details */}
            <div className="p-4 flex flex-col flex-grow justify-between">
                <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#6B7280]">
                        {product.category} • {product.volume}
                    </p>
                    <Link href={`/shop/${product.slug}`}>
                        <h3 className="mt-1 font-serif text-lg font-semibold text-[#1F2937] group-hover:text-[#3A5A40] transition-colors line-clamp-1">
                            {product.name}
                        </h3>
                    </Link>
                    <p className="mt-1 text-xs text-[#6B7280] line-clamp-2">
                        {product.shortDescription}
                    </p>
                </div>

                {/* Price & Action */}
                <div className="mt-4 pt-3 border-t border-[#F3EFEA] flex items-center justify-between">
                    <div className="flex items-baseline gap-2">
                        <span className="text-base font-semibold text-[#1F2937]">
                            ${product.price.toFixed(2)}
                        </span>
                        {product.originalPrice && (
                            <span className="text-xs text-[#9CA3AF] line-through">
                                ${product.originalPrice.toFixed(2)}
                            </span>
                        )}
                    </div>

                    <Link
                        href={`/shop/${product.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-full bg-[#F3EFEA] text-[#2C3E2D] hover:bg-[#3A5A40] hover:text-white transition-colors"
                    >
                        <ShoppingBag size={14} />
                        <span>View</span>
                    </Link>
                </div>
            </div>
        </div>
    );
}