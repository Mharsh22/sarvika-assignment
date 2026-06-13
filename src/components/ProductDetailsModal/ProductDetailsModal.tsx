import { useEffect } from "react";
import type { Product } from "../../types/products";
import { IoClose } from "react-icons/io5";
import { FaStar } from "react-icons/fa";

interface ProductDetailsModalProps {
    product: Product | null;
    onClose: () => void;
}

const ProductDetailsModal = ({
    product,
    onClose,
}: ProductDetailsModalProps) => {
    useEffect(() => {
        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                onClose();
            }
        };

        document.addEventListener("keydown", handleEscape);

        return () => {
            document.removeEventListener(
                "keydown",
                handleEscape
            );
        };
    }, [onClose]);

    if (!product) return null;

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-title"
            onClick={onClose}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        >
            <div
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl"
            >
                <div className="mb-4 flex items-start justify-between">
                    <h2
                        id="product-title"
                        className="text-xl font-semibold text-gray-900"
                    >
                        {product.name}
                    </h2>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close modal"
                        className="rounded-md p-1 text-gray-500 transition hover:bg-gray-100 hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-black"
                    >
                        <IoClose size={24} />
                    </button>
                </div>

                <img
                    src="https://placehold.co/400"
                    alt={`${product.name} preview`}
                    loading="lazy"
                    className="mb-4 h-64 w-full rounded-lg object-cover"
                />

                <p
                    className="mb-5 text-sm leading-6 text-gray-600"
                >
                    This is a sample product description provided for
                    demonstration purposes. It highlights the key
                    details and features of the selected product.
                </p>

                <dl className="space-y-3">
                    <div className="flex justify-between">
                        <dt className="font-medium text-gray-600">
                            Category
                        </dt>
                        <dd>{product.category}</dd>
                    </div>

                    <div className="flex justify-between">
                        <dt className="font-medium text-gray-600">
                            Price
                        </dt>
                        <dd>
                            ₹{product.price.toLocaleString("en-IN")}
                        </dd>
                    </div>

                    <div className="flex justify-between">
                        <dt className="font-medium text-gray-600">
                            Rating
                        </dt>

                        <dd className="flex items-center gap-1">
                            <FaStar
                                className="text-yellow-500"
                                aria-hidden="true"
                            />
                            <span>{product.rating}/5</span>
                        </dd>
                    </div>
                </dl>
            </div>
        </div>
    );
};

export default ProductDetailsModal;