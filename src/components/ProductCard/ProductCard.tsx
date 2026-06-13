import type { Product } from "../../types/products";
import { FaStar } from "react-icons/fa";

interface ProductCardProps {
  product: Product;
  onViewDetails: (product: Product) => void;
}

const ProductCard = ({
  product,
  onViewDetails,
}: ProductCardProps) => {
  return (
    <article className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md">
      <img
        src={product.image}
        alt={`${product.name} preview`}
        loading="lazy"
        className="h-36 w-full object-cover"
      />

      <div className="p-4">
        <h2 className="mb-1 text-lg font-semibold">
          {product.name}
        </h2>

        <p className="mb-1 text-sm text-gray-500">
          {product.category}
        </p>

        <p className="mb-1 text-lg font-bold">
          ₹{product.price}
        </p>

        <p className="mb-1 flex items-center gap-1 text-sm">
          <FaStar className="text-yellow-500" />
          <span>{product.rating}/5</span>
        </p>

        <button
          type="button"
          onClick={() => onViewDetails(product)}
          className="w-full rounded-lg bg-black px-4 py-2 text-white transition hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2"
        >
          View Details
        </button>
      </div>
    </article>
  );
};

export default ProductCard;