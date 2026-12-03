
import { Link } from "react-router-dom";

import { getProductImageUrl } from "../api/productApi";

import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";

function Wishlist() {

    const {
        wishlist,
        removeFromWishlist
    } = useWishlist();

    const { addToCart } = useCart();

    const { showToast } = useToast();

    return (

        <main className="page-container">

            <div className="page-title-row">

                <div>

                    <span className="section-tag">
                        YOUR FAVOURITES
                    </span>

                    <h1>My Wishlist</h1>

                    <p>
                        Products you have saved for later.
                    </p>

                </div>

            </div>

            {/* EMPTY WISHLIST */}

            {wishlist.length === 0 ? (

                <div className="empty-state">

                    <div>♡</div>

                    <h2>Your wishlist is empty!</h2>

                    <p>
                        Start adding your favourite products.
                    </p>

                    <Link
                        to="/"
                        className="primary-button link-button"
                    >
                        Explore Products
                    </Link>

                </div>

            ) : (

                /* WISHLIST PRODUCTS */

                <div className="product-grid">

                    {wishlist.map(product => (

                        <div
                            className="product-card"
                            key={product.id}
                        >

                            <Link
                                to={`/products/${product.id}`}
                                className="product-image clickable"
                            >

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

                            </Link>

                            <div className="product-info">

                                <span className="category">
                                    {product.category}
                                </span>

                                <h3>
                                    <Link to={`/products/${product.id}`}>
                                        {product.name}
                                    </Link>
                                </h3>

                                <p className="brand-name">
                                    {product.brand}
                                </p>

                                <div className="price-row">

                                    <h2>
                                        ₹{Number(product.price).toLocaleString("en-IN")}
                                    </h2>

                                </div>

                                <div className="card-actions">

                                    <button
                                        className="primary-button"
                                        disabled={
                                            !product.available ||
                                            Number(product.quantity) <= 0
                                        }
                                        onClick={() => {

                                            addToCart(product);

                                            showToast(
                                                `${product.name} added to cart!`
                                            );

                                        }}
                                    >
                                        Add to Cart
                                    </button>

                                    <button
                                        className="delete-button"
                                        onClick={() => {

                                            removeFromWishlist(product.id);

                                            showToast(
                                                "Removed from wishlist"
                                            );

                                        }}
                                    >
                                        Remove
                                    </button>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            )}

        </main>

    );
}

export default Wishlist;
