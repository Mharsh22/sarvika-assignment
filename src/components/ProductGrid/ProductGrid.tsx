import ProductCard from "../ProductCard/ProductCard";
import type { Product } from "../../types/products";

interface ProductGridProps {
  products: Product[];
  onViewDetails: (product: Product) => void;
}

const ProductGrid = ({
  products,
  onViewDetails,
}: ProductGridProps) => {
  return (
    <section
      aria-label="Products"
      className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
    >
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onViewDetails={onViewDetails}
        />
      ))}
    </section>
  );
};

export default ProductGrid;