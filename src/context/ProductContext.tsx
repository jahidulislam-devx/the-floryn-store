"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { Product } from "@/types";
import { products as initialProducts } from "@/data/products";

interface ProductContextType {
    products: Product[];
    addProduct: (newProduct: Omit<Product, "id" | "slug">) => void;
    toggleStock: (productId: string) => void;
    deleteProduct: (productId: string) => void;
    resetProducts: () => void;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

const PRODUCTS_STORAGE_KEY = "floryn_store_products_v1";

function createSlug(name: string): string {
    return (
        name
            .toLowerCase()
            .trim()
            .replace(/[^a-z0-9\s-]/g, "")
            .replace(/\s+/g, "-") +
        "-" +
        Math.floor(100 + Math.random() * 900)
    );
}

export function ProductProvider({ children }: { children: React.ReactNode }) {
    const [products, setProducts] = useState<Product[]>(initialProducts);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        try {
            const saved = localStorage.getItem(PRODUCTS_STORAGE_KEY);
            if (saved) {
                setProducts(JSON.parse(saved));
            }
        } catch (error) {
            console.error("Failed to load products:", error);
        } finally {
            setIsLoaded(true);
        }
    }, []);

    useEffect(() => {
        if (!isLoaded) return;
        try {
            localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(products));
        } catch (error) {
            console.error("Failed to save products:", error);
        }
    }, [products, isLoaded]);

    const addProduct = (newProduct: Omit<Product, "id" | "slug">) => {
        const product: Product = {
            ...newProduct,
            id: Date.now().toString(),
            slug: createSlug(newProduct.name),
        };
        setProducts((prev) => [product, ...prev]);
    };

    const toggleStock = (productId: string) => {
        setProducts((prev) =>
            prev.map((item) =>
                item.id === productId ? { ...item, inStock: !item.inStock } : item
            )
        );
    };

    const deleteProduct = (productId: string) => {
        setProducts((prev) => prev.filter((item) => item.id !== productId));
    };

    const resetProducts = () => {
        setProducts(initialProducts);
        localStorage.removeItem(PRODUCTS_STORAGE_KEY);
    };

    return (
        <ProductContext.Provider
            value={{
                products,
                addProduct,
                toggleStock,
                deleteProduct,
                resetProducts,
            }}
        >
            {children}
        </ProductContext.Provider>
    );
}

export function useProducts() {
    const context = useContext(ProductContext);
    if (!context) {
        throw new Error("useProducts must be used within a ProductProvider");
    }
    return context;
}