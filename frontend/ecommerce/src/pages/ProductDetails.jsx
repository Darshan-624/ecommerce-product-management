
import { useEffect, useState } from "react";

import {
    Link,
    useParams,
    useNavigate
} from "react-router-dom";

import {
    getProductById,
    getProductImageUrl
} from "../api/productApi";

import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useToast } from "../context/ToastContext";

function ProductDetails() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const { addToCart } = useCart();

    const {
        toggleWishlist,
        isWishlisted
    } = useWishlist();

    const { showToast } = useToast();

    // Fetch individual product
    useEffect(() => {

        const fetchProduct = async () => {

            try {

                setLoading(true);
                setError("");

                const response = await getProductById(id);

                setProduct(response.data);

            } catch (err) {

                setError(
                    err.response?.data?.message ||
                    "Unable to load product details."
                );

            } finally {

                setLoading(false);

            }

        };

        fetchProduct();

    }, [id]);

    // Loading
    if (loading) {

        return (

            <div className="page-container message">
                Loading product details...
            </div>

        );

    }

    // Error
    if (error || !product) {

        return (

            <div className="page-container empty-state">

                <h2>Product not found</h2>

                <p>{error || "This product does not exist."}</p>

                <button
                    className="primary-button"
                    onClick={() => navigate("/")}
                >
                    Back to Home
                </button>

            </div>

        );

    }

    const available =
        product.available &&
        Number(product.quantity) > 0;

    return (

        <main className="page-container">

            {/* BREADCRUMB */}

            <div className="breadcrumbs">

                <Link to="/">Home</Link>

                <span>/</span>

                <span>{product.name}</span>

            </div>

            <section className="detail-layout">

                {/* PRODUCT IMAGE */}

                <div className="detail-image">

                    {product.imageName ? (

                        <img
                            src={getProductImageUrl(product.id)}
                            alt={product.name}
                        />

                    ) : (

                        <div className="no-image">
                            📦
                            <span>No image available</span>
                        </div>

                    )}

                </div>

                {/* PRODUCT INFORMATION */}

                <div className="detail-info">

                    <span className="category">
                        {product.category}
                    </span>

                    <p className="detail-brand">
                        {product.brand}
                    </p>

                    <h1>{product.name}</h1>

                    <div className="detail-price">

                        ₹{Number(product.price).toLocaleString("en-IN")}

                    </div>

                    <p className="detail-description">
                        {product.description}
                    </p>

                    <div className="detail-meta">

                        <span>Availability</span>

                        <strong className={
                            available
                                ? "available-text"
                                : "unavailable-text"
                        }>

                            {available
                                ? `${product.quantity} available`
                                : "Out of stock"}

                        </strong>

                    </div>

                    <div className="detail-meta">

                        <span>Brand</span>

                        <strong>{product.brand}</strong>

                    </div>

                    <div className="detail-meta">

                        <span>Category</span>

                        <strong>{product.category}</strong>

                    </div>

                    {/* ACTION BUTTONS */}

                    <div className="detail-actions">

                        <button
                            className="primary-button"
                            disabled={!available}
                            onClick={() => {

                                addToCart(product);

                                showToast(
                                    `${product.name} added to cart!`
                                );

                            }}
                        >
                            🛒 Add to Cart
                        </button>

                        <button
                            className="secondary-button"
                            onClick={() => {

                                const wasWishlisted =
                                    isWishlisted(product.id);

                                toggleWishlist(product);

                                showToast(
                                    wasWishlisted
                                        ? "Removed from wishlist"
                                        : "Added to wishlist"
                                );

                            }}
                        >
                            {isWishlisted(product.id)
                                ? "♥ Wishlisted"
                                : "♡ Add to Wishlist"}
                        </button>

                    </div>

                </div>

            </section>

        </main>

    );
}

export default ProductDetails;
