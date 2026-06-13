import { useMemo, useState } from "react";

import { products } from "../data/products";
import type { Product } from "../types/products";

import SearchBar from "../components/SearchBar/SearchBar";
import CategoryFilter from "../components/CategoryFilter/CategoryFilter";
import ProductGrid from "../components/ProductGrid/ProductGrid";
import ProductDetailsModal from "../components/ProductDetailsModal/ProductDetailsModal";
import SortSelect from "../components/SortSelect/SortSelect";

const ProductListingPage = () => {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] =
        useState("All");
    const [selectedProduct, setSelectedProduct] =
        useState<Product | null>(null);
    const [sortBy, setSortBy] = useState("");

    const categories = useMemo(
        () => [
            "All",
            ...new Set(products.map((p) => p.category)),
        ],
        []
    );

    const filteredProducts = useMemo(() => {
        const filtered = products.filter((product) => {
            const matchesSearch = product.name
                .toLowerCase()
                .includes(searchTerm.toLowerCase());

            const matchesCategory =
                selectedCategory === "All" ||
                product.category === selectedCategory;

            return matchesSearch && matchesCategory;
        });

        switch (sortBy) {
            case "price-low-high":
                return [...filtered].sort(
                    (a, b) => a.price - b.price
                );

            case "price-high-low":
                return [...filtered].sort(
                    (a, b) => b.price - a.price
                );

            case "rating":
                return [...filtered].sort(
                    (a, b) => b.rating - a.rating
                );

            default:
                return filtered;
        }
    }, [searchTerm, selectedCategory, sortBy]);

    const clearFilters = () => {
        setSearchTerm("");
        setSelectedCategory("All");
        setSortBy("");
    };

    const handleViewDetails = (product: Product) => {
        setSelectedProduct(product);
    };

    return (
        <main className="mx-auto max-w-7xl px-4 py-8">
            <h1 className="mb-8 text-3xl font-bold">
                Product Listing
            </h1>

            <div className="mb-8 grid gap-4 md:grid-cols-4">
                <SearchBar
                    value={searchTerm}
                    onChange={setSearchTerm}
                />

                <CategoryFilter
                    categories={categories}
                    value={selectedCategory}
                    onChange={setSelectedCategory}
                />

                <SortSelect
                    value={sortBy}
                    onChange={setSortBy}
                />

                <div className="flex items-end">
                    <button
                        type="button"
                        onClick={clearFilters}
                        className="w-full rounded-lg border border-gray-300 px-4 py-2 transition hover:bg-gray-100"
                    >
                        Clear Filters
                    </button>
                </div>
            </div>

            {
                filteredProducts.length ? (
                    <ProductGrid
                        products={filteredProducts}
                        onViewDetails={handleViewDetails}
                    />
                ) : (
                    <div className="py-12 text-center">
                        No products found.
                    </div>
                )
            }

            <ProductDetailsModal
                product={selectedProduct}
                onClose={() => setSelectedProduct(null)}
            />
        </main>
    );
};

export default ProductListingPage;